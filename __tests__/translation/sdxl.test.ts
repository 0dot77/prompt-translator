import { describe, expect, it } from "vitest";
import { SDXLTranslator } from "@/lib/translation/platforms/sdxl";
import { createDefaultPrompt } from "@/lib/types/unified-prompt";

describe("SDXLTranslator", () => {
  const translator = new SDXLTranslator();

  it("passes through prompt text", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a majestic dragon flying over mountains";
    const result = translator.translate(prompt);
    expect(result.positivePrompt).toBe("a majestic dragon flying over mountains");
  });

  it("suggests natural language for tag-only input", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl, long hair, blue eyes, school uniform, outdoors";
    const result = translator.translate(prompt);
    expect(result.warnings.some((w) => w.code === "STYLE_NOTE")).toBe(true);
  });

  it("does not warn for natural language input", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "A beautiful landscape with rolling hills and a sunset";
    const result = translator.translate(prompt);
    expect(result.warnings.some((w) => w.code === "STYLE_NOTE")).toBe(false);
  });

  it("generates default negative prompt", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    const result = translator.translate(prompt);
    expect(result.negativePrompt).toContain("worst quality");
  });

  it("recommends CFG in 1-15 range", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.quality = 7;
    const result = translator.translate(prompt);
    expect(result.recommendedCfg).toBeGreaterThanOrEqual(1);
    expect(result.recommendedCfg).toBeLessThanOrEqual(15);
  });
});
