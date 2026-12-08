export interface FreezeAnimation {
  id: 'ice' | 'rooster' | 'clock' | 'sunrise' | 'charging';
  /** Static SVG markup (viewBox 0 0 720 420). Final frame = un-animated styles. */
  svg: () => string;
}

/** Deterministic pseudo-random for scattering particles (same layout every time). */
export function scatter(count: number, seed: number) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 + rnd() * 0.5;
    const dist = 140 + rnd() * 180;
    return {
      a,
      dist,
      dx: Math.cos(a) * dist,
      dy: Math.sin(a) * dist,
      r: Math.round(rnd() * 720 - 360),
      rnd,
    };
  });
}
