import { describe, expect, it } from "vitest";
import { Dalle3Translator } from "@/lib/translation/platforms/dalle3";
import { createDefaultPrompt } from "@/lib/types/unified-prompt";

describe("Dalle3Translator", () => {
  const translator = new Dalle3Translator();

  it("generates valid JSON output", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a beautiful sunset over mountains";
    const result = translator.translate(prompt);
    const parsed = JSON.parse(result.raw);
    expect(parsed.model).toBe("dall-e-3");
    expect(parsed.prompt).toBe("a beautiful sunset over mountains");
  });

  it("maps 1:1 to 1024x1024", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.aspectRatio = { width: 1, height: 1, label: "1:1" };
    const result = translator.translate(prompt);
    expect(result.structured.size).toBe("1024x1024");
  });

  it("maps 16:9 to 1792x1024", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.aspectRatio = { width: 16, height: 9, label: "16:9" };
    const result = translator.translate(prompt);
    expect(result.structured.size).toBe("1792x1024");
  });

  it("snaps unsupported AR to closest and warns", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.aspectRatio = { width: 4, height: 3, label: "4:3" };
    const result = translator.translate(prompt);
    // 4:3 (1.33) is closest to 1:1 (1.0) among DALL-E's options
    expect(result.structured.size).toBe("1024x1024");
    expect(result.warnings.some((w) => w.code === "AR_SNAPPED")).toBe(true);
  });

  it("maps high quality to hd", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.quality = 8;
    const result = translator.translate(prompt);
    expect(result.structured.quality).toBe("hd");
  });

  it("maps low quality to standard", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.quality = 3;
    const result = translator.translate(prompt);
    expect(result.structured.quality).toBe("standard");
  });

  it("maps high style strength to vivid", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.styleStrength = 8;
    const result = translator.translate(prompt);
    expect(result.structured.style).toBe("vivid");
  });

  it("warns about negative prompt being unsupported", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.negativePrompt = "blurry";
    const result = translator.translate(prompt);
    expect(result.warnings.some((w) => w.code === "NEG_PROMPT_DROPPED")).toBe(true);
  });

  it("warns about seed being unsupported", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.seed = 42;
    const result = translator.translate(prompt);
    expect(result.warnings.some((w) => w.code === "SEED_DROPPED")).toBe(true);
  });
});
