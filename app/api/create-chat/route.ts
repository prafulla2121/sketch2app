import { NextRequest, NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { screenshotToCodePrompt, sketchUserMessage } from "@/lib/prompts";
import { buildProductionCodingPrompt } from "@/lib/prompt-config";
import { MODELS, resolveModel, VISION_MODEL } from "@/lib/constants";
import { hasProviderKey, withFallback } from "@/lib/llm";
import { createLocalChatTitle } from "@/lib/chat-title";
import {
  flushBraintrust,
  getBraintrustLogger,
  logBraintrustFailure,
  serializeBraintrustError,
} from "@/lib/braintrust";
import type { Span } from "braintrust";
import { createChatRequestSchema } from "@/lib/input-limits";
import { enforceRateLimit } from "@/lib/server-rate-limit";

export async function POST(request: NextRequest) {
  const limited = await enforceRateLimit("createChat", request.headers);
  if (limited) return limited;

  const logger = getBraintrustLogger();
  let traceStarted = false;

  try {
    const parsed = createChatRequestSchema.safeParse(
      await request.json().catch(() => null),
    );
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
    const { prompt, model, image } = parsed.data;
    const resolvedModel = resolveModel(model);
    if (!resolvedModel || !hasProviderKey(resolvedModel)) {
      return NextResponse.json({ error: "Unknown model" }, { status: 400 });
    }
    const chatId = createId();

    const createChat = async (rootSpan?: Span) => {
      let fullScreenshotDescription;
      if (image) {
        try {
          const describeScreenshot = async (span?: Span) => {
            const startedAt = performance.now();
            const vision = await withFallback(
              [
                VISION_MODEL,
                ...MODELS.filter((m) => m.vision).map((m) => m.value),
              ],
              ({ client, model: visionModel }) =>
                client.chat.completions.create({
                  model: visionModel,
                  temperature: 0.4,
                  max_tokens: 1500,
                  messages: [
                    {
                      role: "user",
                      content: [
                        { type: "text", text: screenshotToCodePrompt },
                        {
                          type: "image_url",
                          image_url: {
                            url: image,
                          },
                        },
                      ],
                    },
                  ],
                }),
            );
            const screenshotModel = vision.modelId;
            const screenshotResponse = vision.result;

            const description = screenshotResponse.choices[0].message?.content;
            const usage = screenshotResponse.usage ?? undefined;
            span?.log({
              output: description,
              metadata: {
                model: screenshotModel,
                provider: "gemini",
              },
              metrics: {
                duration_ms: performance.now() - startedAt,
                prompt_tokens: usage?.prompt_tokens ?? 0,
                completion_tokens: usage?.completion_tokens ?? 0,
                tokens: usage?.total_tokens ?? 0,
              },
            });
            return description;
          };

          fullScreenshotDescription = rootSpan
            ? await rootSpan.traced((span) => describeScreenshot(span), {
                name: "sketch2app.describe-screenshot",
                type: "llm",
                event: {
                  input: {
                    prompt,
                    hasScreenshot: true,
                  },
                  metadata: {
                    chatId,
                    route: "/api/create-chat",
                    provider: "gemini",
                  },
                },
              })
            : await describeScreenshot();
        } catch (err) {
          rootSpan?.log({
            error: serializeBraintrustError(err),
            metadata: {
              chatId,
              screenshotProcessingFailed: true,
            },
          });
          console.warn(
            "Screenshot processing failed, continuing without it:",
            err,
          );
        }
      }

      let userMessage: string;
      if (fullScreenshotDescription) {
        userMessage = sketchUserMessage(prompt, fullScreenshotDescription);
      } else {
        userMessage = prompt;
      }

      const prisma = getPrisma();
      const lastMessageId = createId();
      const braintrustParent = await rootSpan?.export();
      await prisma.chat.create({
        data: {
          id: chatId,
          model: resolvedModel,
          // The High-quality toggle was removed (benchmark: worse reliability, no
          // quality gain). All generations use the single minimal-v1 × inline path.
          quality: "low",
          prompt,
          title: createLocalChatTitle(prompt),
          braintrustParent,
          shadcn: true,
          messages: {
            create: [
              {
                id: createId(),
                role: "system",
                content: buildProductionCodingPrompt(),
                position: 0,
              },
              {
                id: lastMessageId,
                role: "user",
                content: userMessage,
                position: 1,
              },
            ],
          },
        },
      });

      rootSpan?.log({
        output: {
          chatId,
          lastMessageId,
        },
        metadata: {
          completed: true,
        },
      });

      return NextResponse.json({
        chatId,
        lastMessageId,
      });
    };

    if (!logger) return await createChat();

    traceStarted = true;
    const response = await logger.traced((span) => createChat(span), {
      name: "sketch2app.create-chat",
      type: "task",
      event: {
        input: {
          prompt,
          requestedModel: model,
          hasScreenshot: Boolean(image),
        },
        metadata: {
          chatId,
          resolvedModel,
          route: "/api/create-chat",
        },
      },
    });
    await flushBraintrust();
    return response;
  } catch (error) {
    console.error("Error creating chat:", error);
    if (!traceStarted) {
      await logBraintrustFailure(
        {
          name: "sketch2app.create-chat",
          type: "task",
          event: {
            metadata: {
              route: "/api/create-chat",
              phase: "request-validation",
            },
          },
        },
        error,
      );
    }
    await flushBraintrust();
    return NextResponse.json(
      { error: "Failed to create chat" },
      { status: 500 },
    );
  }
}

function createId(size = 16) {
  const alphabet =
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz-";
  const bytes = new Uint8Array(size);
  crypto.getRandomValues(bytes);

  return Array.from(bytes, (byte) => alphabet[byte & 63]).join("");
}
