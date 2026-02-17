import { MODEL_CONFIGS } from "@/lib/types/platform-config";
import type { ModelOutput, TranslationWarning } from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import { detectPromptStyle } from "../utils/prompt-format";
import { BaseModelTranslator } from "./base-translator";

const DEFAULT_NEGATIVE =
  "worst quality, low quality, blurry, deformed, distorted, watermark, text";

export class SDXLTranslator extends BaseModelTranslator {
  readonly modelId = "sdxl" as const;
  readonly config = MODEL_CONFIGS.sdxl;

  translate(prompt: UnifiedPrompt): ModelOutput {
    const warnings: TranslationWarning[] = [];
    let positivePrompt = prompt.text.trim();

    // SDXL handles both styles well, but performs best with hybrid
    const style = detectPromptStyle(positivePrompt);
    if (style === "tags") {
      warnings.push({
        code: "STYLE_NOTE",
        message: "SDXL also handles natural language well — consider a more descriptive prompt for better results",
        severity: "info",
      });
    }

    // Negative prompt
    let negativePrompt = prompt.negativePrompt.trim();
    if (!negativePrompt) {
      negativePrompt = DEFAULT_NEGATIVE;
    }

    return {
      modelId: this.modelId,
      positivePrompt,
      negativePrompt,
      recommendedCfg: this.mapCfg(prompt.quality),
      recommendedSteps: this.mapSteps(prompt.quality),
      warnings,
      isEnhanced: false,
    };
  }
}
