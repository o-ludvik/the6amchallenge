// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createDiplomaDocument } from '../src/features/diploma/diplomaDocument';
import { createScheduleSheet } from '../src/features/schedule/scheduleSheet';
import { DIPLOMAS } from '../src/content/diplomas';
import { getScheduleDays } from '../src/lib/dates';

describe('diploma document', () => {
  it('inserts the name as text only', () => {
    const evil = '<img src=x onerror="alert(1)"><script>alert(2)</script>';
    const doc = createDiplomaDocument(DIPLOMAS[0], evil, new Date(2026, 11, 8));
    expect(doc.querySelector('img, script')).toBeNull();
    expect(doc.querySelector('.diploma__name-text')!.textContent).toBe(evil);
    expect(doc.textContent).toContain('Awarded on the 8th of December 2026');
    expect(doc.textContent).toContain('The 10-Day Streak');
  });
});

describe('schedule sheet', () => {
  it('renders one row per day with weekend classes', () => {
    const days = getScheduleDays(2027, 0, new Date(2026, 11, 8));
    const sheet = createScheduleSheet({
      monthLabel: 'January 2027',
      days,
      quote: 'Q',
      domain: 'd.example',
    });
    expect(sheet.querySelectorAll('tbody tr')).toHaveLength(31);
    expect(sheet.querySelectorAll('tr.is-weekend')).toHaveLength(10);
    expect(sheet.style.getPropertyValue('--row-h')).toBe('6.12mm');
  });
});
