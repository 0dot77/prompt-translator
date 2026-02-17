"use client";

import { useCjkTranslation } from "@/contexts/CjkTranslationContext";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CJK_MODELS, type CjkLanguage } from "@/lib/types/cjk-types";

const LANGUAGE_LABELS: Record<string, string> = {
  ko: "Korean",
  zh: "Chinese",
  ja: "Japanese",
  en: "English",
};

export function CjkTranslationBar() {
  const { state, setEnabled, setSelectedLanguage } = useCjkTranslation();

  const shouldShowDetails =
    state.detectedLanguage !== "en" ||
    state.selectedLanguage !== null ||
    state.modelStatus !== "idle";

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Switch
            id="cjk-toggle"
            checked={state.enabled}
            onCheckedChange={setEnabled}
          />
          <Label
            htmlFor="cjk-toggle"
            className="text-xs text-muted-foreground"
          >
            Auto-translate (KO/ZH/JA → EN)
          </Label>
        </div>

        {state.enabled && (
          <Select
            value={state.selectedLanguage ?? "auto"}
            onValueChange={(v) =>
              setSelectedLanguage(
                v === "auto" ? null : (v as CjkLanguage)
              )
            }
          >
            <SelectTrigger className="w-[140px] h-7 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="auto">
                Auto
                {state.detectedLanguage !== "en"
                  ? ` (${LANGUAGE_LABELS[state.detectedLanguage]})`
                  : ""}
              </SelectItem>
              {Object.values(CJK_MODELS).map((m) => (
                <SelectItem key={m.language} value={m.language}>
                  {m.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {state.enabled && shouldShowDetails && (
        <div className="rounded-md border bg-muted/30 p-3 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            {state.detectedLanguage !== "en" && (
              <Badge variant="outline" className="text-xs">
                {LANGUAGE_LABELS[state.detectedLanguage]} detected
              </Badge>
            )}
            {state.modelStatus === "ready" && (
              <Badge variant="secondary" className="text-xs">
                API
              </Badge>
            )}
            {state.modelStatus === "translating" && (
              <span className="text-xs text-muted-foreground animate-pulse">
                Translating...
              </span>
            )}
          </div>

          {/* No download needed - using translation API */}

          {state.translatedText && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-muted-foreground">
                Translated to English:
              </span>
              <p className="text-sm bg-background rounded p-2 border font-mono">
                {state.translatedText}
              </p>
            </div>
          )}

          {state.error && (
            <p className="text-xs text-red-500">{state.error}</p>
          )}
        </div>
      )}
    </div>
  );
}
