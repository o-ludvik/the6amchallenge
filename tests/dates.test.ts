import { describe, expect, it } from 'vitest';
import {
  formatDiplomaDate,
  getMonthOptions,
  getScheduleDays,
  ordinal,
  parseLocalDate,
  toDateInputValue,
} from '../src/lib/dates';

const today = new Date(2026, 11, 8, 22, 30); // Tue 8 Dec 2026, late evening

describe('getMonthOptions', () => {
  it('returns current + next 5 months with year rollover', () => {
    const opts = getMonthOptions(today);
    expect(opts.map((o) => o.label)).toEqual([
      'December 2026',
      'January 2027',
      'February 2027',
      'March 2027',
      'April 2027',
      'May 2027',
    ]);
    expect(opts.map((o) => o.isCurrent)).toEqual([true, false, false, false, false, false]);
    expect(opts[1]).toMatchObject({ year: 2027, monthIndex: 0 });
  });

  it('does not skip months when today is the 31st', () => {
    const labels = getMonthOptions(new Date(2027, 0, 31)).map((o) => o.label);
    expect(labels.slice(0, 3)).toEqual(['January 2027', 'February 2027', 'March 2027']);
  });
});

describe('getScheduleDays', () => {
  it('current month starts today and ends on the 31st', () => {
    const days = getScheduleDays(2026, 11, today);
    expect(days).toHaveLength(24);
    expect(days[0].label).toBe('Tuesday 8th');
    expect(days.at(-1)!.label).toBe('Thursday 31st');
  });

  it('future months start on the 1st', () => {
    const jan = getScheduleDays(2027, 0, today);
    expect(jan).toHaveLength(31);
    expect(jan[0].label).toBe('Friday 1st');
  });

  it('handles February in normal and leap years', () => {
    expect(getScheduleDays(2027, 1, today)).toHaveLength(28);
    const feb28 = getScheduleDays(2028, 1, today);
    expect(feb28).toHaveLength(29);
    expect(feb28.at(-1)!.label).toBe('Tuesday 29th');
  });

  it('last day of month gives exactly one row', () => {
    const days = getScheduleDays(2026, 11, new Date(2026, 11, 31, 23, 59));
    expect(days.map((d) => d.label)).toEqual(['Thursday 31st']);
  });

  it('flags weekends', () => {
    const days = getScheduleDays(2026, 11, today);
    const weekend = days.filter((d) => d.isWeekend).map((d) => d.label);
    expect(weekend.slice(0, 2)).toEqual(['Saturday 12th', 'Sunday 13th']);
    expect(days[0].isWeekend).toBe(false);
  });
});

describe('ordinal', () => {
  it.each([
    [1, '1st'],
    [2, '2nd'],
    [3, '3rd'],
    [4, '4th'],
    [11, '11th'],
    [12, '12th'],
    [13, '13th'],
    [21, '21st'],
    [22, '22nd'],
    [23, '23rd'],
    [31, '31st'],
    [111, '111th'],
  ])('%i → %s', (n, s) => expect(ordinal(n)).toBe(s));
});

describe('date helpers', () => {
  it('formats diploma dates', () => {
    expect(formatDiplomaDate(new Date(2026, 11, 8))).toBe('the 8th of December 2026');
  });

  it('parses local dates, not UTC', () => {
    const d = parseLocalDate('2026-12-08')!;
    expect([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()]).toEqual([2026, 11, 8, 0]);
  });

  it('rejects invalid dates', () => {
    expect(parseLocalDate('')).toBeNull();
    expect(parseLocalDate('2026-02-31')).toBeNull();
    expect(parseLocalDate('08/12/2026')).toBeNull();
  });

  it('round-trips date input values', () => {
    expect(toDateInputValue(new Date(2027, 0, 5))).toBe('2027-01-05');
  });
});
