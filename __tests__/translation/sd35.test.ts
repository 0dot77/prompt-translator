import { describe, expect, it } from "vitest";
import { SD35Translator } from "@/lib/translation/platforms/sd35";
import { createDefaultPrompt } from "@/lib/types/unified-prompt";

describe("SD35Translator", () => {
  const translator = new SD35Translator();

  it("passes through natural language", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "A photorealistic portrait of a woman in soft lighting";
    const result = translator.translate(prompt);
    expect(result.positivePrompt).toBe(prompt.text);
  });

  it("strips score tags", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "score_9, score_8_up, 1girl, red dress";
    const result = translator.translate(prompt);
    expect(result.positivePrompt).not.toContain("score_9");
    expect(result.positivePrompt).toContain("1girl");
    expect(result.warnings.some((w) => w.code === "TAGS_STRIPPED")).toBe(true);
  });

  it("suggests natural language for pure tag input", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl, long hair, sunset, dramatic";
    const result = translator.translate(prompt);
    expect(result.warnings.some((w) => w.code === "STYLE_NOTE")).toBe(true);
  });

  it("supports optional negative prompt", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.negativePrompt = "blurry";
    const result = translator.translate(prompt);
    expect(result.negativePrompt).toBe("blurry");
  });

  it("allows empty negative prompt", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    const result = translator.translate(prompt);
    expect(result.negativePrompt).toBe("");
  });

  it("recommends CFG in 1-10 range", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.quality = 7;
    const result = translator.translate(prompt);
    expect(result.recommendedCfg).toBeGreaterThanOrEqual(1);
    expect(result.recommendedCfg).toBeLessThanOrEqual(10);
  });
});
