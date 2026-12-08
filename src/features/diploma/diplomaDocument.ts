import { h, svg } from '../../lib/dom';
import { formatDiplomaDate } from '../../lib/dates';
import { copy } from '../../content/copy';
import type { DiplomaDefinition } from '../../content/diplomas';
import { guillocheFrame } from './guilloche';
import { sealSvg } from './seal';

const signature = (s: { name: string; role: string }) =>
  h(
    'div',
    { class: 'diploma__sign' },
    h('div', { class: 'diploma__sign-name' }, s.name),
    h('div', { class: 'diploma__sign-role' }, s.role),
  );

/** Builds the A4 landscape diploma at real size. The name goes in via textContent only. */
export function createDiplomaDocument(
  def: DiplomaDefinition,
  name: string,
  date: Date,
): HTMLElement {
  const d = copy.diploma;
  return h(
    'article',
    { class: 'paper paper--landscape diploma' },
    svg(guillocheFrame()),
    h(
      'div',
      { class: 'diploma__content' },
      h('div', { class: 'diploma__kicker' }, d.kicker),
      h('div', { class: 'diploma__title' }, d.heading),
      h('p', { class: 'diploma__certify' }, d.certify),
      h('div', { class: 'diploma__name' }, h('span', { class: 'diploma__name-text' }, name)),
      h(
        'p',
        { class: 'diploma__body' },
        ...d.body(def.achievement, def.daysInWords).map((line) => h('span', {}, line)),
      ),
      h('p', { class: 'diploma__achievement' }, def.achievement),
      h('p', { class: 'diploma__date' }, d.awarded(formatDiplomaDate(date))),
      h(
        'div',
        { class: 'diploma__bottom' },
        signature(d.signLeft),
        svg(sealSvg(def)),
        signature(d.signRight),
      ),
    ),
  );
}

/** Shrink the name 1pt at a time until it fits 70% of the paper width (min 26pt). */
export function fitName(diploma: HTMLElement): void {
  const el = diploma.querySelector<HTMLElement>('.diploma__name-text')!;
  const max = diploma.offsetWidth * 0.7;
  let size = 44;
  el.style.fontSize = `${size}pt`;
  while (el.offsetWidth > max && size > 26) el.style.fontSize = `${--size}pt`;
}
