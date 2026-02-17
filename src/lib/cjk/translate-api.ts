import type { CjkLanguage } from "@/lib/types/cjk-types";
import { PROMPT_DICTIONARY } from "./prompt-dictionary";

const CJK_RE =
  /[\uAC00-\uD7AF\u1100-\u11FF\u3130-\u318F\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF\u3400-\u4DBF]/;

const LANG_CODES: Record<CjkLanguage, string> = {
  ko: "ko",
  zh: "zh-CN",
  ja: "ja",
};

interface MyMemoryResponse {
  responseData: {
    translatedText: string;
  };
  responseStatus: number;
}

/**
 * Translate text using MyMemory API (free, no API key, CORS-enabled).
 * Limit: 5000 words/day without API key.
 */
async function callTranslationApi(
  text: string,
  from: CjkLanguage
): Promise<string> {
  const langPair = `${LANG_CODES[from]}|en`;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Translation API error: ${response.status}`);
  }

  const data: MyMemoryResponse = await response.json();
  if (data.responseStatus !== 200) {
    throw new Error(`Translation failed: status ${data.responseStatus}`);
  }

  return data.responseData.translatedText;
}

/**
 * Post-process API translation for prompt use.
 */
function postProcess(text: string): string {
  return text
    .replace(/\.\s*$/, "")
    .trim()
    .toLowerCase();
}

/**
 * Translate a mixed-language prompt:
 * 1. Split by commas
 * 2. Dictionary lookup for exact CJK matches
 * 3. Batch remaining CJK segments into one API call
 * 4. Reassemble with English parts preserved
 */
export async function translatePrompt(
  text: string,
  language: CjkLanguage
): Promise<string> {
  const lines = text.split(/\n+/).filter((l) => l.trim().length > 0);
  const translatedLines: string[] = [];

  for (const line of lines) {
    const parts = line.split(",").map((s) => s.trim());
    const resultParts: string[] = [];
    const apiSegments: { index: number; text: string }[] = [];

    // First pass: dictionary lookup and identify segments needing API
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      if (!part) continue;

      if (!CJK_RE.test(part)) {
        // English - keep as-is
        resultParts.push(part);
      } else {
        // CJK - check dictionary first
        const dictMatch = PROMPT_DICTIONARY[part.trim()];
        if (dictMatch) {
          resultParts.push(dictMatch);
        } else {
          // Mark for API translation
          resultParts.push(`__API_${apiSegments.length}__`);
          apiSegments.push({ index: apiSegments.length, text: part });
        }
      }
    }

    // Second pass: batch API call for remaining CJK segments
    if (apiSegments.length > 0) {
      try {
        // Join segments with " | " separator for batch translation
        const batchText = apiSegments.map((s) => s.text).join(" | ");
        const translated = await callTranslationApi(batchText, language);
        const translatedParts = translated.split(" | ").map((s) => s.trim());

        // Replace placeholders with translations
        for (let i = 0; i < apiSegments.length; i++) {
          const placeholder = `__API_${i}__`;
          const translation =
            translatedParts[i] !== undefined
              ? postProcess(translatedParts[i])
              : apiSegments[i].text; // fallback to original
          const idx = resultParts.indexOf(placeholder);
          if (idx !== -1) {
            resultParts[idx] = translation;
          }
        }
      } catch {
        // API failed - replace placeholders with originals
        for (let i = 0; i < apiSegments.length; i++) {
          const placeholder = `__API_${i}__`;
          const idx = resultParts.indexOf(placeholder);
          if (idx !== -1) {
            resultParts[idx] = apiSegments[i].text;
          }
        }
      }
    }

    translatedLines.push(resultParts.join(", "));
  }

  return translatedLines.join("\n");
}
