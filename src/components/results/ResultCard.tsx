"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MODEL_CONFIGS, type ModelId } from "@/lib/types/platform-config";
import type { ModelOutput } from "@/lib/types/translation-result";
import { useCallback, useState } from "react";

export function ResultCard({ output }: { output: ModelOutput }) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const config = MODEL_CONFIGS[output.modelId as ModelId];

  const copy = useCallback(async (text: string, field: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  }, []);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">
              {config?.shortName ?? output.modelId}
            </CardTitle>
            {output.isEnhanced && (
              <Badge variant="secondary" className="text-xs">
                AI Enhanced
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span>CFG {output.recommendedCfg}</span>
            <span>/</span>
            <span>{output.recommendedSteps} steps</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {/* Positive Prompt */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              Positive
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copy(output.positivePrompt, "positive")}
              className="h-6 px-2 text-xs"
            >
              {copiedField === "positive" ? "Copied!" : "Copy"}
            </Button>
          </div>
          <pre className="whitespace-pre-wrap break-words text-sm bg-muted/50 rounded-md p-3 font-mono leading-relaxed">
            {output.positivePrompt || "(empty)"}
          </pre>
        </div>

        {/* Negative Prompt */}
        {config?.constraints.supportsNegativePrompt && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">
                Negative
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copy(output.negativePrompt, "negative")}
                className="h-6 px-2 text-xs"
              >
                {copiedField === "negative" ? "Copied!" : "Copy"}
              </Button>
            </div>
            <pre className="whitespace-pre-wrap break-words text-sm bg-red-50 dark:bg-red-950/20 rounded-md p-3 font-mono leading-relaxed text-red-900 dark:text-red-200">
              {output.negativePrompt || "(empty)"}
            </pre>
          </div>
        )}

        {/* Warnings */}
        {output.warnings.length > 0 && (
          <div className="space-y-1 pt-1">
            {output.warnings.map((w, i) => (
              <p
                key={i}
                className={`text-xs ${
                  w.severity === "warning"
                    ? "text-amber-600 dark:text-amber-400"
                    : "text-muted-foreground"
                }`}
              >
                {w.severity === "warning" ? "Warning: " : "Note: "}
                {w.message}
              </p>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
