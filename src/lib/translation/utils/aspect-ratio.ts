import type { AspectRatio } from "@/lib/types/unified-prompt";
import type { TranslationWarning } from "@/lib/types/translation-result";

export function arToDecimal(ar: AspectRatio): number {
  return ar.width / ar.height;
}

export function findClosestAspectRatio(
  target: AspectRatio,
  supported: AspectRatio[]
): { result: AspectRatio; warning?: TranslationWarning } {
  if (supported.length === 0) {
    return { result: target };
  }

  const targetDecimal = arToDecimal(target);
  let closest = supported[0];
  let minDiff = Math.abs(arToDecimal(closest) - targetDecimal);

  for (const ar of supported) {
    const diff = Math.abs(arToDecimal(ar) - targetDecimal);
    if (diff < minDiff) {
      minDiff = diff;
      closest = ar;
    }
  }

  const isExact = closest.width === target.width && closest.height === target.height;
  return {
    result: closest,
    warning: isExact
      ? undefined
      : {
          code: "AR_SNAPPED",
          message: `Aspect ratio ${target.label} snapped to ${closest.label}`,
          severity: "info",
        },
  };
}

export function arToPixelDimensions(
  ar: AspectRatio,
  baseSize: number,
  multiple: number = 64
): { width: number; height: number } {
  const decimal = arToDecimal(ar);
  let width: number;
  let height: number;

  if (decimal >= 1) {
    width = baseSize;
    height = Math.round(baseSize / decimal);
  } else {
    height = baseSize;
    width = Math.round(baseSize * decimal);
  }

  // Snap to nearest multiple
  width = Math.round(width / multiple) * multiple;
  height = Math.round(height / multiple) * multiple;

  return { width: Math.max(multiple, width), height: Math.max(multiple, height) };
}

export function arToString(ar: AspectRatio): string {
  return `${ar.width}:${ar.height}`;
}
