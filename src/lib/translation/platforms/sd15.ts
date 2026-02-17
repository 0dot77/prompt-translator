import { MODEL_CONFIGS } from "@/lib/types/platform-config";
import type { ModelOutput, TranslationWarning } from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import {
  detectPromptStyle,
  naturalToTags,
} from "../utils/prompt-format";
import { BaseModelTranslator } from "./base-translator";

const DEFAULT_NEGATIVE =
  "worst quality, low quality, bad anatomy, bad hands, missing fingers, extra digit, fewer digits, cropped, watermark, signature, text";

export class SD15Translator extends BaseModelTranslator {
  readonly modelId = "sd15" as const;
  readonly config = MODEL_CONFIGS.sd15;

  translate(prompt: UnifiedPrompt): ModelOutput {
    const warnings: TranslationWarning[] = [];
    let positivePrompt = prompt.text.trim();

    // Convert natural language to tags if needed
    const style = detectPromptStyle(positivePrompt);
    if (style === "natural") {
      positivePrompt = naturalToTags(positivePrompt);
      warnings.push({
        code: "CONVERTED_TO_TAGS",
        message: "Natural language converted to tag format for SD 1.5",
        severity: "info",
      });
    }

    // Add quality tags based on quality level
    const qualityTags: string[] = [];
    if (prompt.quality >= 8) {
      qualityTags.push("masterpiece", "best quality", "highly detailed");
    } else if (prompt.quality >= 5) {
      qualityTags.push("high quality", "detailed");
    }

    if (qualityTags.length > 0) {
      positivePrompt = `${qualityTags.join(", ")}, ${positivePrompt}`;
    }

    // Negative prompt: use user's or default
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
