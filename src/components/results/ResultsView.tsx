"use client";

import { useTranslation } from "@/contexts/TranslationContext";
import { ResultCard } from "./ResultCard";

export function ResultsView() {
  const { result } = useTranslation();

  if (!result) {
    return (
      <div className="flex items-center justify-center h-full min-h-[300px] text-muted-foreground text-sm">
        <p>Write a prompt, select models, and click Translate</p>
      </div>
    );
  }

  if (result.outputs.length === 0) {
    return (
      <div className="flex items-center justify-center h-full min-h-[300px] text-muted-foreground text-sm">
        <p>No models selected</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-medium text-muted-foreground">
        Translated Results ({result.outputs.length} models)
      </h2>
      {result.outputs.map((output) => (
        <ResultCard key={output.modelId} output={output} />
      ))}
    </div>
  );
}
