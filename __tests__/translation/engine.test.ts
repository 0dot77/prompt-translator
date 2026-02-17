import { describe, expect, it } from "vitest";
import { TranslationEngine } from "@/lib/translation/engine";
import { createDefaultPrompt } from "@/lib/types/unified-prompt";

describe("TranslationEngine", () => {
  const engine = new TranslationEngine();

  it("translates to multiple models", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a beautiful landscape";
    prompt.targetPlatforms = ["sd15", "flux"];
    const result = engine.translate(prompt);
    expect(result.outputs).toHaveLength(2);
    expect(result.outputs[0].modelId).toBe("sd15");
    expect(result.outputs[1].modelId).toBe("flux");
  });

  it("returns empty outputs for no models", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.targetPlatforms = [];
    const result = engine.translate(prompt);
    expect(result.outputs).toHaveLength(0);
  });

  it("handles unknown model gracefully", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.targetPlatforms = ["unknown-model"];
    const result = engine.translate(prompt);
    expect(result.outputs).toHaveLength(1);
    expect(result.outputs[0].warnings.some((w) => w.code === "TRANSLATION_ERROR")).toBe(true);
  });

  it("translates all 6 models", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "a cat sitting on a windowsill";
    prompt.targetPlatforms = ["sd15", "sdxl", "flux", "noobai", "pony-v6", "sd35"];
    const result = engine.translate(prompt);
    expect(result.outputs).toHaveLength(6);
    result.outputs.forEach((output) => {
      expect(output.positivePrompt.length).toBeGreaterThan(0);
    });
  });

  it("produces different outputs for tag vs natural language models", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl, long hair, blue eyes, masterpiece, best quality";
    prompt.targetPlatforms = ["sd15", "flux"];
    const result = engine.translate(prompt);

    const sd15Out = result.outputs.find((o) => o.modelId === "sd15")!;
    const fluxOut = result.outputs.find((o) => o.modelId === "flux")!;

    // SD 1.5 should preserve tags; Flux should convert to natural language
    expect(sd15Out.positivePrompt).toContain("1girl");
    expect(fluxOut.positivePrompt).not.toContain("masterpiece");
  });

  it("adds score tags for Pony V6 but not for others", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "1girl, happy";
    prompt.targetPlatforms = ["pony-v6", "sdxl"];
    const result = engine.translate(prompt);

    const ponyOut = result.outputs.find((o) => o.modelId === "pony-v6")!;
    const sdxlOut = result.outputs.find((o) => o.modelId === "sdxl")!;

    expect(ponyOut.positivePrompt).toContain("score_9");
    expect(sdxlOut.positivePrompt).not.toContain("score_9");
  });

  it("drops negative prompt for Flux but keeps for SD models", () => {
    const prompt = createDefaultPrompt();
    prompt.text = "test";
    prompt.negativePrompt = "blurry";
    prompt.targetPlatforms = ["flux", "sd15"];
    const result = engine.translate(prompt);

    const fluxOut = result.outputs.find((o) => o.modelId === "flux")!;
    const sd15Out = result.outputs.find((o) => o.modelId === "sd15")!;

    expect(fluxOut.negativePrompt).toBe("");
    expect(sd15Out.negativePrompt).toBe("blurry");
  });
});
