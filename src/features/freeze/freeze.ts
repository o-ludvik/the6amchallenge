import '@fontsource/libre-franklin/900-italic.css';
import './freeze.css';
import { h, svg } from '../../lib/dom';
import { playSound } from '../../lib/sound';
import { openModal } from '../../components/modal';
import { iceIcon } from '../../components/icons';
import { copy } from '../../content/copy';
import { ANIMATIONS } from './animations';
import { pickNext } from './pick';

const DURATION_MS = 3400;
const CLIMAX_MS = 2380; // ~70 % of the timeline: the keyframes in freeze.css are built around it

let last = -1; // in memory: never the same animation twice in a row within a visit

/** Shared anime "power-up" layer: radial speed lines and sparkles, shown from the climax on. */
const FX = (() => {
  const lines = Array.from({ length: 44 }, (_, i) => {
    const a = (i / 44) * Math.PI * 2 + (i % 3) * 0.02;
    const p = (r: number, d: number) =>
      `${(360 + Math.cos(a + d) * r).toFixed(1)},${(210 + Math.sin(a + d) * r).toFixed(1)}`;
    const w = i % 2 ? 0.012 : 0.022;
    return `<polygon points="${p(i % 2 ? 190 : 160, 0)} ${p(620, -w)} ${p(620, w)}"/>`;
  }).join('');
  const sparkles = [
    [150, 90, 1.2],
    [590, 80, 1],
    [620, 300, 1.4],
    [110, 310, 0.9],
    [250, 50, 0.7],
    [470, 360, 0.8],
  ]
    .map(
      ([x, y, s], i) =>
        `<g transform="translate(${x} ${y}) scale(${s})"><path class="fz-sparkle" style="--i:${i}" d="M0 -18 L4 -4 L18 0 L4 4 L0 18 L-4 4 L-18 0 L-4 -4 Z"/></g>`,
    )
    .join('');
  return `<svg class="fz-svg fz-fx" viewBox="0 0 720 420" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g class="fz-lines" fill="#fff">${lines}</g><g fill="#fff">${sparkles}</g></svg>`;
})();

export function openFreeze(): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = h('div', { class: 'fz', style: `--d:${DURATION_MS}ms;--climax:${CLIMAX_MS}ms` });
  let timer: ReturnType<typeof setTimeout> | undefined;

  const play = () => {
    clearTimeout(timer);
    last = pickNext(ANIMATIONS.length, last);
    const anim = ANIMATIONS[last];
    root.replaceChildren(
      h(
        'div',
        { class: `fz__stage fz--${anim.id}` },
        h(
          'div',
          {
            class: 'fz__scene',
            role: 'img',
            'aria-label': copy.freeze.sceneAria(copy.freeze.names[anim.id]),
          },
          svg(anim.svg()),
          svg(FX),
        ),
        h('div', { class: 'fz__flash' }),
        h(
          'div',
          { class: 'fz__overlay', 'aria-hidden': 'true' },
          h('div', { class: 'fz__title' }, copy.freeze.overlay),
          h('div', { class: 'fz__sub' }, copy.freeze.sub),
        ),
      ),
    );
    if (!reduce) timer = setTimeout(() => playSound('restore'), CLIMAX_MS - 350);
  };

  const modal = openModal({
    title: copy.freeze.title,
    icon: iceIcon(16),
    size: 'freeze',
    body: root,
    buttons: [
      { label: copy.freeze.again, primary: true, onClick: play },
      { label: copy.close, onClick: () => modal.close() },
    ],
    onClose: () => clearTimeout(timer),
  });
  play();
}
