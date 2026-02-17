import { describe, expect, it } from "vitest";
import { detectLanguage } from "@/lib/cjk/detect-language";

describe("detectLanguage", () => {
  it("detects English text", () => {
    expect(detectLanguage("a beautiful sunset over the ocean")).toBe("en");
  });

  it("detects Korean text", () => {
    expect(detectLanguage("아름다운 석양이 바다 위에")).toBe("ko");
  });

  it("detects Chinese text", () => {
    expect(detectLanguage("美丽的海上日落")).toBe("zh");
  });

  it("detects Japanese text (hiragana + kanji)", () => {
    expect(detectLanguage("美しい海の上の夕日")).toBe("ja");
  });

  it("detects Japanese text (katakana)", () => {
    expect(detectLanguage("アニメスタイルの女の子")).toBe("ja");
  });

  it("returns en for empty string", () => {
    expect(detectLanguage("")).toBe("en");
  });

  it("returns en for punctuation-only", () => {
    expect(detectLanguage("!!! ???")).toBe("en");
  });

  it("handles mixed CJK and English (majority CJK)", () => {
    expect(detectLanguage("1girl, 긴 머리, 파란 눈, school uniform")).toBe(
      "ko"
    );
  });

  it("returns en when CJK characters are minority", () => {
    expect(detectLanguage("a beautiful landscape with a small 猫")).toBe("en");
  });

  it("distinguishes Chinese from Japanese based on kana presence", () => {
    // Pure Han characters -> Chinese
    expect(detectLanguage("山水画")).toBe("zh");
    // Han + hiragana -> Japanese
    expect(detectLanguage("山の水")).toBe("ja");
  });
});
