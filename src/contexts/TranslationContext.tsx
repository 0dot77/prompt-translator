"use client";

import { translationEngine } from "@/lib/translation/engine";
import type { TranslationResult } from "@/lib/types/translation-result";
import {
  createDefaultPrompt,
  type UnifiedPrompt,
} from "@/lib/types/unified-prompt";
import { useCjkTranslation } from "@/contexts/CjkTranslationContext";
import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface TranslationContextValue {
  prompt: UnifiedPrompt;
  result: TranslationResult | null;
  isTranslating: boolean;
  updatePrompt: (partial: Partial<UnifiedPrompt>) => void;
  translate: () => void;
  resetPrompt: () => void;
}

const TranslationContext = createContext<TranslationContextValue | null>(null);

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [prompt, setPrompt] = useState<UnifiedPrompt>(createDefaultPrompt);
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const { getEffectiveText } = useCjkTranslation();

  const updatePrompt = useCallback((partial: Partial<UnifiedPrompt>) => {
    setPrompt((prev) => ({
      ...prev,
      ...partial,
      updatedAt: Date.now(),
    }));
  }, []);

  const translate = useCallback(() => {
    setIsTranslating(true);
    try {
      const effectivePrompt = {
        ...prompt,
        text: getEffectiveText(prompt.text),
      };
      const translationResult = translationEngine.translate(effectivePrompt);
      setResult(translationResult);
    } finally {
      setIsTranslating(false);
    }
  }, [prompt, getEffectiveText]);

  const resetPrompt = useCallback(() => {
    setPrompt(createDefaultPrompt());
    setResult(null);
  }, []);

  return (
    <TranslationContext.Provider
      value={{ prompt, result, isTranslating, updatePrompt, translate, resetPrompt }}
    >
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const ctx = useContext(TranslationContext);
  if (!ctx) {
    throw new Error("useTranslation must be used within TranslationProvider");
  }
  return ctx;
}
