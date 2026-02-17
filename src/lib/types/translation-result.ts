import type { ModelId } from "./platform-config";
import type { UnifiedPrompt } from "./unified-prompt";

export interface TranslationWarning {
  code: string;
  message: string;
  severity: "info" | "warning";
}

export interface ModelOutput {
  modelId: ModelId;
  positivePrompt: string;
  negativePrompt: string;
  recommendedCfg: number;
  recommendedSteps: number;
  warnings: TranslationWarning[];
  isEnhanced: boolean;
}

// Legacy alias
export type PlatformOutput = ModelOutput;

export interface TranslationResult {
  sourcePrompt: UnifiedPrompt;
  outputs: ModelOutput[];
  translatedAt: number;
  llmModelUsed?: string;
}
