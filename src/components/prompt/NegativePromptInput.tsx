"use client";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useTranslation } from "@/contexts/TranslationContext";

export function NegativePromptInput() {
  const { prompt, updatePrompt } = useTranslation();

  return (
    <div className="space-y-2">
      <Label htmlFor="negative-prompt" className="text-sm font-medium">
        Negative Prompt
      </Label>
      <Textarea
        id="negative-prompt"
        placeholder="What to avoid (blurry, low quality, etc.)..."
        value={prompt.negativePrompt}
        onChange={(e) => updatePrompt({ negativePrompt: e.target.value })}
        className="min-h-[60px] resize-y"
      />
    </div>
  );
}
