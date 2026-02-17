import { PLATFORM_CONFIGS } from "@/lib/types/platform-config";
import type { PlatformOutput, TranslationWarning } from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import { arToPixelDimensions } from "../utils/aspect-ratio";
import { mapNormalized } from "../utils/quality-map";
import { BasePlatformTranslator } from "./base-translator";

export class FluxTranslator extends BasePlatformTranslator {
  readonly platformId = "flux" as const;
  readonly config = PLATFORM_CONFIGS.flux;

  translate(prompt: UnifiedPrompt): PlatformOutput {
    const warnings: TranslationWarning[] = [];

    // Flux uses natural language - pass through as-is
    const promptText = prompt.text.trim();

    // Guidance scale: Flux uses lower CFG ~2-7, default 3.5
    const guidanceScale = parseFloat(
      mapNormalized(prompt.quality, 2.0, 7.0).toFixed(1)
    );

    // Steps: Flux schnell uses 2-4, dev uses 20-50
    // We target "dev" mode for quality
    const steps = Math.round(mapNormalized(prompt.quality, 20, 50));

    // Dimensions (multiples of 16, max ~4MP)
    const { width, height } = arToPixelDimensions(
      prompt.aspectRatio,
      1024,
      16
    );

    // Warn: no negative prompt
    const negWarn = this.warnIfUnsupported(
      "negative prompts",
      "NEG_PROMPT_DROPPED",
      !!prompt.negativePrompt.trim(),
      false
    );
    if (negWarn) warnings.push(negWarn);

    const structured = {
      prompt: promptText,
      prompt_2: promptText,
      guidance_scale: guidanceScale,
      num_inference_steps: steps,
      width,
      height,
      seed: prompt.seed ?? -1,
    };

    const raw = [
      `Prompt: ${promptText}`,
      `Guidance Scale: ${guidanceScale}`,
      `Steps: ${steps}`,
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
