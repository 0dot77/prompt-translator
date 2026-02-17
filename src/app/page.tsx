"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { NegativePromptInput } from "@/components/prompt/NegativePromptInput";
import { ParameterPanel } from "@/components/prompt/ParameterPanel";
import { PromptEditor } from "@/components/prompt/PromptEditor";
import { PlatformSelector } from "@/components/platform/PlatformSelector";
import { ResultsView } from "@/components/results/ResultsView";
import {
  TranslationProvider,
  useTranslation,
} from "@/contexts/TranslationContext";

function TranslateButton() {
  const { prompt, translate, isTranslating } = useTranslation();
  const canTranslate =
    prompt.text.trim().length > 0 && prompt.targetPlatforms.length > 0;

  return (
    <Button
      onClick={translate}
      disabled={!canTranslate || isTranslating}
      className="w-full"
      size="lg"
    >
      {isTranslating ? "Translating..." : "Translate"}
    </Button>
  );
}

function MainContent() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-xl font-semibold">Prompt Translator</h1>
          <p className="text-sm text-muted-foreground">
            One prompt, every platform
          </p>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Input Panel */}
          <div className="space-y-5">
            <PromptEditor />
            <NegativePromptInput />
            <Separator />
            <ParameterPanel />
            <Separator />
            <PlatformSelector />
            <TranslateButton />
          </div>

          {/* Right: Output Panel */}
          <div>
            <ResultsView />
          </div>
        </div>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <TranslationProvider>
      <MainContent />
    </TranslationProvider>
  );
}
