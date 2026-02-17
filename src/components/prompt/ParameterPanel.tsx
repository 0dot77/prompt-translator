"use client";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useTranslation } from "@/contexts/TranslationContext";
import { PRESET_ASPECT_RATIOS } from "@/lib/types/unified-prompt";
import { cn } from "@/lib/utils";

export function ParameterPanel() {
  const { prompt, updatePrompt } = useTranslation();

  return (
    <div className="space-y-5">
      {/* Aspect Ratio */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Aspect Ratio</Label>
        <div className="flex flex-wrap gap-2">
          {PRESET_ASPECT_RATIOS.map((ar) => (
            <button
              key={ar.label}
              onClick={() => updatePrompt({ aspectRatio: ar })}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-medium border transition-colors",
                prompt.aspectRatio.label === ar.label
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-muted/50 hover:bg-muted border-border"
              )}
            >
              {ar.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quality */}
      <div className="space-y-2">
        <div className="flex justify-between">
          <Label className="text-sm font-medium">Quality</Label>
          <span className="text-xs text-muted-foreground">{prompt.quality}/10</span>
        </div>
        <Slider
          value={[prompt.quality]}
          onValueChange={([v]) => updatePrompt({ quality: v })}
          min={1}
          max={10}
          step={1}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Draft</span>
          <span>Maximum</span>
        </div>
      </div>

      {/* Style Strength */}
      <div className="space-y-2">
        <div className="flex justify-between">
          <Label className="text-sm font-medium">Style Strength</Label>
          <span className="text-xs text-muted-foreground">{prompt.styleStrength}/10</span>
        </div>
        <Slider
          value={[prompt.styleStrength]}
          onValueChange={([v]) => updatePrompt({ styleStrength: v })}
          min={1}
          max={10}
          step={1}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Photorealistic</span>
          <span>Highly Stylized</span>
        </div>
      </div>

      {/* Seed */}
      <div className="space-y-2">
        <Label htmlFor="seed-input" className="text-sm font-medium">
          Seed (optional)
        </Label>
        <input
          id="seed-input"
          type="number"
          placeholder="Random"
          value={prompt.seed ?? ""}
          onChange={(e) =>
            updatePrompt({
              seed: e.target.value ? parseInt(e.target.value, 10) : undefined,
            })
          }
          className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm"
        />
      </div>
    </div>
  );
}
