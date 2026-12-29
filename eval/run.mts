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
import { chromium, type Browser } from "playwright";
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
    rescore: { type: "boolean", default: false },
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
  // Sketches first so they are covered even when a daily quota cuts a run short.
  return [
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
    ...prompts.map((p) => ({ ...p, kind: "prompt" as const })),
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

const rawFile = (model: string, caseId: string) =>
  path.join(
    RESULTS_DIR,
    "raw",
    path.basename(resultFile(model), ".jsonl"),
    caseId + ".md",
  );

// Parses a model reply and renders it in a fresh harness page (so one hung
// render can't leak into the next case).
async function score(
  browser: Browser,
  model: string,
  c: Case,
  text: string,
  genMs: number,
): Promise<Result> {
  const files = extractAllCodeBlocks(text).map((f) => ({
    path: f.path,
    content: f.code,
  }));
  if (files.length === 0)
    return make(model, c, "no_files", text.slice(0, 200), genMs, 0);
  let session;
  try {
    session = await createEvalHarnessSession({
      baseUrl: values["base-url"],
      browser,
    });
    const out = await session.renderFiles(files);
    const outcome = !out.build.ok
      ? "build_error"
      : !out.runtime.ok
        ? "runtime_error"
        : "pass";
    const detail = !out.build.ok
      ? out.build.stderr.slice(0, 300)
      : out.runtime.consoleErrors.join(" | ").slice(0, 300);
    return make(model, c, outcome, detail, genMs, files.length);
  } catch (error) {
    return make(
      model,
      c,
      "render_timeout",
      String(error).slice(0, 200),
      genMs,
      files.length,
    );
  } finally {
    await session?.close();
  }
}

async function run(models: string[]) {
  const cases = (await loadCases()).filter(
    (c) => !values.only || values.only.split(",").includes(c.id),
  );
  const browser = await chromium.launch();
  await fs.mkdir(RESULTS_DIR, { recursive: true });
  try {
    for (const model of models) {
      const previous = await readResults(resultFile(model));
      if (values.rescore) {
        // Re-render saved replies (e.g. after a parser fix); no model calls.
        const rescored: Result[] = [];
        for (const r of previous) {
          const c = cases.find((x) => x.id === r.caseId);
          const text = await fs
            .readFile(rawFile(model, r.caseId), "utf8")
            .catch(() => null);
          rescored.push(
            c && text !== null
              ? await score(browser, model, c, text, r.genMs)
              : r,
          );
          log(rescored.at(-1)!);
        }
        await writeResults(model, rescored);
        continue;
      }
      // Quota/provider failures are retried on the next run (free tiers reset
      // daily); every other outcome is final.
      const kept = previous.filter((r) => r.outcome !== "provider_error");
      await writeResults(model, kept);
      const done = new Set(kept.map((r) => r.caseId));
      for (const c of cases) {
        if (done.has(c.id)) continue;
        const started = Date.now();
        let result: Result;
        try {
          const text = await generate(model, c);
          const genMs = Date.now() - started;
          await fs.mkdir(path.dirname(rawFile(model, c.id)), {
            recursive: true,
          });
          await fs.writeFile(rawFile(model, c.id), text);
          result = await score(browser, model, c, text, genMs);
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
        log(result);
        await new Promise((r) => setTimeout(r, Number(values["delay-ms"])));
        if (
          result.outcome === "provider_error" &&
          /per day/i.test(result.detail)
        ) {
          console.log(`${model}: daily free quota used up, moving on`);
          break;
        }
      }
    }
  } finally {
    await browser.close();
  }
}

function log(r: Result) {
  console.log(
    `${r.model}  ${r.caseId.padEnd(22)} ${r.outcome}  ${r.detail.slice(0, 90)}`,
  );
}

async function writeResults(model: string, results: Result[]) {
  await fs.writeFile(
    resultFile(model),
    results.map((r) => JSON.stringify(r) + "\n").join(""),
  );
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
