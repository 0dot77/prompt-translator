import { PLATFORM_CONFIGS } from "@/lib/types/platform-config";
import type { PlatformOutput, TranslationWarning } from "@/lib/types/translation-result";
import type { UnifiedPrompt } from "@/lib/types/unified-prompt";
import { BasePlatformTranslator } from "./base-translator";

const SIZE_MAP: Record<string, string> = {
  "1:1": "1024x1024",
  "16:9": "1792x1024",
  "9:16": "1024x1792",
};

export class Dalle3Translator extends BasePlatformTranslator {
  readonly platformId = "dalle3" as const;
  readonly config = PLATFORM_CONFIGS.dalle3;

  translate(prompt: UnifiedPrompt): PlatformOutput {
    const warnings: TranslationWarning[] = [];

    // Truncate prompt
    const { text, warning: truncWarn } = this.truncatePrompt(prompt.text.trim());
    if (truncWarn) warnings.push(truncWarn);

    // Aspect ratio -> size
    const { result: snappedAr, warning: arWarn } = this.snapAspectRatio(prompt.aspectRatio);
    if (arWarn) warnings.push(arWarn);
    const size = SIZE_MAP[snappedAr.label] ?? "1024x1024";

    // Quality
    const quality = prompt.quality >= 6 ? "hd" : "standard";

    // Style
    const style = prompt.styleStrength >= 6 ? "vivid" : "natural";

    // Warn for unsupported features
    const negWarn = this.warnIfUnsupported(
      "negative prompts",
      "NEG_PROMPT_DROPPED",
      !!prompt.negativePrompt.trim(),
      false
    );
    if (negWarn) warnings.push(negWarn);

    const seedWarn = this.warnIfUnsupported(
      "seed",
      "SEED_DROPPED",
      prompt.seed !== undefined,
      false
    );
    if (seedWarn) warnings.push(seedWarn);

    const structured = {
      model: "dall-e-3",
      prompt: text,
      size,
      quality,
      style,
      n: 1,
    };

    const raw = JSON.stringify(structured, null, 2);

    return {
      platformId: this.platformId,
      raw,
      structured,
      warnings,
      isEnhanced: false,
    };
  }
}
