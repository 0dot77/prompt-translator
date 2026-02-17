import type { PlatformConstraints } from "@/lib/types/platform-config";
import type { PlatformOutput, TranslationWarning } from "@/lib/types/translation-result";

export function validateOutput(
  output: PlatformOutput,
  constraints: PlatformConstraints
): TranslationWarning[] {
  const warnings: TranslationWarning[] = [];

  if (constraints.maxPromptLength && output.raw.length > constraints.maxPromptLength) {
    warnings.push({
      code: "PROMPT_TOO_LONG",
      message: `Output exceeds ${constraints.maxPromptLength} character limit (${output.raw.length} chars)`,
      severity: "warning",
    });
  }

  return warnings;
}

export function truncateText(
  text: string,
  maxLength: number
): { text: string; warning?: TranslationWarning } {
  if (text.length <= maxLength) return { text };
  return {
    text: text.slice(0, maxLength),
    warning: {
      code: "PROMPT_TRUNCATED",
      message: `Prompt truncated to ${maxLength} characters`,
      severity: "warning",
    },
  };
}
