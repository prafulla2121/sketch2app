# Sketch2App

**Draw an app on paper, photograph it, get a working React app running in your browser.**
Or just type the idea. Every edit is a version you can preview, diff and restore.
Runs entirely on free tiers (Gemini free API, Vercel Hobby, Neon free).

**Live demo:** https://sketch2app-prafulla.vercel.app

![Landing page, light theme](docs/media/landing-light.png)

| Sketch in | App out |
|---|---|
| ![hand-drawn pricing sketch](eval/sketches/pricing.png) | ![app generated from that sketch, first try](docs/media/sketch-pricing-result.png) |

## What it does

1. **Sketch → spec → app.** Upload (or paste, or drop) a photo of a hand-drawn
   wireframe or a screenshot. The browser shrinks it to a JPEG; a free Gemini
   vision model writes a short build spec (layout, every region, the text it can
   read, the controls); the coding model turns that spec into a multi-file React
   + Tailwind app.
2. **Live preview in the browser.** The files are bundled with `esbuild-wasm`
   and run in a sandboxed iframe — no server-side build. Runtime errors come
   back to the chat and can be sent to the model as a fix request.
3. **Version history.** Every generation, follow-up edit, fix and restore is a
   version. The History tab lists them with `+added / −removed` line counts;
   you can preview any version, restore it (creates a new version, nothing is
   lost), or pick any two and see a per-file line diff.
4. **Free models only, with quota fallback.** Gemini 3.1 Flash Lite is the default for
   both reading sketches and writing code (best in the eval below). Groq and OpenRouter `:free` models switch
   on automatically when their keys are set. When a model's free daily quota
   runs out (HTTP 429/503) the request moves to the next configured model.
   A per-IP daily cap stops one visitor from spending everyone's quota.

![History tab with a diff between two versions](docs/media/app-history.png)

## Architecture

```mermaid
flowchart LR
  U[Browser] -- "prompt + sketch (JPEG data URL)" --> CC["/api/create-chat"]
  CC -- "image" --> V["Gemini vision<br/>(sketch → build spec)"]
  CC -- "chat + user message" --> DB[(Neon Postgres)]
  U -- "messageId" --> G["/api/get-next-completion-stream-promise"]
  G -- "per-IP daily cap" --> DB
  G -- "OpenAI-compatible stream,<br/>429 → next model" --> P["Gemini / Groq / OpenRouter<br/>free tiers"]
  G -- "streamed files" --> U
  U -- "esbuild-wasm bundle" --> IF["sandboxed iframe<br/>(live app)"]
  U -- "save reply = new version" --> DB
  U -- "History tab: list / preview /<br/>restore / diff" --> DB
```

All three providers are called through the `openai` SDK with a different
`baseURL` (`lib/llm.ts`), so adding a provider is one entry in a table.

## Built on Nutlope/llamacoder — what I added

This project started as an import of
[Nutlope/llamacoder](https://github.com/Nutlope/llamacoder) (MIT) at commit
`5d57b70` — the first commit in this repo is that code, unchanged. Upstream
already had: the chat → code flow, the esbuild-wasm preview renderer, the
version dropdown with restore, auto-fix, per-IP rate limiting and an eval
harness page.

What I changed and added:

| Area | Upstream | Sketch2App |
|---|---|---|
| Models | Together AI (paid) | Gemini free tier by default; Groq / OpenRouter free models behind optional keys; one OpenAI-compatible client (`lib/llm.ts`); automatic fallback to the next model on quota errors |
| Image input | S3 presigned upload + verification pipeline, screenshot description | No storage needed: browser downscales to a data URL; a sketch-aware vision prompt that reads handwriting and wireframe conventions (X-boxes = images, squiggles = text) and writes a build spec |
| Version history | Version dropdown + restore | New History tab: version list with line stats, preview, restore, and a two-version per-file diff (`lib/diff.ts`, LCS line diff with tests) |
| Eval | Together-model benchmark with an LLM judge | 30 text prompts + 5 hand-drawn sketches I made (`eval/`), scored by whether the app builds and renders without runtime errors, per free model |
| UI | Llama Coder brand | New "blueprint drafting table" identity, sketch drop zone as the hero, real light and dark themes |
| Ops | — | Free-tier deploy (Vercel Hobby + Neon free), offline mock LLM for keyless local runs |

## Eval: does the generated app actually run?

**Question:** if a user types one of 30 everyday app ideas, or uploads one of
5 hand-drawn sketches, does the free model's answer become an app that
**builds and renders with no runtime error**?

**How:** `eval/run.mts` sends exactly what production sends (the shipped
system prompt; for sketches, the vision spec first) to one model, saves the
raw reply, parses the files with the app's own parser, and renders them
through the app's real preview pipeline (`/eval-harness`: esbuild-wasm bundle
+ sandboxed iframe) in headless Chromium. Pass = bundle builds **and** no
runtime error is reported. The 30 prompts are in `eval/prompts.json`; the 5
sketches (`eval/sketches/*.png`: login, todo, pricing, weather, dashboard) I
drew for this repo with rough.js (`eval/make-sketches.html`). Raw replies and
per-case results are committed in `eval/results/`.

