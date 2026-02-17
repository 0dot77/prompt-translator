"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { detectLanguage } from "@/lib/cjk/detect-language";
import { translatePrompt } from "@/lib/cjk/translate-api";
import type {
  CjkLanguage,
  CjkTranslationState,
} from "@/lib/types/cjk-types";

interface CjkTranslationContextValue {
  state: CjkTranslationState;
  setEnabled: (enabled: boolean) => void;
  setSelectedLanguage: (lang: CjkLanguage | null) => void;
  translateCjk: (text: string) => void;
  getEffectiveText: (originalText: string) => string;
}

const CjkTranslationContext =
  createContext<CjkTranslationContextValue | null>(null);

const initialState: CjkTranslationState = {
  enabled: true,
  detectedLanguage: "en",
  selectedLanguage: null,
  modelStatus: "idle",
  originalText: "",
  translatedText: null,
  error: null,
};

export function CjkTranslationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [state, setState] = useState<CjkTranslationState>(initialState);
  const stateRef = useRef(state);
  stateRef.current = state;
  const abortRef = useRef<AbortController | null>(null);

  const setEnabled = useCallback((enabled: boolean) => {
    setState((prev) => ({
      ...prev,
      enabled,
      ...(enabled
        ? {}
        : { translatedText: null, modelStatus: "idle" as const }),
    }));
  }, []);

  const setSelectedLanguage = useCallback((lang: CjkLanguage | null) => {
    setState((prev) => ({ ...prev, selectedLanguage: lang }));
  }, []);

  const translateCjk = useCallback((text: string) => {
    const detected = detectLanguage(text);
    setState((prev) => ({
      ...prev,
      detectedLanguage: detected,
      originalText: text,
    }));

    const current = stateRef.current;
    const effectiveLang =
      current.selectedLanguage ?? (detected !== "en" ? detected : null);

    if (!effectiveLang || !current.enabled) {
      setState((prev) => ({ ...prev, translatedText: null }));
      return;
    }

    // Cancel previous in-flight request
    if (abortRef.current) {
      abortRef.current.abort();
    }
    abortRef.current = new AbortController();

    setState((prev) => ({
      ...prev,
      modelStatus: "translating",
      error: null,
    }));

    translatePrompt(text, effectiveLang)
      .then((translated) => {
        setState((prev) => ({
          ...prev,
          translatedText: translated,
          modelStatus: "ready",
        }));
      })
      .catch((err) => {
        if (err instanceof Error && err.name === "AbortError") return;
        setState((prev) => ({
          ...prev,
          error: err instanceof Error ? err.message : String(err),
          modelStatus: "error",
        }));
      });
  }, []);

  const getEffectiveText = useCallback(
    (originalText: string): string => {
      if (!state.enabled) return originalText;
      if (state.translatedText && state.detectedLanguage !== "en") {
        return state.translatedText;
      }
      return originalText;
    },
    [state.enabled, state.translatedText, state.detectedLanguage]
  );

  return (
    <CjkTranslationContext.Provider
      value={{
        state,
        setEnabled,
        setSelectedLanguage,
        translateCjk,
        getEffectiveText,
      }}
    >
      {children}
    </CjkTranslationContext.Provider>
  );
}

export function useCjkTranslation() {
  const ctx = useContext(CjkTranslationContext);
  if (!ctx) {
    throw new Error(
      "useCjkTranslation must be used within CjkTranslationProvider"
    );
  }
  return ctx;
}
