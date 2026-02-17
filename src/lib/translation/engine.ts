import type { PlatformId } from "@/lib/types/platform-config";
import type {
  PlatformOutput,
  TranslationResult,
} from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import { getTranslator } from "./platforms";

export class TranslationEngine {
  translate(prompt: UnifiedPrompt): TranslationResult {
    const outputs: PlatformOutput[] = [];

    for (const platformId of prompt.targetPlatforms) {
      try {
        const translator = getTranslator(platformId as PlatformId);
        const output = translator.translate(prompt);
        outputs.push(output);
      } catch (err) {
        outputs.push({
          platformId: platformId as PlatformId,
          raw: `Error: ${err instanceof Error ? err.message : "Translation failed"}`,
          structured: {},
          warnings: [
            {
              code: "TRANSLATION_ERROR",
              message: `Failed to translate for ${platformId}`,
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
