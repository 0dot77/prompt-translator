import { describe, expect, it } from "vitest";
import { NoobaiTranslator } from "@/lib/translation/platforms/noobai";
import { createDefaultPrompt } from "@/lib/types/unified-prompt";

describe("NoobaiTranslator", () => {
  const translator = new NoobaiTranslator();

  it("adds quality and aesthetic tags for high quality", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl, blue eyes";
    prompt.quality = 9;
    const result = translator.translate(prompt);
    expect(result.positivePrompt).toContain("masterpiece");
    expect(result.positivePrompt).toContain("best quality");
    expect(result.positivePrompt).toContain("very awa");
  });

  it("adds moderate tags for medium quality", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl";
    prompt.quality = 6;
    const result = translator.translate(prompt);
    expect(result.positivePrompt).toContain("high quality");
    expect(result.positivePrompt).toContain("very awa");
    expect(result.positivePrompt).not.toContain("masterpiece");
  });

  it("converts natural language to tags", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "A cute anime girl with long flowing silver hair";
    const result = translator.translate(prompt);
    expect(result.warnings.some((w) => w.code === "CONVERTED_TO_TAGS")).toBe(true);
  });

  it("escapes parentheses in character names", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "lucy (cyberpunk), 1girl, red hair";
    const result = translator.translate(prompt);
    expect(result.positivePrompt).toContain("lucy \\(cyberpunk\\)");
  });

  it("strips existing score tags (NoobAI uses quality/aesthetic instead)", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "score_9, score_8_up, 1girl, happy";
    const result = translator.translate(prompt);
    expect(result.positivePrompt).not.toContain("score_9");
    expect(result.positivePrompt).not.toContain("score_8_up");
    expect(result.positivePrompt).toContain("1girl");
  });

  it("de-duplicates quality tags", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "masterpiece, best quality, 1girl, red dress";
    prompt.quality = 9;
    const result = translator.translate(prompt);
    // masterpiece should appear only once (from our prefix)
    const count = (result.positivePrompt.match(/masterpiece/g) || []).length;
    expect(count).toBe(1);
  });

  it("generates default negative prompt with aesthetic tag", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    const result = translator.translate(prompt);
    expect(result.negativePrompt).toContain("worst quality");
    expect(result.negativePrompt).toContain("worst aesthetic");
  });

  it("uses user negative prompt when provided", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.negativePrompt = "blurry, lowres";
    const result = translator.translate(prompt);
    expect(result.negativePrompt).toBe("blurry, lowres");
  });
});
