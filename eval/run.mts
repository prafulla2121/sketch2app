// Eval: does a free model's answer become an app that builds and renders?
//
// For every (model, case) it sends exactly what production sends (the shipped
// system prompt; for sketches, the vision spec first), then renders the files
// through the real preview pipeline (/eval-harness: esbuild-wasm bundle +
// sandboxed iframe) in headless Chromium. Pass = build ok AND no runtime error.
//
//   pnpm dev --port 3102            (another terminal)
//   pnpm eval --models groq:llama-3.3-70b-versatile,gemini:gemini-2.5-flash
//
// Results append to eval/results/<model>.jsonl (re-runs skip done cases);
// eval/RESULTS.md is rebuilt from all jsonl files.
import fs from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { buildProductionCodingPrompt } from "../lib/prompt-config";
import { screenshotToCodePrompt, sketchUserMessage } from "../lib/prompts";
import { llm, maxOutputTokens } from "../lib/llm";
import { MODELS, VISION_MODEL } from "../lib/constants";
import { extractAllCodeBlocks } from "../lib/utils";
import { chromium } from "playwright";
import { createEvalHarnessSession } from "../scripts/benchmark/eval-runner";

type Outcome =
  | "pass"
  | "build_error"
  | "runtime_error"
  | "no_files"
  | "provider_error"
  | "render_timeout";

type Result = {
  model: string;
  caseId: string;
  kind: "prompt" | "sketch";
  outcome: Outcome;
  detail: string;
  genMs: number;
  files: number;
  at: string;
};

const { values } = parseArgs({
  options: {
    models: { type: "string" },
    "base-url": { type: "string", default: "http://localhost:3102" },
    "delay-ms": { type: "string", default: "4000" },
    only: { type: "string" },
    "report-only": { type: "boolean", default: false },
  },
});

const RESULTS_DIR = "eval/results";
const resultFile = (model: string) =>
  path.join(RESULTS_DIR, model.replace(/[^a-z0-9.-]+/gi, "_") + ".jsonl");

type Case = {
  id: string;
  kind: "prompt" | "sketch";
  prompt: string;
  image?: string;
};

async function loadCases(): Promise<Case[]> {
  const prompts = JSON.parse(
    await fs.readFile("eval/prompts.json", "utf8"),
  ) as {
    id: string;
    prompt: string;
  }[];
  const sketches = (await fs.readdir("eval/sketches")).filter((f) =>
    f.endsWith(".png"),
  );
  return [
    ...prompts.map((p) => ({ ...p, kind: "prompt" as const })),
    ...(await Promise.all(
      sketches.map(async (file) => ({
        id: "sketch-" + file.replace(".png", ""),
        kind: "sketch" as const,
        prompt: "Build this app from my sketch",
        image:
          "data:image/png;base64," +
          (await fs.readFile(path.join("eval/sketches", file))).toString(
            "base64",
          ),
      })),
    )),
  ];
}

async function generate(model: string, c: Case) {
  let userMessage = c.prompt;
  if (c.image) {
    // Gemini models read the sketch themselves; text-only models get the
    // spec from VISION_MODEL, as in production.
    const vision = llm(
      MODELS.find((m) => m.value === model)?.vision ? model : VISION_MODEL,
    );
    const spec = await vision.client.chat.completions.create({
      model: vision.model,
      temperature: 0.4,
      max_tokens: 1500,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: screenshotToCodePrompt },
            { type: "image_url", image_url: { url: c.image } },
          ],
        },
      ],
    });
    userMessage = sketchUserMessage(
      c.prompt,
      spec.choices[0].message?.content ?? "",
    );
  }
  const coder = llm(model);
  const res = await coder.client.chat.completions.create({
    model: coder.model,
    temperature: 0.4,
    max_tokens: maxOutputTokens(coder.provider),
    messages: [
      { role: "system", content: buildProductionCodingPrompt() },
      { role: "user", content: userMessage },
    ],
  });
  return res.choices[0].message?.content ?? "";
}

