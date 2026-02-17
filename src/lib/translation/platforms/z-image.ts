import { MODEL_CONFIGS } from "@/lib/types/platform-config";
import type { ModelOutput, TranslationWarning } from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import {
  detectPromptStyle,
  isQualityTag,
  isScoreTag,
  isAestheticTag,
  tagsToNatural,
} from "../utils/prompt-format";
import { BaseModelTranslator } from "./base-translator";

export class ZImageTranslator extends BaseModelTranslator {
  readonly modelId = "z-image" as const;
  readonly config = MODEL_CONFIGS["z-image"];

  translate(prompt: UnifiedPrompt): ModelOutput {
    const warnings: TranslationWarning[] = [];
    let positivePrompt = prompt.text.trim();

    // Convert tag-based prompts to natural language
    const style = detectPromptStyle(positivePrompt);
    if (style === "tags") {
      positivePrompt = tagsToNatural(positivePrompt);
      warnings.push({
        code: "CONVERTED_TO_NATURAL",
        message: "Tag-based prompt converted to natural language for Z-Image",
        severity: "info",
      });
    } else if (style === "mixed") {
      // Strip quality/score/aesthetic tags that Z-Image doesn't need
      const cleaned = positivePrompt
        .split(",")
        .map((t) => t.trim())
        .filter(
          (t) =>
            t.length > 0 &&
            !isQualityTag(t) &&
            !isScoreTag(t) &&
            !isAestheticTag(t)
        )
        .join(", ");
      if (cleaned !== positivePrompt) {
        positivePrompt = cleaned;
        warnings.push({
          code: "TAGS_STRIPPED",
          message: "Quality/score tags removed (Z-Image doesn't need them)",
          severity: "info",
        });
      }
    }

    // Warn about negative prompt
    const negWarn = this.warnIfUnsupported(
      "negative prompts (consider rephrasing positively)",
      "NEG_PROMPT_DROPPED",
      !!prompt.negativePrompt.trim(),
      false
    );
    if (negWarn) warnings.push(negWarn);

    return {
      modelId: this.modelId,
      positivePrompt,
      negativePrompt: "",
      recommendedCfg: this.mapCfg(prompt.quality),
      recommendedSteps: this.mapSteps(prompt.quality),
      warnings,
      isEnhanced: false,
    };
  }
}
