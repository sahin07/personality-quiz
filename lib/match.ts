import type { Summary } from "./summary";

/** How alike two results of the same quiz are, from 0 to 100. */
export function matchOf(a: Summary, b: Summary) {
  if (a.compare.length !== b.compare.length || !a.compare.length) return 0;
  const gap = a.compare.reduce((sum, v, i) => sum + Math.abs(v - b.compare[i]), 0);
  // Two mixes differ by at most 200 points. Two score lists differ by at most 100 each.
  const score = a.scale === "mix" ? 100 - gap / 2 : 100 - gap / a.compare.length;
  return Math.max(0, Math.min(100, Math.round(score)));
}
