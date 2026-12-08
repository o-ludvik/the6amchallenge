import { h, svg } from '../../lib/dom';
import type { DayRow } from '../../lib/dates';
import { copy, SITE_TITLE } from '../../content/copy';
import { sunHillIcon } from '../../components/icons';

/** Height (mm) left for table body rows; must match the fixed blocks in sheet.css. */
export const TABLE_BODY_MM = 190;
export const MAX_ROW_MM = 12;

export const rowHeightMm = (rowCount: number): number =>
  Math.min(MAX_ROW_MM, Math.floor((TABLE_BODY_MM / Math.max(rowCount, 1)) * 100) / 100);

export interface SheetInput {
  monthLabel: string;
  days: DayRow[];
  quote: string;
  domain: string;
}

/** Builds the A4 portrait sheet at real size. Pure function of its inputs. */
export function createScheduleSheet({ monthLabel, days, quote, domain }: SheetInput): HTMLElement {
  const rows = days.map((d) =>
    h(
      'tr',
      { class: d.isWeekend ? 'is-weekend' : undefined },
      h('td', {}, d.label),
      h('td', { class: 'sheet__check' }, h('span', { class: 'sheet__box' })),
    ),
  );

  const sheet = h(
    'article',
    { class: 'paper paper--portrait sheet' },
    h(
      'header',
      { class: 'sheet__header' },
      h('div', { class: 'sheet__title' }, SITE_TITLE),
      h('div', { class: 'sheet__month' }, monthLabel),
      h(
        'div',
        { class: 'sheet__name' },
        h('span', {}, copy.schedule.nameLabel),
        h('span', { class: 'sheet__line' }),
      ),
    ),
    h(
      'table',
      { class: 'sheet__table' },
      h(
        'thead',
        {},
        h(
          'tr',
          {},
          h('th', {}, copy.schedule.colDay),
          h('th', { class: 'sheet__check' }, copy.schedule.colCheck),
        ),
      ),
      h('tbody', {}, ...rows),
    ),
    h(
      'footer',
      { class: 'sheet__footer' },
      h('p', { class: 'sheet__quote' }, quote),
      h('div', { class: 'sheet__meta' }, svg(sunHillIcon(28, true)), h('span', {}, domain)),
    ),
  );
  sheet.style.setProperty('--row-h', `${rowHeightMm(days.length)}mm`);
  return sheet;
}
