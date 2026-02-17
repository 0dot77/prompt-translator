export type CjkLanguage = "ko" | "zh" | "ja";
export type SourceLanguage = CjkLanguage | "en";

export interface CjkLanguageInfo {
  language: CjkLanguage;
  label: string;
}

export const CJK_MODELS: Record<CjkLanguage, CjkLanguageInfo> = {
  ko: { language: "ko", label: "Korean" },
  zh: { language: "zh", label: "Chinese" },
  ja: { language: "ja", label: "Japanese" },
};

export type CjkModelStatus =
  | "idle"
  | "ready"
  | "translating"
  | "error";

export interface CjkTranslationState {
  enabled: boolean;
  detectedLanguage: SourceLanguage;
  selectedLanguage: CjkLanguage | null;
  modelStatus: CjkModelStatus;
  originalText: string;
  translatedText: string | null;
  error: string | null;
}
