import type { SourceLanguage } from "@/lib/types/cjk-types";

const HANGUL_RE = /[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F]/;
const CJK_UNIFIED_RE = /[\u4E00-\u9FFF\u3400-\u4DBF]/;
const HIRAGANA_RE = /[\u3040-\u309F]/;
const KATAKANA_RE = /[\u30A0-\u30FF]/;

export function detectLanguage(text: string): SourceLanguage {
  const cleaned = text.replace(/[\s\p{P}\p{S}\d]/gu, "");
  if (cleaned.length === 0) return "en";

  let koCount = 0;
  let zhCount = 0;
  let jaCount = 0;

  for (const char of cleaned) {
    if (HANGUL_RE.test(char)) koCount++;
    else if (HIRAGANA_RE.test(char) || KATAKANA_RE.test(char)) jaCount++;
    else if (CJK_UNIFIED_RE.test(char)) zhCount++;
  }

  // Han characters shared between Chinese and Japanese.
  // If hiragana/katakana present, reclassify Han chars as Japanese kanji.
  if (jaCount > 0) {
    jaCount += zhCount;
    zhCount = 0;
  }

  const total = koCount + zhCount + jaCount;
  if (total === 0) return "en";

  const cjkRatio = total / cleaned.length;
  if (cjkRatio < 0.15) return "en";

  if (koCount >= zhCount && koCount >= jaCount) return "ko";
  if (jaCount >= zhCount) return "ja";
  return "zh";
}
