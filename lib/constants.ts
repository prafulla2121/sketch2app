// Free-tier models only. Ids are "<provider>:<model>" (see lib/llm.ts).
// Default: highest build/render pass rate and fastest in our eval (README).
export const FALLBACK_MODEL = "gemini:gemini-3.1-flash-lite";
// Vision model that turns an uploaded sketch/screenshot into a written spec.
export const VISION_MODEL = "gemini:gemini-3.1-flash-lite";
// Cheap fast model for 3-5 word chat titles.
export const TITLE_MODEL = "gemini:gemini-2.5-flash-lite";
export const PLANNING_MODEL = FALLBACK_MODEL;

// Stored ids that should map to a current model. Empty for now; kept so a
// retired free model can be migrated without breaking old chats.
export const MODEL_ALIASES: Record<string, string> = {};

// Maps a model id through MODEL_ALIASES without allowlisting. Only for local
// scripts; request input must go through resolveModel.
export function resolveModelAlias(model: string): string {
  return Object.hasOwn(MODEL_ALIASES, model) ? MODEL_ALIASES[model] : model;
}

// Returns the model id for an approved model (an entry in MODELS or a
// MODEL_ALIASES key), or null for anything else. Every caller-supplied or
// stored model id must pass through here before it reaches a provider.
export function resolveModel(model: unknown): string | null {
  if (typeof model !== "string") return null;
  const resolved = resolveModelAlias(model);
  return MODELS.some((option) => option.value === resolved) ? resolved : null;
}

export type ModelOption = {
  label: string;
  value: string;
  hidden?: boolean;
  // Optional muted hint shown next to the label in the picker.
  note?: string;
  // Accepts images (used as fallbacks for the sketch-to-spec step).
  vision?: boolean;
};

// The first visible entry is the default model. A provider only shows up in
// the picker when its API key is set (see hasProviderKey in lib/llm.ts).
export const MODELS: ModelOption[] = [
  {
    label: "Gemini 3.1 Flash Lite",
    value: FALLBACK_MODEL,
    note: "Google · fast",
    vision: true,
  },
  {
    label: "Gemini 2.5 Flash",
    value: "gemini:gemini-2.5-flash",
    note: "Google",
    vision: true,
  },
  {
    label: "Gemini 3.5 Flash Lite",
    value: "gemini:gemini-3.5-flash-lite",
    note: "Google",
    vision: true,
  },
  {
    label: "Gemini 2.5 Flash Lite",
    value: "gemini:gemini-2.5-flash-lite",
    note: "Google",
    vision: true,
  },
  {
    label: "Llama 3.3 70B",
    value: "groq:llama-3.3-70b-versatile",
    note: "Groq",
  },
  {
    label: "Nemotron 3.5 Lightning",
    value: "openrouter:nvidia/nemotron-3.5-lightning:free",
    note: "OpenRouter",
  },
];

export const SUGGESTED_PROMPTS = [
  {
    title: "Sneaker Drop",
    description:
      "Build a one-page landing page for a limited sneaker drop: a bold hero with the drop name and release tagline, a short 'the drop' block listing the colorways with their release times, and a release-date call-to-action. Aesthetic: loud, athletic, and confident, with a light background, one saturated accent, chunky bold display type, and tight, punchy spacing.",
  },
  {
    title: "Expense Tracker",
    description:
      "Make a personal expense tracker where I can log expenses with categories like food, transport, and entertainment. Show a monthly breakdown with interactive pie and bar charts plus a running total. Aesthetic: a calm, cool financial-ledger feel, with a serif display heading over a tight, gridded data layout.",
  },
  {
    title: "Sourdough",
    description:
      "Build a one-page site for a sourdough bakery: a hero introducing the bakery and its signature loaf, a fermentation timeline shown as a day-by-day horizontal sequence, and a 'today's bake' schedule. Aesthetic: warm, editorial, and hand-made, like a small bakery's own printed booklet.",
  },
  {
    title: "Team Chat",
    description:
      "Build a one-page team chat app: a sidebar listing a few channels and direct messages, a main pane showing the selected channel's message thread, and a composer to send a message. Seed a few channels and messages, and append new messages locally. Aesthetic: a clean SaaS app shell, with a sidebar plus a content area, a calm neutral base, and one accent for the active channel and the send button.",
  },
  {
    title: "Beat Maker",
    description:
      "Build a one-page beat maker: a step-sequencer grid of a few drum sounds across 8 or 16 steps, a play/stop button, and a tempo slider. Tapping a cell arms it, and play loops through the steps, triggering each sound with the Web Audio API (synthesize the sounds, no external samples). Aesthetic: a bold, playful grid, with bright accent pads on a dark surface and chunky controls.",
  },
  {
    title: "Palette",
    description:
      "Build a one-page color palette generator: a row of five swatches, a button to generate a new harmonious palette, and the ability to lock individual swatches so they survive regeneration. Show each color's hex value and copy it on click. Aesthetic: a clean design-tool feel, with big full-bleed swatches, minimal chrome, and the palette as the page.",
  },
];