async function run(models: string[]) {
  const cases = (await loadCases()).filter(
    (c) => !values.only || values.only.split(",").includes(c.id),
  );
  const browser = await chromium.launch();
  await fs.mkdir(RESULTS_DIR, { recursive: true });
  try {
    for (const model of models) {
      // Quota/provider failures are retried on the next run (free tiers reset
      // daily); every other outcome is final.
      const kept = (await readResults(resultFile(model))).filter(
        (r) => r.outcome !== "provider_error",
      );
      await fs.writeFile(
        resultFile(model),
        kept.map((r) => JSON.stringify(r) + "\n").join(""),
      );
      const done = new Set(kept.map((r) => r.caseId));
      for (const c of cases) {
        if (done.has(c.id)) continue;
        const started = Date.now();
        let result: Result;
        try {
          const text = await generate(model, c);
          const genMs = Date.now() - started;
          const files = extractAllCodeBlocks(text).map((f) => ({
            path: f.path,
            content: f.code,
          }));
          if (files.length === 0) {
            result = make(model, c, "no_files", text.slice(0, 200), genMs, 0);
          } else {
            // A fresh harness page per case, so one hung render can't leak into the next.
            const session = await createEvalHarnessSession({
              baseUrl: values["base-url"],
              browser,
            });
            try {
              const out = await session.renderFiles(files);
              result = make(
                model,
                c,
                !out.build.ok
                  ? "build_error"
                  : !out.runtime.ok
                    ? "runtime_error"
                    : "pass",
                !out.build.ok
                  ? out.build.stderr.slice(0, 300)
                  : out.runtime.consoleErrors.join(" | ").slice(0, 300),
                genMs,
                files.length,
              );
            } catch (error) {
              result = make(
                model,
                c,
                "render_timeout",
                String(error).slice(0, 200),
                genMs,
                files.length,
              );
            } finally {
              await session.close();
            }
          }
        } catch (error) {
          result = make(
            model,
            c,
            "provider_error",
            String(error).slice(0, 300),
            Date.now() - started,
            0,
          );
        }
        await fs.appendFile(resultFile(model), JSON.stringify(result) + "\n");
        console.log(
          `${model}  ${c.id.padEnd(22)} ${result.outcome}  ${result.detail.slice(0, 90)}`,
        );
        await new Promise((r) => setTimeout(r, Number(values["delay-ms"])));
      }
    }
  } finally {
    await browser.close();
  }
}

function make(
  model: string,
  c: Case,
  outcome: Outcome,
  detail: string,
  genMs: number,
  files: number,
): Result {
  return {
    model,
    caseId: c.id,
    kind: c.kind,
    outcome,
    detail,
    genMs,
    files,
    at: new Date().toISOString(),
  };
}

async function readResults(file: string): Promise<Result[]> {
  const text = await fs.readFile(file, "utf8").catch(() => "");
  return text
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));
}

const pct = (n: number, d: number) =>
  d ? `${((100 * n) / d).toFixed(0)}%` : "–";

async function report() {
  const files = (
    await fs.readdir(RESULTS_DIR).catch(() => [] as string[])
  ).filter((f) => f.endsWith(".jsonl"));
  const rows: string[] = [];
  for (const f of files) {
    const rs = await readResults(path.join(RESULTS_DIR, f));
    if (!rs.length) continue;
    const answered = rs.filter((r) => r.outcome !== "provider_error");
    const count = (list: Result[], o: Outcome) =>
      list.filter((r) => r.outcome === o).length;
    const prompts = rs.filter((r) => r.kind === "prompt");
    const sketches = rs.filter((r) => r.kind === "sketch");
    const medianMs = answered.map((r) => r.genMs).sort((a, b) => a - b)[
      Math.floor(answered.length / 2)
    ];
    rows.push(
      `| \`${rs[0].model}\` | ${rs.length} | **${pct(count(rs, "pass"), rs.length)}** | ${pct(count(answered, "pass"), answered.length)} | ${pct(count(prompts, "pass"), prompts.length)} | ${pct(count(sketches, "pass"), sketches.length)} | ${count(rs, "build_error")} / ${count(rs, "runtime_error")} / ${count(rs, "no_files")} / ${count(rs, "render_timeout")} | ${count(rs, "provider_error")} | ${medianMs ? (medianMs / 1000).toFixed(1) + "s" : "–"} |`,
    );
  }
  const md = [
    "| Model | Cases run | Pass (all) | Pass (model answered) | Text prompts | Sketches | Build / runtime / no-code / timeout fails | Provider errors (quota, 4xx/5xx) | Median gen time |",
    "|---|---|---|---|---|---|---|---|---|",
    ...rows,
  ].join("\n");
  await fs.writeFile("eval/RESULTS.md", md + "\n");
  console.log(md);
}

if (!values["report-only"]) {
  if (!values.models)
    throw new Error("Pass --models a,b (ids from lib/constants.ts)");
  await run(values.models.split(","));
}
await report();
