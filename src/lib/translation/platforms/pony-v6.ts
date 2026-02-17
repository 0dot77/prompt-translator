import { MODEL_CONFIGS } from "@/lib/types/platform-config";
import type { ModelOutput, TranslationWarning } from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import {
  detectPromptStyle,
  isQualityTag,
  isScoreTag,
  isAestheticTag,
  naturalToTags,
} from "../utils/prompt-format";
import { BaseModelTranslator } from "./base-translator";

// Score tags are MANDATORY for Pony V6 - output quality drops dramatically without them
const POSITIVE_SCORE_TAGS = "score_9, score_8_up, score_7_up, score_6_up";
const NEGATIVE_SCORE_TAGS = "score_6, score_5, score_4, score_3, score_2, score_1";

const DEFAULT_NEGATIVE = `${NEGATIVE_SCORE_TAGS}, worst quality, low quality, bad anatomy, bad hands, watermark, text`;

export class PonyV6Translator extends BaseModelTranslator {
  readonly modelId = "pony-v6" as const;
  readonly config = MODEL_CONFIGS["pony-v6"];

  translate(prompt: UnifiedPrompt): ModelOutput {
    const warnings: TranslationWarning[] = [];
    let positivePrompt = prompt.text.trim();

    // Convert natural language to tags
    const style = detectPromptStyle(positivePrompt);
    if (style === "natural") {
      positivePrompt = naturalToTags(positivePrompt);
      warnings.push({
        code: "CONVERTED_TO_TAGS",
        message: "Natural language converted to tag format for Pony V6",
        severity: "info",
      });
    }

    // Strip existing quality, score, and aesthetic tags to rebuild properly
    const contentTags = positivePrompt
      .split(",")
      .map((t) => t.trim())
      .filter(
        (t) =>
          t.length > 0 &&
          !isScoreTag(t) &&
          !isQualityTag(t) &&
          !isAestheticTag(t)
      );

    // Build: score tags + source tag + content
    // Score tags MUST be at the beginning
    const parts: string[] = [POSITIVE_SCORE_TAGS];

    // Add source tag based on style strength
    if (prompt.styleStrength >= 7) {
      parts.push("source_anime");
    }

    parts.push(...contentTags);

    positivePrompt = parts.join(", ");

    // Negative prompt: score-based negatives are critical for Pony V6
    let negativePrompt = prompt.negativePrompt.trim();
    if (negativePrompt) {
      // Prepend negative score tags if not already present
      if (!negativePrompt.includes("score_")) {
        negativePrompt = `${NEGATIVE_SCORE_TAGS}, ${negativePrompt}`;
      }
    } else {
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
