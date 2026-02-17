import { describe, expect, it } from "vitest";
import { FluxTranslator } from "@/lib/translation/platforms/flux";
import { createDefaultPrompt } from "@/lib/types/unified-prompt";

describe("FluxTranslator", () => {
  const translator = new FluxTranslator();

  it("passes natural language through as-is", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "A beautiful sunset over mountain peaks with golden light";
    const result = translator.translate(prompt);
    expect(result.positivePrompt).toBe("A beautiful sunset over mountain peaks with golden light");
    expect(result.warnings).toHaveLength(0);
  });

  it("converts tag-based prompt to natural language", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl, long hair, blue eyes, school uniform, outdoors";
    const result = translator.translate(prompt);
    expect(result.warnings.some((w) => w.code === "CONVERTED_TO_NATURAL")).toBe(true);
    // Should no longer look like comma-separated tags
    expect(result.positivePrompt).not.toBe(prompt.text);
  });

  it("strips quality tags from mixed input", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "masterpiece, best quality, a cat sitting on a windowsill";
    const result = translator.translate(prompt);
    expect(result.positivePrompt).not.toContain("masterpiece");
    expect(result.positivePrompt).not.toContain("best quality");
    expect(result.positivePrompt).toContain("cat sitting on a windowsill");
  });

  it("strips score tags", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "score_9, score_8_up, a beautiful landscape";
    const result = translator.translate(prompt);
    expect(result.positivePrompt).not.toContain("score_9");
    expect(result.positivePrompt).not.toContain("score_8_up");
  });

  it("returns empty negative prompt", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    const result = translator.translate(prompt);
    expect(result.negativePrompt).toBe("");
  });

  it("warns about negative prompt being dropped", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.negativePrompt = "blurry, low quality";
    const result = translator.translate(prompt);
    expect(result.warnings.some((w) => w.code === "NEG_PROMPT_DROPPED")).toBe(true);
  });

  it("recommends low CFG (1-7 range)", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.quality = 7;
    const result = translator.translate(prompt);
    expect(result.recommendedCfg).toBeLessThanOrEqual(7);
    expect(result.recommendedCfg).toBeGreaterThanOrEqual(1);
  });
});
