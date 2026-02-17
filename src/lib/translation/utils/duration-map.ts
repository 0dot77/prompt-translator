import type { TranslationWarning } from "@/lib/types/translation-result";
import { snapToNearest } from "./quality-map";

export function snapDuration(
  desired: number,
  options?: number[],
  maxDuration?: number
): { duration: number; warning?: TranslationWarning } {
  let result = desired;

  if (maxDuration !== undefined && result > maxDuration) {
    result = maxDuration;
  }

  if (options && options.length > 0) {
    result = snapToNearest(result, options);
  }

  const warning =
    result !== desired
      ? {
          code: "DURATION_SNAPPED",
          message: `Duration ${desired}s snapped to ${result}s`,
          severity: "info" as const,
        }
      : undefined;

  return { duration: result, warning };
}
