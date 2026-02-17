import { describe, expect, it } from "vitest";
import { FluxTranslator } from "@/lib/translation/platforms/flux";
import { createDefaultPrompt } from "@/lib/types/unified-prompt";

describe("FluxTranslator", () => {
  const translator = new FluxTranslator();

  it("passes prompt text through as natural language", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a beautiful field of sunflowers";
    const result = translator.translate(prompt);
    expect(result.structured.prompt).toBe("a beautiful field of sunflowers");
  });

  it("duplicates prompt to prompt_2 for dual encoder", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test scene";
    const result = translator.translate(prompt);
    expect(result.structured.prompt_2).toBe(result.structured.prompt);
  });

  it("maps quality to guidance_scale in range 2-7", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.quality = 1;
    const low = translator.translate(prompt);
    prompt.quality = 10;
    const high = translator.translate(prompt);
    expect(low.structured.guidance_scale).toBe(2);
    expect(high.structured.guidance_scale).toBe(7);
  });

  it("maps quality to steps in range 20-50", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.quality = 10;
    const result = translator.translate(prompt);
    expect(result.structured.num_inference_steps).toBe(50);
  });

  it("produces dimensions as multiples of 16", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.aspectRatio = { width: 16, height: 9, label: "16:9" };
    const result = translator.translate(prompt);
    const w = result.structured.width as number;
    const h = result.structured.height as number;
    expect(w % 16).toBe(0);
    expect(h % 16).toBe(0);
  });

  it("warns about negative prompt being unsupported", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.negativePrompt = "blurry stuff";
    const result = translator.translate(prompt);
    expect(result.warnings.some((w) => w.code === "NEG_PROMPT_DROPPED")).toBe(true);
  });

  it("does not warn when no negative prompt", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    const result = translator.translate(prompt);
    expect(result.warnings).toHaveLength(0);
  });
});
