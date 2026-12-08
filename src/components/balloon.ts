import { h, svg } from '../lib/dom';
import { warningIcon } from './icons';

let dismissCurrent: (() => void) | null = null;

/**
 * XP balloon under an element. The element's parent must be position: relative.
 * Warnings (default) mark an input invalid and focus it; info balloons just appear.
 */
export function showBalloon(
  anchor: HTMLElement,
  title: string,
  message = '',
  { warning = true, timeoutMs = 6000 } = {},
): void {
  dismissCurrent?.();
  const balloon = h(
    'div',
    { class: 'balloon', role: warning ? 'alert' : 'status' },
    h('div', { class: 'balloon__title' }, warning ? svg(warningIcon) : null, h('span', {}, title)),
    message ? h('div', {}, message) : null,
  );
  anchor.parentElement!.append(balloon);
  if (warning) {
    anchor.setAttribute('aria-invalid', 'true');
    anchor.focus();
  }

  const dismiss = () => {
    balloon.remove();
    if (warning) anchor.removeAttribute('aria-invalid');
    anchor.removeEventListener('input', dismiss);
    clearTimeout(timer);
    if (dismissCurrent === dismiss) dismissCurrent = null;
  };
  const timer = setTimeout(dismiss, timeoutMs);
  anchor.addEventListener('input', dismiss);
  dismissCurrent = dismiss;
}
