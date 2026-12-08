import { h } from '../lib/dom';
import { fitPreview } from '../lib/fitPreview';

/** Print-preview panel: grey inset with the real-size paper scaled to fit. */
export function createDocPreview(paper: HTMLElement, hint?: string) {
  const stage = h('div', { class: 'preview__stage' }, paper);
  const panel = h('div', { class: 'preview' }, stage);
  const el = h(
    'div',
    { class: 'preview-wrap' },
    panel,
    hint ? h('p', { class: 'preview__hint' }, hint) : null,
  );
  let disconnect = () => {};
  return {
    el,
    /** Call once the element is in the DOM. */
    start: () => {
      disconnect = fitPreview(panel, stage, paper);
    },
    stop: () => disconnect(),
  };
}
