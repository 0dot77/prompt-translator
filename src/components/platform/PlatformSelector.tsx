"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import {
  ALL_MODELS,
  MODEL_CONFIGS,
  type ModelId,
} from "@/lib/types/platform-config";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

const STYLE_INDICATOR: Record<string, string> = {
  tags: "Tags",
  natural: "Natural",
  hybrid: "Hybrid",
};

export function PlatformSelector() {
  const { prompt, updatePrompt } = useTranslation();

  const toggleModel = (id: ModelId) => {
    const current = prompt.targetPlatforms;
    const updated = current.includes(id)
      ? current.filter((p) => p !== id)
      : [...current, id];
    updatePrompt({ targetPlatforms: updated });
  };

  const selectAll = () => {
    updatePrompt({ targetPlatforms: [...ALL_MODELS] });
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">Target Models</Label>
        <button
          onClick={selectAll}
          className="text-xs text-primary hover:underline"
        >
          Select All
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {ALL_MODELS.map((id) => {
          const config = MODEL_CONFIGS[id];
          const isSelected = prompt.targetPlatforms.includes(id);
          const styleLabel = STYLE_INDICATOR[config.constraints.promptStyle];
          return (
            <button
              key={id}
              onClick={() => toggleModel(id)}
              className={cn(
                "flex flex-col items-start gap-0.5 px-3 py-2.5 rounded-lg border text-left transition-colors",
                isSelected
                  ? "bg-primary/10 border-primary text-primary"
                  : "bg-muted/30 border-border hover:bg-muted/50"
              )}
            >
              <span className="text-sm font-medium">{config.shortName}</span>
              <span className="text-xs text-muted-foreground">
                {styleLabel}
                {config.constraints.needsScoreTags && " + Score"}
                {config.constraints.supportsNegativePrompt ? "" : " (no neg)"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
