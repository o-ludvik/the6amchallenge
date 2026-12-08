import { h, svg } from '../lib/dom';
import { warningIcon } from './icons';

let dismissCurrent: (() => void) | null = null;

/** XP validation balloon under a field. The field's parent must be position: relative. */
export function showBalloon(field: HTMLInputElement, title: string, message: string): void {
  dismissCurrent?.();
  const balloon = h(
    'div',
    { class: 'balloon', role: 'alert' },
    h('div', { class: 'balloon__title' }, svg(warningIcon), h('span', {}, title)),
    h('div', {}, message),
  );
  field.parentElement!.append(balloon);
  field.setAttribute('aria-invalid', 'true');
  field.focus();

  const dismiss = () => {
    balloon.remove();
    field.removeAttribute('aria-invalid');
    field.removeEventListener('input', dismiss);
    clearTimeout(timer);
    if (dismissCurrent === dismiss) dismissCurrent = null;
  };
  const timer = setTimeout(dismiss, 6000);
  field.addEventListener('input', dismiss);
  dismissCurrent = dismiss;
}
