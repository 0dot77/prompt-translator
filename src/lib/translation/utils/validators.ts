import type { ModelConstraints } from "@/lib/types/platform-config";
import type { ModelOutput, TranslationWarning } from "@/lib/types/translation-result";

export function validateOutput(
  output: ModelOutput,
  constraints: ModelConstraints
): TranslationWarning[] {
  const warnings: TranslationWarning[] = [];

  // Check if token limit might be exceeded (rough estimate: 1 token ≈ 4 chars for CLIP)
  const estimatedTokens = Math.ceil(output.positivePrompt.length / 4);
  if (estimatedTokens > constraints.clipTokenLimit) {
    warnings.push({
      code: "TOKEN_LIMIT",
      message: `Prompt may exceed ${constraints.clipTokenLimit} token limit (~${estimatedTokens} estimated)`,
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
