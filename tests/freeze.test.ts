import { describe, expect, it } from 'vitest';
import { pickNext } from '../src/features/freeze/pick';

describe('pickNext', () => {
  it('never repeats the previous animation', () => {
    for (let last = 0; last < 5; last++)
      for (const r of [0, 0.2, 0.5, 0.79, 0.9999]) {
        const i = pickNext(5, last, () => r);
        expect(i).not.toBe(last);
        expect(i).toBeGreaterThanOrEqual(0);
        expect(i).toBeLessThan(5);
      }
  });

  it('can reach every other index', () => {
    const seen = new Set([0, 0.25, 0.5, 0.75].map((r) => pickNext(5, 2, () => r)));
    expect([...seen].sort()).toEqual([0, 1, 3, 4]);
  });

  it('first pick (no previous) covers the full range', () => {
    expect(pickNext(5, -1, () => 0.9999)).toBe(4);
    expect(pickNext(5, -1, () => 0)).toBe(0);
    expect(pickNext(1, 0)).toBe(0);
  });
});