**Results** (one run per case, temperature 0.4, measured 30 Dec 2026, Gemini
free tier; for sketches the same model also read the image):

| Model | Cases run | Pass (all) | Pass (model answered) | Text prompts | Sketches | Build / runtime / no-code / timeout fails | Provider errors (quota, 4xx/5xx) | Median gen time |
|---|---|---|---|---|---|---|---|---|
| `gemini:gemini-2.5-flash` | 35 | **69%** | 69% | 63% | 100% | 9 / 2 / 0 / 0 | 0 | 21.2s |
| `gemini:gemini-3.1-flash-lite` | 35 | **97%** | 97% | 97% | 100% | 0 / 1 / 0 / 0 | 0 | 4.1s |
| `gemini:gemini-3.5-flash-lite` | 35 | **69%** | 69% | 63% | 100% | 10 / 1 / 0 / 0 | 0 | 18.6s |

What the numbers say:

- **The eval found a real bug, and fixing it took gemini-3.1-flash-lite from
  23% to 97%.** On the first scoring, 27 of its 35 replies produced *no files*:
  the replies came back with every ``` fence stripped, leaving bare
  `tsx{path=src/App.tsx}` header lines. The upstream parser found nothing, so
  the user would see an empty preview. I added `restoreStrippedFences`
  (`lib/utils.ts`, with tests) and re-scored the *same saved replies* with
  `pnpm eval --rescore` — no new model calls. That model is now the default:
  best pass rate and ~5x faster.
- **Remaining failures are mostly one pattern:** 14 of the 22 failures in the
  other two models are a default import of a file that only has named exports
  (`import X from "./types"`). Next fix would be a targeted line in the system
  prompt or an auto-fix hint for this exact bundler error.
- **Sketches passed 15/15** across the three models (the vision step reads the
  sketch, then the same coding path runs).
- **Limits of this eval:** n=35 per model, one sample each, so a few points of
  difference is noise. "Renders without errors" is not "looks like the
  sketch" — visual fidelity is not scored here. Groq and OpenRouter models are
  wired in but were not evaluated (no keys during this run).

Earlier raw results before the parser fix are kept in
`eval/results/before-parser-fix/`. Re-run: start `pnpm dev`, then
`pnpm eval --models gemini:gemini-3.1-flash-lite` (it resumes, and retries
quota errors on the next run).

## Run locally

```bash
git clone https://github.com/prafulla2121/sketch2app && cd sketch2app
npx pnpm@9 install
cp .env.example .env.local        # set DATABASE_URL and GEMINI_API_KEY
npx prisma migrate deploy
npx pnpm@9 generate:baseui-vendor
npx pnpm@9 dev                    # http://localhost:3102
```

No keys at hand? `npx pnpm@9 mock-llm` starts a fake OpenAI-compatible server;
put `LLM_BASE_URL=http://localhost:3999` in `.env.local` and the whole flow
(sketch upload, streaming, versions) works offline with a canned app.

Checks: `npx pnpm@9 lint` (typecheck) and `npx pnpm@9 test` (node test runner).

## Deploy (free tier) and limits

See [DEPLOY.md](DEPLOY.md). In short: Vercel Hobby + Neon free + a Gemini API
key from Google AI Studio. The real limit is the Gemini free tier (daily
request caps per model, as low as 20/day for some models when I measured),
which is why the app falls
back across models and caps each IP per day. Sketches are never stored.

## Licence

MIT, same as upstream. See [LICENSE](LICENSE) (original copyright kept).
