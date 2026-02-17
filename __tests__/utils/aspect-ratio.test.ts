import { describe, expect, it } from "vitest";
import {
  arToDecimal,
  arToPixelDimensions,
  arToString,
  findClosestAspectRatio,
} from "@/lib/translation/utils/aspect-ratio";
import type { AspectRatio } from "@/lib/types/unified-prompt";

describe("arToDecimal", () => {
  it("returns correct decimal for 16:9", () => {
    expect(arToDecimal({ width: 16, height: 9, label: "16:9" })).toBeCloseTo(1.778);
  });
  it("returns 1 for 1:1", () => {
    expect(arToDecimal({ width: 1, height: 1, label: "1:1" })).toBe(1);
  });
  it("returns value < 1 for portrait", () => {
    expect(arToDecimal({ width: 9, height: 16, label: "9:16" })).toBeCloseTo(0.5625);
  });
});

describe("findClosestAspectRatio", () => {
  const supported: AspectRatio[] = [
    { width: 1, height: 1, label: "1:1" },
    { width: 16, height: 9, label: "16:9" },
    { width: 9, height: 16, label: "9:16" },
  ];

  it("returns exact match without warning", () => {
    const { result, warning } = findClosestAspectRatio(
      { width: 16, height: 9, label: "16:9" },
      supported
    );
    expect(result.label).toBe("16:9");
    expect(warning).toBeUndefined();
  });

  it("snaps 4:3 to 1:1 (closest) with warning", () => {
    const { result, warning } = findClosestAspectRatio(
      { width: 4, height: 3, label: "4:3" },
      supported
    );
    expect(result.label).toBe("1:1");
    expect(warning).toBeDefined();
    expect(warning!.code).toBe("AR_SNAPPED");
  });

  it("snaps 21:9 to 16:9 (closest wide)", () => {
    const { result } = findClosestAspectRatio(
      { width: 21, height: 9, label: "21:9" },
      supported
    );
    expect(result.label).toBe("16:9");
  });

  it("returns target when supported list is empty", () => {
    const target = { width: 4, height: 3, label: "4:3" };
    const { result } = findClosestAspectRatio(target, []);
    expect(result).toEqual(target);
  });
});

describe("arToPixelDimensions", () => {
  it("returns 1024x1024 for 1:1 at base 1024", () => {
    const { width, height } = arToPixelDimensions(
      { width: 1, height: 1, label: "1:1" },
      1024,
      64
    );
    expect(width).toBe(1024);
    expect(height).toBe(1024);
  });

  it("returns landscape dimensions for 16:9", () => {
    const { width, height } = arToPixelDimensions(
      { width: 16, height: 9, label: "16:9" },
      1024,
      64
    );
    expect(width).toBe(1024);
    expect(height).toBe(576);
    expect(width).toBeGreaterThan(height);
    expect(width % 64).toBe(0);
    expect(height % 64).toBe(0);
  });

  it("returns portrait dimensions for 9:16", () => {
    const { width, height } = arToPixelDimensions(
      { width: 9, height: 16, label: "9:16" },
      1024,
      16
    );
    expect(height).toBe(1024);
    expect(width).toBeLessThan(height);
    expect(width % 16).toBe(0);
  });
});

describe("arToString", () => {
  it("formats correctly", () => {
    expect(arToString({ width: 16, height: 9, label: "16:9" })).toBe("16:9");
  });
});
