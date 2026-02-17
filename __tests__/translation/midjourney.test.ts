import { describe, expect, it } from "vitest";
import { MidjourneyTranslator } from "@/lib/translation/platforms/midjourney";
import { createDefaultPrompt } from "@/lib/types/unified-prompt";

describe("MidjourneyTranslator", () => {
  const translator = new MidjourneyTranslator();

  it("generates basic prompt with default parameters", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a serene mountain landscape at sunset";
    const result = translator.translate(prompt);
    expect(result.raw).toContain("a serene mountain landscape at sunset");
    expect(result.raw).toContain("--ar 1:1");
    expect(result.raw).toContain("--v 7");
  });

  it("maps aspect ratio correctly", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.aspectRatio = { width: 16, height: 9, label: "16:9" };
    const result = translator.translate(prompt);
    expect(result.raw).toContain("--ar 16:9");
  });

  it("maps negative prompt to --no syntax", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a cat";
    prompt.negativePrompt = "blurry, low quality";
    const result = translator.translate(prompt);
    expect(result.raw).toContain("--no blurry, low quality");
  });

  it("includes seed when provided", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.seed = 12345;
    const result = translator.translate(prompt);
    expect(result.raw).toContain("--seed 12345");
  });

  it("maps low quality to --q 0.25", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.quality = 2;
    const result = translator.translate(prompt);
    expect(result.raw).toContain("--q 0.25");
  });

  it("maps high quality to no --q (default is 1)", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.quality = 9;
    const result = translator.translate(prompt);
    expect(result.raw).not.toContain("--q");
  });

  it("adds --style raw for very low style strength", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.styleStrength = 1;
    const result = translator.translate(prompt);
    expect(result.raw).toContain("--style raw");
  });

  it("maps stylize value based on style strength", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.styleStrength = 10;
    const result = translator.translate(prompt);
    expect(result.raw).toContain("--s 1000");
  });

  it("emits no warnings for basic prompt", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a simple scene";
    const result = translator.translate(prompt);
    expect(result.warnings).toHaveLength(0);
  });

  it("populates structured output", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test image";
    const result = translator.translate(prompt);
    expect(result.structured.prompt).toBe("test image");
    expect(result.structured.v).toBe(7);
  });
});
