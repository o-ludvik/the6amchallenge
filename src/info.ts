import './styles/tokens.css';
import './styles/base.css';
import './styles/xp.css';

import { h } from './lib/dom';
import { legal, type Part } from './content/legal';

const parts = (p: Part[]) =>
  p.map((x) =>
    typeof x === 'string'
      ? x
      : h(
          'a',
          x.href.startsWith('http')
            ? { href: x.href, rel: 'noopener noreferrer' }
            : { href: x.href },
          x.text,
        ),
  );

document
  .getElementById('app')!
  .replaceChildren(
    h(
      'main',
      { class: 'info' },
      h('a', { class: 'btn info__back', href: '/' }, legal.back),
      h(
        'article',
        { class: 'window window--page' },
        h('div', { class: 'title-bar' }, h('h1', { class: 'title-bar__text' }, legal.title)),
        h(
          'div',
          { class: 'window__body info__body' },
          ...legal.sections.flatMap((s) => [
            h('h2', {}, s.heading),
            ...(s.paragraphs ?? []).map((p) => h('p', {}, ...parts(p))),
            s.items ? h('ul', {}, ...s.items.map((i) => h('li', {}, ...parts(i)))) : null,
          ]),
          h('p', { class: 'info__updated' }, legal.updated),
        ),
      ),
    ),
  );
