import { PLATFORM_CONFIGS } from "@/lib/types/platform-config";
import type { PlatformOutput, TranslationWarning } from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import { arToPixelDimensions } from "../utils/aspect-ratio";
import { mapNormalized } from "../utils/quality-map";
import { BasePlatformTranslator } from "./base-translator";

export class StableDiffusionTranslator extends BasePlatformTranslator {
  readonly platformId = "stable-diffusion" as const;
  readonly config = PLATFORM_CONFIGS["stable-diffusion"];

  translate(prompt: UnifiedPrompt): PlatformOutput {
    const warnings: TranslationWarning[] = [];

    // Positive prompt - add quality boosters based on quality level
    let positivePrompt = prompt.text.trim();
    if (prompt.quality >= 7) {
      positivePrompt = `${positivePrompt}, masterpiece, best quality, highly detailed`;
    } else if (prompt.quality >= 4) {
      positivePrompt = `${positivePrompt}, high quality, detailed`;
    }

    // Negative prompt
    let negativePrompt = prompt.negativePrompt.trim();
    if (!negativePrompt) {
      negativePrompt =
        "low quality, blurry, distorted, deformed, ugly, bad anatomy";
    }

    // CFG scale: quality 1-10 -> 3-15
    const cfgScale = Math.round(mapNormalized(prompt.quality, 3, 15));

    // Steps: quality 1-10 -> 20-50
    const steps = Math.round(mapNormalized(prompt.quality, 20, 50));

    // Dimensions from aspect ratio (base 1024, multiples of 64)
    const { width, height } = arToPixelDimensions(
      prompt.aspectRatio,
      1024,
      64
    );

    const structured = {
      positive_prompt: positivePrompt,
      negative_prompt: negativePrompt,
      cfg_scale: cfgScale,
      steps,
      sampler: "DPM++ 2M Karras",
      width,
      height,
      seed: prompt.seed ?? -1,
    };

    const raw = [
      `Positive: ${positivePrompt}`,
      `Negative: ${negativePrompt}`,
      `CFG Scale: ${cfgScale}`,
      `Steps: ${steps}`,
      `Sampler: DPM++ 2M Karras`,
      `Size: ${width}x${height}`,
      `Seed: ${prompt.seed ?? -1}`,
    ].join("\n");

    return {
      platformId: this.platformId,
      raw,
      structured,
      warnings,
      isEnhanced: false,
    };
  }
}
