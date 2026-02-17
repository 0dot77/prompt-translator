import { MODEL_CONFIGS } from "@/lib/types/platform-config";
import type { ModelOutput, TranslationWarning } from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import {
  detectPromptStyle,
  escapeParensForNoobai,
  isQualityTag,
  isScoreTag,
  naturalToTags,
} from "../utils/prompt-format";
import { BaseModelTranslator } from "./base-translator";

const DEFAULT_NEGATIVE =
  "worst quality, bad quality, bad anatomy, bad hands, missing fingers, extra digit, fewer digits, watermark, signature, text, worst aesthetic";

export class NoobaiTranslator extends BaseModelTranslator {
  readonly modelId = "noobai" as const;
  readonly config = MODEL_CONFIGS.noobai;

  translate(prompt: UnifiedPrompt): ModelOutput {
    const warnings: TranslationWarning[] = [];
    let positivePrompt = prompt.text.trim();

    // Convert natural language to tags
    const style = detectPromptStyle(positivePrompt);
    if (style === "natural") {
      positivePrompt = naturalToTags(positivePrompt);
      warnings.push({
        code: "CONVERTED_TO_TAGS",
        message: "Natural language converted to tag format for NoobAI",
        severity: "info",
      });
    }

    // Strip existing score tags (NoobAI uses quality/aesthetic, not score)
    const tags = positivePrompt
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0 && !isScoreTag(t));

    // Escape parentheses in character/series names
    const escapedTags = tags.map((tag) => {
      // Only escape if it looks like a character name with parens: "name (series)"
      if (/\w+\s*\([^)]+\)/.test(tag) && !tag.startsWith("(")) {
        return escapeParensForNoobai(tag);
      }
      return tag;
    });

    // Remove existing quality tags to re-add in correct order
    const contentTags = escapedTags.filter((t) => !isQualityTag(t));

    // Build quality prefix based on quality level
    const qualityPrefix: string[] = [];
    if (prompt.quality >= 8) {
      qualityPrefix.push("masterpiece", "best quality", "very awa");
    } else if (prompt.quality >= 5) {
      qualityPrefix.push("high quality", "very awa");
    } else {
      qualityPrefix.push("good quality");
    }

    positivePrompt = [...qualityPrefix, ...contentTags].join(", ");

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
