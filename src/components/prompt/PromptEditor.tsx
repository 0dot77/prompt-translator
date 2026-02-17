"use client";

import { useCallback, useRef } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useTranslation } from "@/contexts/TranslationContext";
import { useCjkTranslation } from "@/contexts/CjkTranslationContext";
import { detectLanguage } from "@/lib/cjk/detect-language";

export function PromptEditor() {
  const { prompt, updatePrompt } = useTranslation();
  const { state: cjkState, translateCjk } = useCjkTranslation();
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleChange = useCallback(
    (text: string) => {
      updatePrompt({ text });

      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        if (cjkState.enabled) {
          const lang = detectLanguage(text);
          if (lang !== "en") {
            translateCjk(text);
          }
        }
      }, 500);
    },
    [updatePrompt, cjkState.enabled, translateCjk]
  );

  return (
    <div className="space-y-2">
      <Label htmlFor="prompt-text" className="text-sm font-medium">
        Prompt
      </Label>
      <Textarea
        id="prompt-text"
        placeholder="Describe what you want to generate... (English, Korean, Chinese, Japanese)"
        value={prompt.text}
        onChange={(e) => handleChange(e.target.value)}
        className="min-h-[120px] resize-y"
      />
      <p className="text-xs text-muted-foreground text-right">
        {prompt.text.length} characters
      </p>
    </div>
  );
}
