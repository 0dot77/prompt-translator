import type { ModelId } from "@/lib/types/platform-config";
import type {
  ModelOutput,
  TranslationResult,
} from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import { getTranslator } from "./platforms";

export class TranslationEngine {
  translate(prompt: UnifiedPrompt): TranslationResult {
    const outputs: ModelOutput[] = [];

    for (const modelId of prompt.targetPlatforms) {
      try {
        const translator = getTranslator(modelId as ModelId);
        const output = translator.translate(prompt);
        outputs.push(output);
      } catch (err) {
        outputs.push({
          modelId: modelId as ModelId,
          positivePrompt: "",
          negativePrompt: "",
          recommendedCfg: 7,
          recommendedSteps: 30,
          warnings: [
            {
              code: "TRANSLATION_ERROR",
              message: `Failed to translate for ${modelId}: ${err instanceof Error ? err.message : "Unknown error"}`,
              severity: "warning",
            },
          ],
          isEnhanced: false,
        });
      }
    }

    return {
      sourcePrompt: prompt,
      outputs,
      translatedAt: Date.now(),
    };
  }
}

export const translationEngine = new TranslationEngine();
