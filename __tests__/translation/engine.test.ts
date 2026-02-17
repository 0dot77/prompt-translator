import { describe, expect, it } from "vitest";
import { TranslationEngine } from "@/lib/translation/engine";
import { createDefaultPrompt } from "@/lib/types/unified-prompt";

describe("TranslationEngine", () => {
  const engine = new TranslationEngine();

  it("translates to multiple platforms", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a beautiful landscape";
    prompt.targetPlatforms = ["midjourney", "dalle3"];
    const result = engine.translate(prompt);
    expect(result.outputs).toHaveLength(2);
    expect(result.outputs[0].platformId).toBe("midjourney");
    expect(result.outputs[1].platformId).toBe("dalle3");
  });

  it("returns empty outputs for no platforms", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.targetPlatforms = [];
    const result = engine.translate(prompt);
    expect(result.outputs).toHaveLength(0);
  });

  it("handles unknown platform gracefully", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.targetPlatforms = ["unknown-platform"];
    const result = engine.translate(prompt);
    expect(result.outputs).toHaveLength(1);
    expect(result.outputs[0].warnings.some((w) => w.code === "TRANSLATION_ERROR")).toBe(true);
  });

  it("stores source prompt in result", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.targetPlatforms = ["midjourney"];
    const result = engine.translate(prompt);
    expect(result.sourcePrompt.text).toBe("test");
  });

  it("sets translatedAt timestamp", () => {
    const before = Date.now();
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.targetPlatforms = ["midjourney"];
    const result = engine.translate(prompt);
    expect(result.translatedAt).toBeGreaterThanOrEqual(before);
  });

  it("translates all 4 image platforms", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a cat";
    prompt.targetPlatforms = ["midjourney", "dalle3", "stable-diffusion", "flux"];
    const result = engine.translate(prompt);
    expect(result.outputs).toHaveLength(4);
    result.outputs.forEach((output) => {
      expect(output.raw.length).toBeGreaterThan(0);
    });
  });
});
