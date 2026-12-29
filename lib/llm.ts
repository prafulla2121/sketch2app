import OpenAI from "openai";

// Free-tier providers that all speak the OpenAI chat-completions API.
// Model ids are "<provider>:<provider model id>", e.g. "groq:llama-3.3-70b-versatile".
export const PROVIDERS = {
  gemini: {
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
    keyEnv: "GEMINI_API_KEY",
  },
  groq: {
    baseURL: "https://api.groq.com/openai/v1",
    keyEnv: "GROQ_API_KEY",
  },
  openrouter: {
    baseURL: "https://openrouter.ai/api/v1",
    keyEnv: "OPENROUTER_API_KEY",
  },
} as const;

export type Provider = keyof typeof PROVIDERS;

export function parseModelId(modelId: string): {
  provider: Provider;
  model: string;
} {
  const i = modelId.indexOf(":");
  const provider = modelId.slice(0, i);
  if (i < 1 || !Object.hasOwn(PROVIDERS, provider)) {
    throw new Error(`Unknown model provider in "${modelId}"`);
  }
  return { provider: provider as Provider, model: modelId.slice(i + 1) };
}

// LLM_BASE_URL points every provider at one OpenAI-compatible server
// (scripts/mock-llm.ts) so the full flow can run offline without keys.
export function llm(modelId: string) {
  const { provider, model } = parseModelId(modelId);
  const config = PROVIDERS[provider];
  const client = new OpenAI({
    apiKey: process.env[config.keyEnv] || "missing-key",
    baseURL: process.env.LLM_BASE_URL || config.baseURL,
    maxRetries: 1,
  });
  return { client, model, provider };
}

// Groq's free tier caps tokens per minute (~6-12k on most models), so a large
// max_tokens is rejected outright; the others allow long outputs.
export function maxOutputTokens(provider: Provider): number {
  return provider === "groq" ? 6000 : 16000;
}

// Server-only: is this model's provider configured? Groq/OpenRouter are
// optional and stay hidden until their key is set.
export function hasProviderKey(modelId: string): boolean {
  if (process.env.LLM_BASE_URL) return true;
  return Boolean(process.env[PROVIDERS[parseModelId(modelId).provider].keyEnv]);
}
