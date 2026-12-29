import Header from "@/components/header";

import { MODELS } from "@/lib/constants";
import { hasProviderKey } from "@/lib/llm";
import PromptForm from "./prompt-form";

const STEPS = [
  {
    title: "Sketch",
    body: "Draw boxes, buttons and labels on paper, or grab a screenshot of something close.",
  },
  {
    title: "Spec",
    body: "Gemini reads the drawing and writes a short build spec: screens, parts and data.",
  },
  {
    title: "Live app",
    body: "The spec becomes React code that runs right here. Keep chatting to change it.",
  },
];

export default function Home() {
  return (
    <div className="flex grow flex-col">
      <Header />

      <main className="mx-auto flex w-full max-w-6xl grow flex-col px-4 sm:px-6">
        <section className="grid gap-10 pb-16 pt-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:pt-14">
          <div className="lg:pt-6">
            <h1 className="font-display text-[clamp(3.75rem,11vw,7.5rem)] font-bold leading-[0.86] tracking-tight text-ink">
              Sketch it.
              <br />
              Ship it.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
              Upload a hand-drawn sketch or a screenshot. Sketch2App reads it,
              writes a build spec, and turns it into a React app that runs in
              your browser.
            </p>
            <MarginNote />
          </div>

          <PromptForm
            models={MODELS.filter((m) => !m.hidden && hasProviderKey(m.value))}
          />
        </section>

        <HowItWorks />
      </main>

      <Footer />
    </div>
  );
}

// Handwritten note in the margin with an arrow toward the drawing sheet.
function MarginNote() {
  return (
    <div className="mt-8 hidden items-start gap-2 text-ink lg:flex" aria-hidden>
      <p className="max-w-[15rem] -rotate-2 font-hand text-2xl leading-tight">
        boxes, arrows and scribbled labels are plenty
      </p>
      <svg
        viewBox="0 0 90 50"
        className="mt-3 h-12 w-24 text-ink-soft"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 38c18 6 44 6 62-6 8-5 13-12 16-22" />
        <path d="M71 13l9-4 3 10" />
      </svg>
    </div>
  );
}

// Laid out like the title block in the corner of an engineering drawing.
function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="pb-16">
      <div className="border-2 border-line/70 bg-sheet">
        <div className="flex items-baseline justify-between gap-4 border-b border-line/40 px-4 py-3">
          <h2
            id="how-heading"
            className="font-display text-2xl font-semibold text-ink"
          >
            How it works
          </h2>
          <span className="font-hand text-xl text-ink-soft">
            three sheets, one app
          </span>
        </div>
        <ol className="grid divide-y divide-line/40 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-4 p-4 sm:p-5">
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-ink font-display text-xl font-bold text-ink"
                aria-hidden
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Footer() {
  const link =
    "font-semibold text-ink underline decoration-line/50 underline-offset-4 hover:decoration-ink";
  return (
    <footer className="border-t border-line/30">
      <p className="mx-auto w-full max-w-6xl px-4 py-5 text-sm text-ink-soft sm:px-6">
        Built on{" "}
        <a
          href="https://github.com/Nutlope/llamacoder"
          className={link}
          target="_blank"
          rel="noreferrer"
        >
          Nutlope/llamacoder
        </a>{" "}
        (MIT) · by{" "}
        <a
          href="https://github.com/prafulla2121/sketch2app"
          className={link}
          target="_blank"
          rel="noreferrer"
        >
          Prafulla Purohit
        </a>
      </p>
    </footer>
  );
}

export const maxDuration = 60;
