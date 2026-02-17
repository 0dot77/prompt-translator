"use client";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useTranslation } from "@/contexts/TranslationContext";

export function PromptEditor() {
  const { prompt, updatePrompt } = useTranslation();

  return (
    <div className="space-y-2">
      <Label htmlFor="prompt-text" className="text-sm font-medium">
        Prompt
      </Label>
      <Textarea
        id="prompt-text"
        placeholder="Describe what you want to generate..."
        value={prompt.text}
        onChange={(e) => updatePrompt({ text: e.target.value })}
        className="min-h-[120px] resize-y"
      />
      <p className="text-xs text-muted-foreground text-right">
        {prompt.text.length} characters
      </p>
    </div>
  );
}
