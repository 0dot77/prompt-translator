"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import {
  IMAGE_PLATFORMS,
  PLATFORM_CONFIGS,
  type PlatformId,
} from "@/lib/types/platform-config";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

export function PlatformSelector() {
  const { prompt, updatePrompt } = useTranslation();

  // For MVP, only show image platforms
  const platforms = IMAGE_PLATFORMS;

  const togglePlatform = (id: PlatformId) => {
    const current = prompt.targetPlatforms;
    const updated = current.includes(id)
      ? current.filter((p) => p !== id)
      : [...current, id];
    updatePrompt({ targetPlatforms: updated });
  };

  const selectAll = () => {
    updatePrompt({ targetPlatforms: [...platforms] });
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">Target Platforms</Label>
        <button
          onClick={selectAll}
          className="text-xs text-primary hover:underline"
        >
          Select All
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {platforms.map((id) => {
          const config = PLATFORM_CONFIGS[id];
          const isSelected = prompt.targetPlatforms.includes(id);
          return (
            <button
              key={id}
              onClick={() => togglePlatform(id)}
              className={cn(
                "flex items-center gap-2 px-3 py-2.5 rounded-lg border text-left transition-colors",
                isSelected
                  ? "bg-primary/10 border-primary text-primary"
                  : "bg-muted/30 border-border hover:bg-muted/50"
              )}
            >
              <span className="text-sm font-medium">{config.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
