import { describe, expect, it } from "vitest";
import {
  mapNormalized,
  mapToDiscrete,
  snapToNearest,
} from "@/lib/translation/utils/quality-map";

describe("mapNormalized", () => {
  it("maps min input to min output", () => {
    expect(mapNormalized(1, 0, 1000)).toBe(0);
  });
  it("maps max input to max output", () => {
    expect(mapNormalized(10, 0, 1000)).toBe(1000);
  });
  it("maps midpoint correctly", () => {
    expect(mapNormalized(5.5, 0, 100)).toBeCloseTo(50);
  });
  it("clamps below min", () => {
    expect(mapNormalized(0, 0, 100)).toBe(0);
  });
  it("clamps above max", () => {
    expect(mapNormalized(15, 0, 100)).toBe(100);
  });
  it("works with custom input range", () => {
    expect(mapNormalized(5, 10, 20, 0, 10)).toBe(15);
  });
});

describe("mapToDiscrete", () => {
  it("maps low values to first option", () => {
    expect(mapToDiscrete(1, ["standard", "hd"])).toBe("standard");
  });
  it("maps high values to last option", () => {
    expect(mapToDiscrete(10, ["standard", "hd"])).toBe("hd");
  });
  it("maps midpoint to first of two options", () => {
    expect(mapToDiscrete(5, ["standard", "hd"])).toBe("standard");
  });
  it("works with three options", () => {
    expect(mapToDiscrete(1, ["low", "medium", "high"])).toBe("low");
    expect(mapToDiscrete(5, ["low", "medium", "high"])).toBe("medium");
    expect(mapToDiscrete(10, ["low", "medium", "high"])).toBe("high");
  });
});

describe("snapToNearest", () => {
  it("snaps to exact value", () => {
    expect(snapToNearest(5, [3, 5, 10])).toBe(5);
  });
  it("snaps to closest value", () => {
    expect(snapToNearest(7, [3, 5, 10])).toBe(5);
  });
  it("snaps upward when closer", () => {
    expect(snapToNearest(8, [3, 5, 10])).toBe(10);
  });
  it("returns input when allowed is empty", () => {
    expect(snapToNearest(7, [])).toBe(7);
  });
});
