/**
 * Linearly interpolate a normalized value (1-10) to an output range.
 */
export function mapNormalized(
  value: number,
  outMin: number,
  outMax: number,
  inMin: number = 1,
  inMax: number = 10
): number {
  const clamped = Math.max(inMin, Math.min(inMax, value));
  const t = (clamped - inMin) / (inMax - inMin);
  return outMin + t * (outMax - outMin);
}

/**
 * Map normalized quality (1-10) to a discrete option from an ordered list.
 * E.g., ["standard", "hd"] maps 1-5 -> "standard", 6-10 -> "hd"
 */
export function mapToDiscrete<T>(value: number, options: T[]): T {
  const idx = Math.min(
    options.length - 1,
    Math.floor(((value - 1) / 9) * options.length)
  );
  return options[idx];
}

/**
 * Snap a numeric value to the closest value in an allowed set.
 */
export function snapToNearest(value: number, allowed: number[]): number {
  if (allowed.length === 0) return value;
  let closest = allowed[0];
  let minDiff = Math.abs(closest - value);
  for (const v of allowed) {
    const diff = Math.abs(v - value);
    if (diff < minDiff) {
      minDiff = diff;
      closest = v;
    }
  }
  return closest;
}
