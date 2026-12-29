"use client";

import Fieldset from "@/components/fieldset";
import LoadingButton from "@/components/loading-button";
import ScreenshotAttachment from "@/components/screenshot-attachment";
import Spinner from "@/components/spinner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { sketchToDataUrl } from "@/lib/sketch-image";
import { type ModelOption, SUGGESTED_PROMPTS } from "@/lib/constants";
import { MAX_PROMPT_CHARS } from "@/lib/input-limits";
import { generationRequestError, showRateLimitToast } from "@/lib/rate-limit";
import { PencilLineIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  use,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";

import { Context } from "./providers";

export default function PromptForm({ models }: { models: ModelOption[] }) {
  const { setStreamPromise } = use(Context);
  const router = useRouter();

  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState(models[0]?.value ?? "");
  const [image, setImage] = useState<string>();
  const [screenshotPreviewUrl, setScreenshotPreviewUrl] = useState<string>();
  const [screenshotLoading, setScreenshotLoading] = useState(false);
  const [screenshotError, setScreenshotError] = useState<string>();
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const screenshotUploadIdRef = useRef(0);
  const screenshotUploadAbortRef = useRef<AbortController | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const selectedModel = useMemo(
    () => models.find((candidate) => candidate.value === model),
    [model, models],
  );

  const handleFile = async (file: File | undefined) => {
    if (!file) return;

    screenshotUploadAbortRef.current?.abort();
    const uploadId = ++screenshotUploadIdRef.current;
    const abortController = new AbortController();
    screenshotUploadAbortRef.current = abortController;

    if (prompt.length === 0) setPrompt("Build this app from my sketch");
    setScreenshotLoading(true);
    setScreenshotError(undefined);
    setImage(undefined);
    setScreenshotPreviewUrl(URL.createObjectURL(file));

    try {
      const dataUrl = await sketchToDataUrl(file);
      if (uploadId === screenshotUploadIdRef.current) {
        setImage(dataUrl);
      }
    } catch (error) {
      if (
        abortController.signal.aborted ||
        uploadId !== screenshotUploadIdRef.current
      ) {
        return;
      }
      setScreenshotPreviewUrl(undefined);
      setScreenshotError(
        error instanceof Error ? error.message : "Failed to upload image",
      );
      if (fileInputRef.current) fileInputRef.current.value = "";
    } finally {
      if (uploadId === screenshotUploadIdRef.current) {
        setScreenshotLoading(false);
        screenshotUploadAbortRef.current = null;
      }
    }
  };

  // Paste an image from anywhere on the page (e.g. a screenshot on the clipboard).
  const handleFileRef = useRef(handleFile);
  handleFileRef.current = handleFile;
  useEffect(() => {
    const onPaste = (event: ClipboardEvent) => {
      const file = Array.from(event.clipboardData?.files ?? []).find((f) =>
        f.type.startsWith("image/"),
      );
      if (file) handleFileRef.current(file);
    };
    document.addEventListener("paste", onPaste);
    return () => document.removeEventListener("paste", onPaste);
  }, []);

  const clearScreenshot = () => {
    screenshotUploadIdRef.current += 1;
    screenshotUploadAbortRef.current?.abort();
    screenshotUploadAbortRef.current = null;
    setScreenshotLoading(false);
    setImage(undefined);
    setScreenshotPreviewUrl(undefined);
    setScreenshotError(undefined);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  useEffect(() => {
    return () => screenshotUploadAbortRef.current?.abort();
  }, []);

  useEffect(() => {
    return () => {
      if (screenshotPreviewUrl) URL.revokeObjectURL(screenshotPreviewUrl);
    };
  }, [screenshotPreviewUrl]);

  const textareaResizePrompt = useMemo(
    () =>
      prompt
        .split("\n")
        .map((text) => (text === "" ? "a" : text))
        .join("\n"),
    [prompt],
  );

  return (
    <form
      className="relative w-full"
      action={async (formData) => {
        startTransition(async () => {
          const promptValue = formData.get("prompt");
          const modelValue = formData.get("model");

          if (
            typeof promptValue !== "string" ||
            typeof modelValue !== "string"
          ) {
            throw new Error("Prompt and model are required");
          }

          const response = await fetch("/api/create-chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              prompt: promptValue,
              model: modelValue,
              image,
            }),
          });

          if (response.status === 429) {
            showRateLimitToast();
            return;
          }
          if (!response.ok) throw new Error("Failed to create chat");

          const { chatId, lastMessageId } = await response.json();
          const streamPromise = fetch(
            "/api/get-next-completion-stream-promise",
            {
              method: "POST",
              body: JSON.stringify({
                messageId: lastMessageId,
                model: modelValue,
              }),
            },
          ).then((streamResponse) => {
            if (!streamResponse.ok) {
              throw generationRequestError(streamResponse);
            }
            if (!streamResponse.body) throw new Error("No body on response");
            return streamResponse.body;
          });

          startTransition(() => {
            setStreamPromise(streamPromise);
            router.push(`/chats/${chatId}`);
          });
        });
      }}
    >
      <Fieldset className="min-w-0">
        {/* The drawing sheet: drop, click to browse, or paste anywhere. */}
        <div
          className="bp-crop"
          onDragEnter={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragOver={(event) => event.preventDefault()}
          onDragLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) {
              setIsDragging(false);
            }
          }}
          onDrop={(event) => {
            event.preventDefault();
            setIsDragging(false);
            if (isPending) return;
            handleFile(event.dataTransfer.files?.[0]);
          }}
        >
          {screenshotPreviewUrl || screenshotLoading ? (
            <div
              data-dragging={isDragging || undefined}
              className="flex flex-col items-center gap-3 border-2 border-line/60 bg-sheet px-4 py-6 data-[dragging]:border-dashed data-[dragging]:border-pencil"
            >
              <ScreenshotAttachment
                hidden={isPending}
                loading={screenshotLoading}
                onRemove={clearScreenshot}
                previewUrl={screenshotPreviewUrl}
              />
              <p className="text-center font-hand text-2xl leading-tight text-ink">
                {screenshotLoading
                  ? "Scanning your sketch..."
                  : "Sketch on file. Add a note below, then build."}
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="rounded-sm text-sm font-medium text-ink underline decoration-line/60 underline-offset-4 hover:decoration-ink"
              >
                Use a different sketch
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              data-dragging={isDragging || undefined}
              aria-describedby="sketch-hint"
              className="group relative flex w-full flex-col items-center justify-center gap-1 border-2 border-dashed border-line/60 bg-sheet px-4 pb-8 pt-14 text-center text-ink transition-colors hover:border-line data-[dragging]:border-pencil data-[dragging]:bg-pencil/5 sm:pb-12 sm:pt-16"
            >
              <DimensionLine />
              <PencilLineIcon
                className="mb-1 size-7 text-ink-soft transition-transform group-hover:-rotate-12 group-data-[dragging]:text-pencil"
                aria-hidden
              />
              <span className="font-hand text-4xl font-bold leading-none sm:text-5xl">
                {isDragging ? "Let go to pin it up" : "Drop your sketch here"}
              </span>
              <span className="mt-2 text-sm text-ink-soft sm:text-base">
                or{" "}
                <span className="font-semibold text-ink underline decoration-pencil decoration-2 underline-offset-4">
                  choose a file
                </span>
                , or paste one with Ctrl+V
              </span>
              <span id="sketch-hint" className="mt-1 text-xs text-ink-soft">
                PNG, JPG or WebP. A phone photo of paper is fine.
              </span>
            </button>
          )}
          <input
            id="screenshot"
            type="file"
            accept="image/png, image/jpeg, image/webp"
            onChange={(event) => handleFile(event.target.files?.[0])}
            disabled={screenshotLoading}
            className="hidden"
            ref={fileInputRef}
            tabIndex={-1}
            aria-hidden
          />
        </div>
        {screenshotError && (
          <p role="alert" className="mt-3 text-sm font-medium text-pencil">
            {screenshotError}
          </p>
        )}

        <div className="my-4 flex items-center gap-3 text-ink-soft" aria-hidden>
          <span className="h-px grow bg-line/40" />
          <span className="font-hand text-2xl">
            {screenshotPreviewUrl ? "and tell it what matters" : "or describe it"}
          </span>
          <span className="h-px grow bg-line/40" />
        </div>

        <div className="relative rounded-sm border-2 border-line/60 bg-sheet has-[textarea:focus-visible]:border-line has-[textarea:focus-visible]:outline has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-offset-2 has-[textarea:focus-visible]:outline-ring">
          <label htmlFor="prompt" className="sr-only">
            Describe the app you want
          </label>
          <div className="relative max-h-48 overflow-hidden">
            <div className="p-3">
              <p className="invisible max-h-48 min-h-12 w-full overflow-hidden whitespace-pre-wrap">
                {textareaResizePrompt}
              </p>
            </div>
            <textarea
              id="prompt"
              ref={textareaRef}
              placeholder="A budgeting app with monthly categories and a spending chart..."
              required
              maxLength={MAX_PROMPT_CHARS}
              name="prompt"
              rows={2}
              className="peer absolute bottom-1 left-0 right-1 top-1 resize-none overflow-y-auto bg-transparent px-3 py-2 text-ink placeholder:text-ink-soft focus-visible:outline-none disabled:opacity-50"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              onPaste={(event) => {
                // Images are picked up by the page-wide paste listener.
                if (event.clipboardData.files.length > 0) return;
                event.preventDefault();
                const pastedText = event.clipboardData.getData("text");
                const cleanedText = pastedText
                  .replace(/\r\n/g, "\n")
                  .replace(/\r/g, "\n")
                  .replace(/\n{3,}/g, "\n\n")
                  .trim();
                const textarea = event.target as HTMLTextAreaElement;
                const start = textarea.selectionStart;
                const end = textarea.selectionEnd;
                setPrompt(
                  (
                    prompt.slice(0, start) +
                    cleanedText +
                    prompt.slice(end)
                  ).slice(0, MAX_PROMPT_CHARS),
                );
                setTimeout(() => {
                  if (textareaRef.current) {
                    textareaRef.current.selectionStart =
                      start + cleanedText.length;
                    textareaRef.current.selectionEnd =
                      start + cleanedText.length;
                  }
                }, 0);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  const target = event.target;
                  if (!(target instanceof HTMLTextAreaElement)) return;
                  target.closest("form")?.requestSubmit();
                }
              }}
            />
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-line/25 px-2 py-2">
            <Select
              name="model"
              value={model}
              onValueChange={(value) => {
                if (value !== null) setModel(value);
              }}
            >
              <SelectTrigger
                aria-label="Choose a model"
                className="h-8 min-w-0 border-0 px-1.5 text-sm text-ink-soft shadow-none hover:bg-paper hover:text-ink"
              >
                <SelectValue className="truncate">
                  {selectedModel?.label}
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="space-y-1 p-2">
                {models.map((candidate) => (
                  <SelectItem
                    key={candidate.value}
                    value={candidate.value}
                    className="gap-2 text-ink"
                  >
                    <span>{candidate.label}</span>
                    {candidate.note && (
                      <span className="text-xs text-ink-soft">
                        {candidate.note}
                      </span>
                    )}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <LoadingButton
              className="bp-btn shrink-0 px-4"
              type="submit"
              disabled={
                screenshotLoading || prompt.length === 0 || models.length === 0
              }
            >
              Build app
            </LoadingButton>
          </div>
          {models.length === 0 && (
            <p role="status" className="px-4 pb-3 text-sm text-accent">
              No model is configured on this server yet (missing
              GEMINI_API_KEY), so generation is switched off.
            </p>
          )}

          {isPending && <LoadingMessage hasScreenshot={Boolean(image)} />}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-hand text-xl text-ink-soft">
            or start from
          </span>
          {SUGGESTED_PROMPTS.map((suggestion) => (
            <button
              key={suggestion.title}
              type="button"
              onClick={() => {
                setPrompt(suggestion.description);
                setTimeout(() => {
                  textareaRef.current?.focus();
                  if (textareaRef.current) {
                    textareaRef.current.selectionStart =
                      textareaRef.current.value.length;
                    textareaRef.current.selectionEnd =
                      textareaRef.current.value.length;
                  }
                }, 0);
              }}
              className="rounded-sm border border-line/40 bg-sheet/70 px-2.5 py-1 text-sm text-ink transition-colors hover:border-line hover:bg-sheet"
            >
              {suggestion.title}
            </button>
          ))}
        </div>
      </Fieldset>
    </form>
  );
}

// A drafting dimension line across the top of the sheet: |<-- any size -->|
function DimensionLine() {
  return (
    <span
      className="pointer-events-none absolute inset-x-5 top-5 flex h-3 items-center text-line/70 sm:inset-x-8"
      aria-hidden
    >
      <span className="absolute inset-y-0 left-0 w-px bg-current" />
      <span className="absolute inset-y-0 right-0 w-px bg-current" />
      <span className="bp-draw absolute inset-x-0 top-1/2 h-px bg-current" />
      <span className="absolute left-0 top-1/2 size-0 -translate-y-1/2 border-y-[4px] border-r-[8px] border-y-transparent border-r-current" />
      <span className="absolute right-0 top-1/2 size-0 -translate-y-1/2 border-y-[4px] border-l-[8px] border-y-transparent border-l-current" />
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-sheet px-2 font-hand text-lg leading-none text-ink-soft">
        any paper, any size
      </span>
    </span>
  );
}

function LoadingMessage({ hasScreenshot }: { hasScreenshot: boolean }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center rounded-sm bg-sheet px-2 py-3">
      <div
        role="status"
        className="flex flex-col items-center justify-center gap-2 text-ink"
      >
        <span className="text-balance text-center font-hand text-2xl">
          {hasScreenshot
            ? "Reading your sketch and writing a spec..."
            : "Drafting your app..."}
        </span>
        <Spinner />
      </div>
    </div>
  );
}
