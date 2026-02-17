"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { NegativePromptInput } from "@/components/prompt/NegativePromptInput";
import { ParameterPanel } from "@/components/prompt/ParameterPanel";
import { PromptEditor } from "@/components/prompt/PromptEditor";
import { CjkTranslationBar } from "@/components/prompt/CjkTranslationBar";
import { PlatformSelector } from "@/components/platform/PlatformSelector";
import { ResultsView } from "@/components/results/ResultsView";
import {
  TranslationProvider,
  useTranslation,
} from "@/contexts/TranslationContext";
import { CjkTranslationProvider } from "@/contexts/CjkTranslationContext";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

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

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
    </Button>
  );
}

function MainContent() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold">Prompt Translator</h1>
            <p className="text-sm text-muted-foreground">
              One prompt, every platform
            </p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Input Panel */}
          <div className="space-y-5">
            <PromptEditor />
            <CjkTranslationBar />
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
    <CjkTranslationProvider>
      <TranslationProvider>
        <MainContent />
      </TranslationProvider>
    </CjkTranslationProvider>
  );
}
