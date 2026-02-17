import type { ModelConfig, ModelId } from "@/lib/types/platform-config";
import type { ModelOutput, TranslationWarning } from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import { mapNormalized } from "../utils/quality-map";

export abstract class BaseModelTranslator {
  abstract readonly modelId: ModelId;
  abstract readonly config: ModelConfig;

  abstract translate(prompt: UnifiedPrompt): ModelOutput;

  protected mapCfg(quality: number): number {
    const [min, max] = this.config.constraints.cfgRange;
    return parseFloat(mapNormalized(quality, min, max).toFixed(1));
  }

  protected mapSteps(quality: number): number {
    const [min, max] = this.config.constraints.stepsRange;
    return Math.round(mapNormalized(quality, min, max));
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
        message: `${this.config.shortName} does not support ${featureName}`,
        severity: "warning",
      };
    }
    return undefined;
  }
}

// Legacy alias
export type BasePlatformTranslator = BaseModelTranslator;
