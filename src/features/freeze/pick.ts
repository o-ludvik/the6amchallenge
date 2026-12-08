/** Random index in [0, n), never equal to `last` (pass -1 for "no previous pick"). */
export function pickNext(n: number, last: number, rng: () => number = Math.random): number {
  if (last < 0 || last >= n || n <= 1) return Math.min(n - 1, Math.floor(rng() * n));
  const i = Math.floor(rng() * (n - 1));
  return i >= last ? i + 1 : i;
}
