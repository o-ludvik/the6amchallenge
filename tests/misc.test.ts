import { describe, expect, it } from 'vitest';
import { pickRandom } from '../src/lib/random';
import { normalizeName } from '../src/lib/text';
import { rowHeightMm, TABLE_BODY_MM } from '../src/features/schedule/scheduleSheet';
import { formatPrice } from '../src/content/config';

describe('pickRandom', () => {
  it('uses the injected rng, including the edges', () => {
    expect(pickRandom(['a', 'b', 'c'], () => 0)).toBe('a');
    expect(pickRandom(['a', 'b', 'c'], () => 0.5)).toBe('b');
    expect(pickRandom(['a', 'b', 'c'], () => 0.9999)).toBe('c');
  });
});

describe('normalizeName', () => {
  it('trims and collapses whitespace', () => {
    expect(normalizeName('  Jan   Nováček \t ')).toBe('Jan Nováček');
    expect(normalizeName('   ')).toBe('');
  });
});

describe('rowHeightMm', () => {
  it('caps at 12mm and never overflows the table area', () => {
    expect(rowHeightMm(1)).toBe(12);
    for (let n = 1; n <= 31; n++) expect(rowHeightMm(n) * n).toBeLessThanOrEqual(TABLE_BODY_MM);
  });
});

describe('formatPrice', () => {
  it('formats euros without decimals', () => {
    expect(formatPrice(1)).toBe('€1');
  });
});
