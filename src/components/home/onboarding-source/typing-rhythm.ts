/** Relative gaps between keystrokes: an even beat reads as a machine. */
const KEYSTROKE_WEIGHTS = [1, 0.7, 1.2, 0.85, 1.1, 0.75, 1.3, 0.9];

/** When each of `count` characters lands, in ms; the last one lands at `durationMs`. */
export function typingDelays(count: number, durationMs: number): number[] {
  const weights = Array.from({ length: count }, (_, index) => KEYSTROKE_WEIGHTS[index % KEYSTROKE_WEIGHTS.length]);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let elapsed = 0;
  return weights.map((weight) => {
    elapsed += weight;
    return Math.round((elapsed / total) * durationMs);
  });
}
