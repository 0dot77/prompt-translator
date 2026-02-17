import { MODEL_CONFIGS } from "@/lib/types/platform-config";
import type { ModelOutput, TranslationWarning } from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import {
  detectPromptStyle,
  isScoreTag,
  isAestheticTag,
  tagsToNatural,
} from "../utils/prompt-format";
import { BaseModelTranslator } from "./base-translator";

export class SD35Translator extends BaseModelTranslator {
  readonly modelId = "sd35" as const;
  readonly config = MODEL_CONFIGS.sd35;

  translate(prompt: UnifiedPrompt): ModelOutput {
    const warnings: TranslationWarning[] = [];
    let positivePrompt = prompt.text.trim();

    // SD 3.5 works well with both styles but prefers descriptive text for T5
    const style = detectPromptStyle(positivePrompt);

    // Strip model-specific tags that don't apply (score tags, aesthetic tags)
    if (style === "tags" || style === "mixed") {
      const cleaned = positivePrompt
        .split(",")
        .map((t) => t.trim())
        .filter(
          (t) => t.length > 0 && !isScoreTag(t) && !isAestheticTag(t)
        )
        .join(", ");

      if (cleaned !== positivePrompt) {
        positivePrompt = cleaned;
        warnings.push({
          code: "TAGS_STRIPPED",
          message: "Score/aesthetic tags removed (not needed for SD 3.5)",
          severity: "info",
        });
      }
    }

    // For pure tag input, suggest natural language
    if (style === "tags") {
      warnings.push({
        code: "STYLE_NOTE",
        message: "SD 3.5 works best with descriptive natural language (T5 encoder). Consider a more narrative prompt.",
        severity: "info",
      });
    }

    // Negative prompt: supported but optional
    const negativePrompt = prompt.negativePrompt.trim();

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
