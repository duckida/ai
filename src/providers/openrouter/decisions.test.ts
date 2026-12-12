import { describe, expect, test } from "bun:test";

import { isJevModel, jevTokens } from "./decisions";

describe("Jev route helpers", () => {
  test("jevTokens reads usage and defaults missing output tokens to zero", () => {
    expect(jevTokens({ usage: { input_tokens: 1_000, output_tokens: 20 } })).toEqual({
      inputTokens: 1_000,
      outputTokens: 20,
    });
    expect(jevTokens({ usage: { input_tokens: 5 } })).toEqual({ inputTokens: 5, outputTokens: 0 });
  });

  test("jevTokens is null without usable input tokens", () => {
    expect(jevTokens({})).toBeNull();
    expect(jevTokens({ usage: null })).toBeNull();
    expect(jevTokens({ usage: { input_tokens: -1 } })).toBeNull();
    expect(jevTokens({ usage: { input_tokens: 1.5 } })).toBeNull();
  });

  test("isJevModel accepts only the Jev family", () => {
    expect(isJevModel("jev-latest")).toBe(true);
    expect(isJevModel("jev")).toBe(true);
    expect(isJevModel("gpt-4")).toBe(false);
  });
});
