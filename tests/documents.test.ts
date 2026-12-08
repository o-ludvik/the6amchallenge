// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { createDiplomaDocument } from '../src/features/diploma/diplomaDocument';
import { createScheduleSheet } from '../src/features/schedule/scheduleSheet';
import { DIPLOMAS } from '../src/content/diplomas';
import { getScheduleDays } from '../src/lib/dates';

describe('diploma document', () => {
  it('keeps Czech diacritics in the name', () => {
    const doc = createDiplomaDocument(DIPLOMAS[0], 'Řehoř Žluťoučký', new Date(2026, 11, 8));
    expect(doc.querySelector('.diploma__name-text')!.textContent).toBe('Řehoř Žluťoučký');
  });

  it('inserts the name as text only', () => {
    const evil = '<img src=x onerror="alert(1)"><script>alert(2)</script>';
    const doc = createDiplomaDocument(DIPLOMAS[0], evil, new Date(2026, 11, 8));
    expect(doc.querySelector('img, script')).toBeNull();
    expect(doc.querySelector('.diploma__name-text')!.textContent).toBe(evil);
    expect(doc.textContent).toContain('Uděleno dne 8. prosince 2026');
    expect(doc.textContent).toContain('Desetidenní série');
    expect(doc.textContent).toContain('za úspěšné zvládnutí desetidenní série:');
    expect(doc.textContent).toContain('deset rán po sobě s budíkem v 6:00');
  });
});

describe('schedule sheet', () => {
  it('renders one row per day with weekend classes', () => {
    const days = getScheduleDays(2027, 0, new Date(2026, 11, 8));
    const sheet = createScheduleSheet({
      monthLabel: 'Leden 2027',
      days,
      quote: 'Q',
      domain: 'd.example',
    });
    expect(sheet.querySelectorAll('tbody tr')).toHaveLength(31);
    expect(sheet.querySelectorAll('tr.is-weekend')).toHaveLength(10);
    expect(sheet.style.getPropertyValue('--row-h')).toBe('6.12mm');
  });
});

describe('custom sheet', () => {
  it('renders every column type and inserts names as text only', async () => {
    const { createCustomSheet } = await import('../src/features/custom/customSheet');
    const evil = '<img src=x onerror=alert(1)>';
    const days = getScheduleDays(2027, 1, new Date(2026, 11, 8));
    const sheet = createCustomSheet({
      monthLabel: 'Únor 2027',
      days,
      quote: 'Q',
      domain: 'd.example',
      orientation: 'landscape',
      columns: [
        { id: 'a', type: 'check', name: evil },
        { id: 'b', type: 'text', name: 'Denní cíl' },
        { id: 'c', type: 'mood', name: 'Nálada' },
      ],
    });
    expect(sheet.querySelector('thead img')).toBeNull();
    expect(sheet.querySelector('.cs__rot')!.textContent).toBe(evil);
    expect(sheet.querySelectorAll('tbody tr')).toHaveLength(28);
    expect(sheet.querySelectorAll('tbody .sheet__box')).toHaveLength(28);
    expect(sheet.querySelectorAll('tbody .cs__mood')).toHaveLength(28);
    expect(sheet.querySelectorAll('col')).toHaveLength(4);
    expect(sheet.classList.contains('paper--landscape')).toBe(true);
  });
});
