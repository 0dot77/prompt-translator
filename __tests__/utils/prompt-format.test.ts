import { describe, expect, it } from "vitest";
import {
  detectPromptStyle,
  tagsToNatural,
  naturalToTags,
  isQualityTag,
  isScoreTag,
  isAestheticTag,
  escapeParensForNoobai,
} from "@/lib/translation/utils/prompt-format";

describe("detectPromptStyle", () => {
  it("detects tag-based prompts", () => {
    expect(detectPromptStyle("1girl, long hair, blue eyes, school uniform")).toBe("tags");
  });

  it("detects natural language prompts", () => {
    expect(detectPromptStyle("A beautiful sunset over the ocean with dramatic clouds")).toBe("natural");
  });

  it("returns natural for empty input", () => {
    expect(detectPromptStyle("")).toBe("natural");
  });

  it("returns natural for single phrase", () => {
    expect(detectPromptStyle("a serene mountain landscape")).toBe("natural");
  });
});

describe("tagsToNatural", () => {
  it("converts basic tags to natural language", () => {
    const result = tagsToNatural("1girl, long hair, blue eyes, outdoors");
    expect(result).toBeTruthy();
    expect(result).not.toContain("masterpiece");
  });

  it("strips quality tags", () => {
    const result = tagsToNatural("masterpiece, best quality, 1girl, sunset");
    expect(result).not.toContain("masterpiece");
    expect(result).not.toContain("best quality");
  });

  it("strips score tags", () => {
    const result = tagsToNatural("score_9, score_8_up, 1girl");
    expect(result).not.toContain("score_9");
    expect(result).not.toContain("score_8_up");
  });

  it("returns empty for empty input", () => {
    expect(tagsToNatural("")).toBe("");
  });
});

describe("naturalToTags", () => {
  it("converts sentences to tag-like format", () => {
    const result = naturalToTags("A beautiful girl with long flowing hair");
    expect(result).toContain(",");
    // Should be lowercase
    expect(result).not.toContain("A ");
  });
});

describe("isQualityTag", () => {
  it("recognizes quality tags", () => {
    expect(isQualityTag("masterpiece")).toBe(true);
    expect(isQualityTag("best quality")).toBe(true);
    expect(isQualityTag("highly detailed")).toBe(true);
    expect(isQualityTag("4k")).toBe(true);
  });
  it("rejects non-quality tags", () => {
    expect(isQualityTag("1girl")).toBe(false);
    expect(isQualityTag("sunset")).toBe(false);
  });
});

describe("isScoreTag", () => {
  it("recognizes score tags", () => {
    expect(isScoreTag("score_9")).toBe(true);
    expect(isScoreTag("score_8_up")).toBe(true);
    expect(isScoreTag("score_1")).toBe(true);
  });
  it("rejects non-score tags", () => {
    expect(isScoreTag("1girl")).toBe(false);
    expect(isScoreTag("score")).toBe(false);
  });
});

describe("isAestheticTag", () => {
  it("recognizes aesthetic tags", () => {
    expect(isAestheticTag("very awa")).toBe(true);
    expect(isAestheticTag("worst aesthetic")).toBe(true);
  });
  it("rejects non-aesthetic tags", () => {
    expect(isAestheticTag("beautiful")).toBe(false);
  });
});

describe("escapeParensForNoobai", () => {
  it("escapes parentheses", () => {
    expect(escapeParensForNoobai("lucy (cyberpunk)")).toBe("lucy \\(cyberpunk\\)");
  });
  it("handles no parentheses", () => {
    expect(escapeParensForNoobai("1girl")).toBe("1girl");
  });
  it("handles multiple parentheses", () => {
    expect(escapeParensForNoobai("a (b) c (d)")).toBe("a \\(b\\) c \\(d\\)");
  });
});
