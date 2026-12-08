import art from './bannerArt.svg?raw';
import { h, svg } from '../lib/dom';
import { SITE_TITLE } from '../content/copy';

export function createBanner(): HTMLElement {
  const visual = (cls: string) =>
    h(
      'span',
      { class: cls, 'aria-hidden': 'true' },
      h('span', { class: 'hero__the' }, 'The'),
      h('span', { class: 'hero__main' }, '6am Challenge'),
    );

  return h(
    'section',
    { class: 'banner' },
    svg(art),
    h(
      'h1',
      { class: 'hero' },
      h('span', { class: 'sr-only' }, SITE_TITLE),
      visual('hero__fill'),
      visual('hero__stroke'),
    ),
  );
}
