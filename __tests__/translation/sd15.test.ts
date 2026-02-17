import { describe, expect, it } from "vitest";
import { SD15Translator } from "@/lib/translation/platforms/sd15";
import { createDefaultPrompt } from "@/lib/types/unified-prompt";

describe("SD15Translator", () => {
  const translator = new SD15Translator();

  it("adds quality tags for high quality", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl, long hair, blue eyes";
    prompt.quality = 9;
    const result = translator.translate(prompt);
    expect(result.positivePrompt).toContain("masterpiece");
    expect(result.positivePrompt).toContain("best quality");
    expect(result.positivePrompt).toContain("1girl, long hair, blue eyes");
  });

  it("adds moderate quality tags for medium quality", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a landscape";
    prompt.quality = 5;
    const result = translator.translate(prompt);
    expect(result.positivePrompt).toContain("high quality");
    expect(result.positivePrompt).not.toContain("masterpiece");
  });

  it("converts natural language to tags", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "A beautiful girl with long flowing hair standing in a garden";
    const result = translator.translate(prompt);
    expect(result.warnings.some((w) => w.code === "CONVERTED_TO_TAGS")).toBe(true);
    // Should not contain typical natural language structure
    expect(result.positivePrompt).not.toContain("A beautiful");
  });

  it("preserves tag-based input", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl, red dress, sunset, dramatic lighting";
    const result = translator.translate(prompt);
    expect(result.positivePrompt).toContain("1girl");
    expect(result.positivePrompt).toContain("red dress");
    expect(result.warnings.some((w) => w.code === "CONVERTED_TO_TAGS")).toBe(false);
  });

  it("generates default negative prompt", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    const result = translator.translate(prompt);
    expect(result.negativePrompt).toContain("worst quality");
    expect(result.negativePrompt).toContain("bad anatomy");
  });

  it("uses user negative prompt when provided", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.negativePrompt = "blurry, text";
    const result = translator.translate(prompt);
    expect(result.negativePrompt).toBe("blurry, text");
  });

  it("recommends appropriate CFG and steps", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.quality = 7;
    const result = translator.translate(prompt);
    expect(result.recommendedCfg).toBeGreaterThanOrEqual(1);
    expect(result.recommendedCfg).toBeLessThanOrEqual(20);
    expect(result.recommendedSteps).toBeGreaterThanOrEqual(15);
    expect(result.recommendedSteps).toBeLessThanOrEqual(50);
  });
});
