// Pure page-layout maths for the custom schedule. All sizes in mm.
import type { Orientation } from '../../lib/print';

export type ColumnType = 'check' | 'text' | 'mood';

export interface Column {
  id: string;
  type: ColumnType;
  name: string;
}

export const DAY_WIDTH_MM = 34;
export const BASE_WIDTH_MM: Record<ColumnType, number> = { check: 9, text: 62, mood: 20 };
export const USABLE_WIDTH_MM: Record<Orientation, number> = { portrait: 178, landscape: 265 };
/** Height left for header row + body rows, after the sheet header/footer blocks (see sheet.css). */
export const TABLE_AREA_MM: Record<Orientation, number> = { portrait: 199, landscape: 161 };
export const MAX_ROW_MM = 12;
export const MIN_ROW_MM = 4; // below this a box can't be ticked by hand
export const ROTATED_TYPES: readonly ColumnType[] = ['check', 'mood'];

const HEADER_MIN_MM = 9;
const CHAR_MM = 1.9; // ~8.5pt bold, rotated
const HEADER_PAD_MM = 4;
const r2 = (n: number) => Math.floor(n * 100) / 100;

export interface ColumnLayout {
  /** Day column first, then one per column; scaled up to fill the usable width when it fits. */
  widthsMm: number[];
  fits: boolean;
  totalMm: number;
  usableMm: number;
  headerHeightMm: number;
}

export function layoutColumns(columns: readonly Column[], orientation: Orientation): ColumnLayout {
  const base = [DAY_WIDTH_MM, ...columns.map((c) => BASE_WIDTH_MM[c.type])];
  const totalMm = base.reduce((a, b) => a + b, 0);
  const usableMm = USABLE_WIDTH_MM[orientation];
  const fits = totalMm <= usableMm;
  const scale = fits ? usableMm / totalMm : 1;
  const longest = Math.max(
    0,
    ...columns.filter((c) => ROTATED_TYPES.includes(c.type)).map((c) => Array.from(c.name).length),
  );
  const headerHeightMm = Math.max(HEADER_MIN_MM, Math.ceil(longest * CHAR_MM + HEADER_PAD_MM));
  return { widthsMm: base.map((w) => r2(w * scale)), fits, totalMm, usableMm, headerHeightMm };
}

export function rowHeight(orientation: Orientation, headerHeightMm: number, rowCount: number) {
  const area = TABLE_AREA_MM[orientation] - headerHeightMm;
  const rowMm = Math.min(MAX_ROW_MM, r2(area / Math.max(rowCount, 1)));
  return { rowMm, tooSmall: rowMm < MIN_ROW_MM };
}
