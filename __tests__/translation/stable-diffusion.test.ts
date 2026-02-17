import { describe, expect, it } from "vitest";
import { StableDiffusionTranslator } from "@/lib/translation/platforms/stable-diffusion";
import { createDefaultPrompt } from "@/lib/types/unified-prompt";

describe("StableDiffusionTranslator", () => {
  const translator = new StableDiffusionTranslator();

  it("includes quality boosters for high quality", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a dragon";
    prompt.quality = 9;
    const result = translator.translate(prompt);
    expect(result.structured.positive_prompt).toContain("masterpiece");
    expect(result.structured.positive_prompt).toContain("best quality");
  });

  it("uses moderate boosters for medium quality", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a dragon";
    prompt.quality = 5;
    const result = translator.translate(prompt);
    expect(result.structured.positive_prompt).toContain("high quality");
    expect(result.structured.positive_prompt).not.toContain("masterpiece");
  });

  it("adds default negative prompt when none provided", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    const result = translator.translate(prompt);
    expect(result.structured.negative_prompt).toContain("low quality");
  });

  it("uses user's negative prompt", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.negativePrompt = "text, watermark";
    const result = translator.translate(prompt);
    expect(result.structured.negative_prompt).toBe("text, watermark");
  });

  it("maps quality to cfg_scale in range 3-15", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.quality = 1;
    const low = translator.translate(prompt);
    prompt.quality = 10;
    const high = translator.translate(prompt);
    expect(low.structured.cfg_scale).toBe(3);
    expect(high.structured.cfg_scale).toBe(15);
  });

  it("maps quality to steps in range 20-50", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.quality = 1;
    const low = translator.translate(prompt);
    prompt.quality = 10;
    const high = translator.translate(prompt);
    expect(low.structured.steps).toBe(20);
    expect(high.structured.steps).toBe(50);
  });

  it("produces dimensions as multiples of 64", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.aspectRatio = { width: 16, height: 9, label: "16:9" };
    const result = translator.translate(prompt);
    const w = result.structured.width as number;
    const h = result.structured.height as number;
    expect(w % 64).toBe(0);
    expect(h % 64).toBe(0);
  });

  it("passes seed through", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.seed = 999;
    const result = translator.translate(prompt);
    expect(result.structured.seed).toBe(999);
  });

  it("uses -1 for random seed when none provided", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    const result = translator.translate(prompt);
    expect(result.structured.seed).toBe(-1);
  });

  it("sets sampler to DPM++ 2M Karras", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    const result = translator.translate(prompt);
    expect(result.structured.sampler).toBe("DPM++ 2M Karras");
  });
});
