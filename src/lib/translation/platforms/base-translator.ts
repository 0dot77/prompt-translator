import type { PlatformConfig, PlatformId } from "@/lib/types/platform-config";
import type { PlatformOutput, TranslationWarning } from "@/lib/types/translation-result";
import type { AspectRatio, UnifiedPrompt } from "@/lib/types/unified-prompt";
import { findClosestAspectRatio } from "../utils/aspect-ratio";

export abstract class BasePlatformTranslator {
  abstract readonly platformId: PlatformId;
  abstract readonly config: PlatformConfig;

  abstract translate(prompt: UnifiedPrompt): PlatformOutput;

  protected snapAspectRatio(
    target: AspectRatio
  ): { result: AspectRatio; warning?: TranslationWarning } {
    const supported = this.config.constraints.supportedAspectRatios;
    if (supported === "any") {
      return { result: target };
    }
    return findClosestAspectRatio(target, supported);
  }

  protected truncatePrompt(
    text: string,
    max?: number
  ): { text: string; warning?: TranslationWarning } {
    const limit = max ?? this.config.constraints.maxPromptLength;
    if (!limit || text.length <= limit) return { text };
    return {
      text: text.slice(0, limit),
      warning: {
        code: "PROMPT_TRUNCATED",
        message: `Prompt truncated to ${limit} characters`,
        severity: "warning",
      },
    };
  }

  protected warnIfUnsupported(
    featureName: string,
    featureCode: string,
    hasValue: boolean,
    isSupported: boolean
  ): TranslationWarning | undefined {
    if (hasValue && !isSupported) {
      return {
        code: featureCode,
        message: `${this.config.name} does not support ${featureName}`,
        severity: "warning",
      };
    }
    return undefined;
  }
}
