import { h, svg } from '../../lib/dom';
import type { DayRow } from '../../lib/dates';
import type { Orientation } from '../../lib/print';
import { copy } from '../../content/copy';
import { sheetFooter, sheetHeader } from '../schedule/scheduleSheet';
import { layoutColumns, rowHeight, ROTATED_TYPES, type Column } from './layout';

// Three outline faces to circle: happy, neutral, sad (our own drawing).
const face = (x: number, mouth: string) =>
  `<g transform="translate(${x} 0)"><circle cx="2.5" cy="2.5" r="2.2"/><circle cx="1.7" cy="1.9" r=".25" fill="#000"/><circle cx="3.3" cy="1.9" r=".25" fill="#000"/><path d="${mouth}"/></g>`;
const MOOD_SVG = `<svg class="cs__mood" viewBox="0 0 17 5" aria-hidden="true" focusable="false"><g fill="none" stroke="#000" stroke-width=".3" stroke-linecap="round">${face(0, 'M1.4 3.1 Q2.5 4.1 3.6 3.1')}${face(6, 'M1.5 3.4 H3.5')}${face(12, 'M1.4 3.7 Q2.5 2.8 3.6 3.7')}</g></svg>`;

export interface CustomSheetInput {
  monthLabel: string;
  days: DayRow[];
  quote: string;
  domain: string;
  columns: readonly Column[];
  orientation: Orientation;
}

function cell(col: Column): HTMLElement {
  if (col.type === 'check')
    return h('td', { class: 'sheet__check' }, h('span', { class: 'sheet__box' }));
  if (col.type === 'mood') return h('td', { class: 'sheet__check' }, svg(MOOD_SVG));
  return h('td', { class: 'cs__text' }, h('span', { class: 'cs__line' }));
}

/** Builds the custom A4 sheet at real size. Column names go in via textContent only. */
export function createCustomSheet(input: CustomSheetInput): HTMLElement {
  const { monthLabel, days, quote, domain, columns, orientation } = input;
  const layout = layoutColumns(columns, orientation);
  const { rowMm } = rowHeight(orientation, layout.headerHeightMm, days.length);
  const compact = orientation === 'landscape';

  const head = h(
    'tr',
    {},
    h('th', {}, copy.schedule.colDay),
    ...columns.map((c) =>
      ROTATED_TYPES.includes(c.type)
        ? h('th', { class: 'cs__th--rot' }, h('span', { class: 'cs__rot' }, c.name))
        : h('th', {}, c.name),
    ),
  );

  const sheet = h(
    'article',
    { class: `paper paper--${orientation} sheet sheet--custom${compact ? ' sheet--compact' : ''}` },
    sheetHeader(monthLabel, compact),
    h(
      'table',
      { class: 'sheet__table cs__table' },
      h('colgroup', {}, ...layout.widthsMm.map((w) => h('col', { style: `width: ${w}mm` }))),
      h('thead', {}, head),
      h(
        'tbody',
        {},
        ...days.map((d) =>
          h(
            'tr',
            { class: d.isWeekend ? 'is-weekend' : undefined },
            h('td', {}, d.label),
            ...columns.map(cell),
          ),
        ),
      ),
    ),
    sheetFooter(quote, domain, compact),
  );
  sheet.style.setProperty('--row-h', `${rowMm}mm`);
  sheet.style.setProperty('--head-h', `${layout.headerHeightMm}mm`);
  sheet.style.setProperty('--box', `${Math.max(3, Math.min(4.5, rowMm - 1.2))}mm`);
  sheet.style.setProperty('--table-w', `${layout.widthsMm.reduce((x, y) => x + y, 0)}mm`);
  return sheet;
}
