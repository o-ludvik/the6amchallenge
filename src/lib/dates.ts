export interface MonthOption {
  year: number;
  monthIndex: number;
  label: string; // nominative, lowercase: "prosinec 2026"
  isCurrent: boolean;
}

export interface DayRow {
  date: Date;
  label: string; // "pondělí 1."
  isWeekend: boolean;
}

const LOCALE = 'cs-CZ';
const monthYearFmt = new Intl.DateTimeFormat(LOCALE, { month: 'long', year: 'numeric' });
const weekdayFmt = new Intl.DateTimeFormat(LOCALE, { weekday: 'long' });
const longDateFmt = new Intl.DateTimeFormat(LOCALE, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

/** "prosinec 2026" → "Prosinec 2026" (Czech month names are lowercase mid-sentence). */
export const capitalize = (s: string): string => s.charAt(0).toLocaleUpperCase(LOCALE) + s.slice(1);

export function getMonthOptions(now: Date, count = 6): MonthOption[] {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    return {
      year: d.getFullYear(),
      monthIndex: d.getMonth(),
      label: monthYearFmt.format(d),
      isCurrent: i === 0,
    };
  });
}

export function getScheduleDays(year: number, monthIndex: number, now: Date): DayRow[] {
  const lastDay = new Date(year, monthIndex + 1, 0).getDate();
  const isCurrent = year === now.getFullYear() && monthIndex === now.getMonth();
  const rows: DayRow[] = [];
  for (let day = isCurrent ? now.getDate() : 1; day <= lastDay; day++) {
    const date = new Date(year, monthIndex, day);
    const dow = date.getDay();
    rows.push({
      date,
      label: `${weekdayFmt.format(date)} ${day}.`,
      isWeekend: dow === 0 || dow === 6,
    });
  }
  return rows;
}

/** "8. prosince 2026" (Intl gives the genitive month form). */
export function formatDiplomaDate(d: Date): string {
  return longDateFmt.format(d);
}

/** "2026-12-08" → local midnight. Rejects impossible dates like 2026-02-31. */
export function parseLocalDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]) - 1, Number(m[3])];
  const date = new Date(y, mo, d);
  return date.getFullYear() === y && date.getMonth() === mo && date.getDate() === d ? date : null;
}

export function toDateInputValue(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
