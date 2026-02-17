import { PLATFORM_CONFIGS } from "@/lib/types/platform-config";
import type { PlatformOutput, TranslationWarning } from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import { arToString } from "../utils/aspect-ratio";
import { mapNormalized } from "../utils/quality-map";
import { BasePlatformTranslator } from "./base-translator";

export class MidjourneyTranslator extends BasePlatformTranslator {
  readonly platformId = "midjourney" as const;
  readonly config = PLATFORM_CONFIGS.midjourney;

  translate(prompt: UnifiedPrompt): PlatformOutput {
    const warnings: TranslationWarning[] = [];
    const params: string[] = [];

    // Aspect ratio
    const ar = arToString(prompt.aspectRatio);
    params.push(`--ar ${ar}`);

    // Model version
    params.push("--v 7");

    // Quality: map 1-10 to --q (0.25, 0.5, 1)
    const qValue = prompt.quality <= 3 ? 0.25 : prompt.quality <= 6 ? 0.5 : 1;
    if (qValue !== 1) {
      params.push(`--q ${qValue}`);
    }

    // Stylize: map styleStrength 1-10 to --s 0-1000
    const stylize = Math.round(mapNormalized(prompt.styleStrength, 0, 1000));
    if (stylize !== 100) {
      // 100 is default
      params.push(`--s ${stylize}`);
    }

    // Negative prompt -> --no
    if (prompt.negativePrompt.trim()) {
      params.push(`--no ${prompt.negativePrompt.trim()}`);
    }

    // Seed
    if (prompt.seed !== undefined) {
      params.push(`--seed ${prompt.seed}`);
    }

    // Low style strength -> --style raw
    if (prompt.styleStrength <= 2) {
      params.push("--style raw");
    }

    const raw = `${prompt.text.trim()} ${params.join(" ")}`;

    return {
      platformId: this.platformId,
      raw,
      structured: {
        prompt: prompt.text.trim(),
        ar,
        v: 7,
        q: qValue,
        s: stylize,
        no: prompt.negativePrompt.trim() || undefined,
        seed: prompt.seed,
        style: prompt.styleStrength <= 2 ? "raw" : undefined,
      },
      warnings,
      isEnhanced: false,
    };
  }
}
