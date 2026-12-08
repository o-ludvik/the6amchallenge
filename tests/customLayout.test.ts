import { describe, expect, it } from 'vitest';
import {
  layoutColumns,
  rowHeight,
  type Column,
  type ColumnType,
} from '../src/features/custom/layout';

let n = 0;
const col = (type: ColumnType, name = 'x'): Column => ({ id: String(n++), type, name });
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

describe('layoutColumns', () => {
  it('default sheet fits portrait and fills the width', () => {
    const l = layoutColumns([col('check', 'Vstal/a jsem v 6')], 'portrait');
    expect(l.fits).toBe(true);
    expect(l.totalMm).toBe(43);
    expect(sum(l.widthsMm)).toBeCloseTo(178, 0);
    expect(l.widthsMm[0] / l.widthsMm[1]).toBeCloseTo(34 / 9, 1);
  });

  it('8 checkboxes + text + mood: too wide for portrait, fits landscape', () => {
    const cols = [...Array.from({ length: 8 }, () => col('check')), col('text'), col('mood')];
    const p = layoutColumns(cols, 'portrait');
    expect(p.totalMm).toBe(34 + 72 + 62 + 20);
    expect(p.fits).toBe(false);
    expect(p.widthsMm).toEqual([34, 9, 9, 9, 9, 9, 9, 9, 9, 62, 20]); // unscaled when it doesn't fit
    const l = layoutColumns(cols, 'landscape');
    expect(l.fits).toBe(true);
    expect(sum(l.widthsMm)).toBeLessThanOrEqual(265);
  });

  it('header grows with the longest rotated name only', () => {
    expect(layoutColumns([col('text', 'x'.repeat(30))], 'portrait').headerHeightMm).toBe(9);
    const short = layoutColumns([col('check', 'abc')], 'portrait').headerHeightMm;
    const long = layoutColumns([col('mood', 'x'.repeat(30))], 'portrait').headerHeightMm;
    expect(short).toBe(10);
    expect(long).toBe(Math.ceil(30 * 1.9 + 4));
  });

  it('counts characters, not UTF-16 units', () => {
    expect(layoutColumns([col('check', '😀😀😀😀😀')], 'portrait').headerHeightMm).toBe(
      layoutColumns([col('check', 'abcde')], 'portrait').headerHeightMm,
    );
  });
});

describe('rowHeight', () => {
  it('caps at 12mm and fills the table area', () => {
    expect(rowHeight('portrait', 9, 1).rowMm).toBe(12);
    const { rowMm } = rowHeight('portrait', 20, 31);
    expect(rowMm * 31 + 20).toBeLessThanOrEqual(199);
  });

  it('flags rows that would be too small to tick', () => {
    expect(rowHeight('landscape', 34, 31).tooSmall).toBe(false); // default column name
    expect(rowHeight('landscape', 61, 31).tooSmall).toBe(true); // 30-char rotated name
    expect(rowHeight('portrait', 61, 31).tooSmall).toBe(false);
  });
});
