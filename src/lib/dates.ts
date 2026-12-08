export interface MonthOption {
  year: number;
  monthIndex: number;
  label: string;
  isCurrent: boolean;
}

export interface DayRow {
  date: Date;
  label: string;
  isWeekend: boolean;
}

const monthYearFmt = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });
const monthFmt = new Intl.DateTimeFormat('en-GB', { month: 'long' });
const weekdayFmt = new Intl.DateTimeFormat('en-GB', { weekday: 'long' });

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
      label: `${weekdayFmt.format(date)} ${ordinal(day)}`,
      isWeekend: dow === 0 || dow === 6,
    });
  }
  return rows;
}

export function ordinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  const suffix = ['th', 'st', 'nd', 'rd'][n % 10] ?? 'th';
  return `${n}${suffix}`;
}

export function formatDiplomaDate(d: Date): string {
  return `the ${ordinal(d.getDate())} of ${monthFmt.format(d)} ${d.getFullYear()}`;
}

export function monthLabel(year: number, monthIndex: number): string {
  return monthYearFmt.format(new Date(year, monthIndex, 1));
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
