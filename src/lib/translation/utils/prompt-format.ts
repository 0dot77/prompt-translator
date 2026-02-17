/**
 * Utilities for converting between tag-based and natural language prompt styles.
 */

/**
 * Detect if a prompt is primarily tag-based (comma-separated short phrases)
 * or natural language (flowing sentences).
 */
export function detectPromptStyle(text: string): "tags" | "natural" | "mixed" {
  const trimmed = text.trim();
  if (!trimmed) return "natural";

  const segments = trimmed.split(",").map((s) => s.trim()).filter(Boolean);
  if (segments.length <= 1) return "natural";

  // If average segment length is short and there are many commas, it's tag-based
  const avgLength = segments.reduce((sum, s) => sum + s.length, 0) / segments.length;
  const commaRatio = segments.length / trimmed.length;

  if (avgLength < 25 && commaRatio > 0.02) return "tags";
  if (avgLength > 50) return "natural";
  return "mixed";
}

/**
 * Convert tag-based prompt to natural language description.
 * E.g., "1girl, long hair, blue eyes, school uniform, outdoors"
 * → "A girl with long hair and blue eyes wearing a school uniform, outdoors"
 */
export function tagsToNatural(tagPrompt: string): string {
  const tags = tagPrompt
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    // Remove common quality/meta tags that don't belong in natural language
    .filter(
      (t) =>
        !isQualityTag(t) &&
        !isScoreTag(t) &&
        !isAestheticTag(t) &&
        !isSourceTag(t) &&
        !isRatingTag(t)
    );

  if (tags.length === 0) return "";
  if (tags.length === 1) return capitalizeFirst(tags[0]);

  // Group tags by category for more natural flow
  const subjects: string[] = [];
  const attributes: string[] = [];
  const settings: string[] = [];
  const styles: string[] = [];

  for (const tag of tags) {
    const lower = tag.toLowerCase();
    if (isSubjectTag(lower)) {
      subjects.push(tag);
    } else if (isSettingTag(lower)) {
      settings.push(tag);
    } else if (isStyleTag(lower)) {
      styles.push(tag);
    } else {
      attributes.push(tag);
    }
  }

  const parts: string[] = [];

  // Build sentence: style + subject + attributes + setting
  if (styles.length > 0) {
    parts.push(styles.join(", "));
  }
  if (subjects.length > 0) {
    const subjectStr = subjects.join(" and ");
    if (attributes.length > 0) {
      parts.push(`${subjectStr} with ${attributes.join(", ")}`);
    } else {
      parts.push(subjectStr);
    }
  } else if (attributes.length > 0) {
    parts.push(attributes.join(", "));
  }
  if (settings.length > 0) {
    parts.push(settings.join(", "));
  }

  const sentence = parts.join(", ");
  return capitalizeFirst(sentence);
}

/**
 * Convert natural language prompt to tag-based format.
 * Splits sentences into comma-separated descriptive tags.
 */
export function naturalToTags(naturalPrompt: string): string {
  // Split on sentence structure and conjunctions
  let text = naturalPrompt.trim();

  // Remove articles and filler words for conciseness
  text = text
    .replace(/\b(a|an|the|is|are|was|were|with|and|of|in|on|at|that|this|there)\b/gi, ",")
    .replace(/\./g, ",")
    .replace(/\s+/g, " ");

  const tags = text
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter((t) => t.length > 1);

  return tags.join(", ");
}

/**
 * Strip Danbooru-style weighting syntax: (tag:1.2) → tag
 */
export function stripWeights(text: string): string {
  return text.replace(/\(([^):]+):[\d.]+\)/g, "$1");
}

/**
 * Escape parentheses in character/series names for NoobAI format.
 * E.g., "lucy (cyberpunk)" → "lucy \\(cyberpunk\\)"
 */
export function escapeParensForNoobai(tag: string): string {
  return tag.replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

// ---- Tag classification helpers ----

const QUALITY_TAGS = new Set([
  "masterpiece", "best quality", "high quality", "good quality",
  "normal quality", "low quality", "bad quality", "worst quality",
  "highly detailed", "ultra detailed", "absurdres", "highres",
  "4k", "8k", "uhd", "hdr",
]);

const SCORE_TAGS_RE = /^score_\d+(_up)?$/;
const AESTHETIC_TAGS = new Set(["very awa", "worst aesthetic", "best aesthetic"]);
const SOURCE_TAGS_RE = /^source_(pony|furry|cartoon|anime)$/;
const RATING_TAGS_RE = /^rating_(safe|questionable|explicit)$/;

const SUBJECT_KEYWORDS = [
  "girl", "boy", "woman", "man", "person", "character",
  "cat", "dog", "dragon", "robot", "mecha", "monster",
  "flower", "tree", "building", "car", "ship",
];

const SETTING_KEYWORDS = [
  "outdoors", "indoors", "night", "day", "sunset", "sunrise",
  "rain", "snow", "forest", "city", "beach", "mountain",
  "sky", "ocean", "garden", "street", "room", "castle",
];

const STYLE_KEYWORDS = [
  "anime", "realistic", "photorealistic", "oil painting",
  "watercolor", "digital art", "3d render", "pixel art",
  "sketch", "illustration", "comic", "cinematic",
  "dramatic lighting", "soft lighting", "studio lighting",
];

export function isQualityTag(tag: string): boolean {
  return QUALITY_TAGS.has(tag.toLowerCase());
}

export function isScoreTag(tag: string): boolean {
  return SCORE_TAGS_RE.test(tag.toLowerCase().trim());
}

export function isAestheticTag(tag: string): boolean {
  return AESTHETIC_TAGS.has(tag.toLowerCase());
}

export function isSourceTag(tag: string): boolean {
  return SOURCE_TAGS_RE.test(tag.toLowerCase().trim());
}

export function isRatingTag(tag: string): boolean {
  return RATING_TAGS_RE.test(tag.toLowerCase().trim());
}

function isSubjectTag(tag: string): boolean {
  return SUBJECT_KEYWORDS.some((kw) => tag.includes(kw));
}

function isSettingTag(tag: string): boolean {
  return SETTING_KEYWORDS.some((kw) => tag.includes(kw));
}

function isStyleTag(tag: string): boolean {
  return STYLE_KEYWORDS.some((kw) => tag.includes(kw));
}

function capitalizeFirst(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}
