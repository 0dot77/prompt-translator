import { describe, expect, it } from "vitest";
import { PonyV6Translator } from "@/lib/translation/platforms/pony-v6";
import { createDefaultPrompt } from "@/lib/types/unified-prompt";

describe("PonyV6Translator", () => {
  const translator = new PonyV6Translator();

  it("prepends mandatory score tags", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl, red hair, smiling";
    const result = translator.translate(prompt);
    expect(result.positivePrompt).toMatch(/^score_9/);
    expect(result.positivePrompt).toContain("score_8_up");
    expect(result.positivePrompt).toContain("score_7_up");
    expect(result.positivePrompt).toContain("score_6_up");
  });

  it("adds source_anime for high style strength", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl";
    prompt.styleStrength = 8;
    const result = translator.translate(prompt);
    expect(result.positivePrompt).toContain("source_anime");
  });

  it("does not add source tag for low style strength", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl";
    prompt.styleStrength = 3;
    const result = translator.translate(prompt);
    expect(result.positivePrompt).not.toContain("source_anime");
  });

  it("converts natural language to tags", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "A cute girl with pink hair standing in a field of flowers";
    const result = translator.translate(prompt);
    expect(result.warnings.some((w) => w.code === "CONVERTED_TO_TAGS")).toBe(true);
    expect(result.positivePrompt).toMatch(/^score_9/);
  });

  it("strips existing score tags to avoid duplication", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "score_9, score_8_up, 1girl, happy";
    const result = translator.translate(prompt);
    // score_9 should appear only at the beginning from our prefix
    const scoreCount = (result.positivePrompt.match(/score_9,/g) || []).length;
    expect(scoreCount).toBe(1);
  });

  it("includes negative score tags in negative prompt", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl";
    const result = translator.translate(prompt);
    expect(result.negativePrompt).toContain("score_6");
    expect(result.negativePrompt).toContain("score_5");
    expect(result.negativePrompt).toContain("score_1");
  });

  it("prepends negative score tags to user negative prompt", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl";
    prompt.negativePrompt = "blurry, text";
    const result = translator.translate(prompt);
    expect(result.negativePrompt).toContain("score_6");
    expect(result.negativePrompt).toContain("blurry, text");
  });

  it("preserves content tags after score prefix", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl, red hair, sunset, dramatic lighting";
    const result = translator.translate(prompt);
    expect(result.positivePrompt).toContain("1girl");
    expect(result.positivePrompt).toContain("red hair");
    expect(result.positivePrompt).toContain("sunset");
  });
});
