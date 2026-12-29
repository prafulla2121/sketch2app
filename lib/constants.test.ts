import { test } from "node:test";
import assert from "node:assert/strict";
import { FALLBACK_MODEL, MODELS, resolveModel, VISION_MODEL } from "./constants";
import { parseModelId } from "./llm";

test("every model id names a known free provider", () => {
  for (const model of [...MODELS.map((m) => m.value), VISION_MODEL]) {
    assert.doesNotThrow(() => parseModelId(model), model);
  }
  assert.deepEqual(parseModelId("openrouter:qwen/qwen3-coder:free"), {
    provider: "openrouter",
    model: "qwen/qwen3-coder:free",
  });
  assert.throws(() => parseModelId("together:llama"));
  assert.throws(() => parseModelId(":x"));
});

test("unknown or non-string models are rejected instead of passed through", () => {
  for (const model of [
    "meta-llama/Llama-3.1-405B-Instruct",
    "groq:not-in-the-list",
    "",
    "__proto__",
    "constructor",
    undefined,
    null,
    42,
    { value: FALLBACK_MODEL },
  ]) {
    assert.equal(resolveModel(model), null, String(model));
  }
  assert.equal(resolveModel(FALLBACK_MODEL), FALLBACK_MODEL);
});
