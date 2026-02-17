import type { PlatformId } from "./platform-config";
import type { UnifiedPrompt } from "./unified-prompt";

export interface TranslationWarning {
  code: string;
  message: string;
  severity: "info" | "warning";
}

export interface PlatformOutput {
  platformId: PlatformId;
  raw: string;
  structured: Record<string, unknown>;
  warnings: TranslationWarning[];
  isEnhanced: boolean;
}

export interface TranslationResult {
  sourcePrompt: UnifiedPrompt;
  outputs: PlatformOutput[];
  translatedAt: number;
  llmModelUsed?: string;
}
