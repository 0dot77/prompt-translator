"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PLATFORM_CONFIGS, type PlatformId } from "@/lib/types/platform-config";
import type { PlatformOutput } from "@/lib/types/translation-result";
import { useCallback, useState } from "react";

export function ResultCard({ output }: { output: PlatformOutput }) {
  const [copied, setCopied] = useState(false);
  const config = PLATFORM_CONFIGS[output.platformId as PlatformId];

  const copyToClipboard = useCallback(async () => {
    await navigator.clipboard.writeText(output.raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [output.raw]);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{config?.name ?? output.platformId}</CardTitle>
          <div className="flex items-center gap-2">
            {output.isEnhanced && (
              <Badge variant="secondary" className="text-xs">
                AI Enhanced
              </Badge>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={copyToClipboard}
              className="text-xs"
            >
              {copied ? "Copied!" : "Copy"}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <pre className="whitespace-pre-wrap break-words text-sm bg-muted/50 rounded-md p-3 font-mono">
          {output.raw}
        </pre>
        {output.warnings.length > 0 && (
          <div className="space-y-1">
            {output.warnings.map((w, i) => (
              <p
                key={i}
                className={`text-xs ${
                  w.severity === "warning"
                    ? "text-amber-600 dark:text-amber-400"
                    : "text-muted-foreground"
                }`}
              >
                {w.severity === "warning" ? "⚠ " : "ℹ "}
                {w.message}
              </p>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
