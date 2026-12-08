import { h, svg } from '../lib/dom';
import { copy } from '../content/copy';

export interface ModalButton {
  label: string;
  primary?: boolean;
  /** Submit a form by id (native implicit submission with Enter). */
  form?: string;
  onClick?: (e: MouseEvent) => void;
}

export interface ModalOptions {
  title: string;
  icon?: string;
  body: Node;
  buttons: ModalButton[];
  size?: 'small' | 'medium' | 'document' | 'freeze';
  /** Element to focus after opening; defaults to the primary button. */
  initialFocus?: HTMLElement;
  onClose?: () => void;
}

export interface ModalHandle {
  dialog: HTMLDialogElement;
  buttons: HTMLButtonElement[];
  close: () => void;
}

let current: { close: () => void; returnTo: HTMLElement | null } | null = null;

export function openModal(opts: ModalOptions): ModalHandle {
  // Only one modal at a time; a replacement keeps the original opener for focus return.
  const returnTo = current ? current.returnTo : (document.activeElement as HTMLElement | null);
  if (current) {
    const prev = current;
    current = null;
    prev.returnTo = null;
    prev.close();
  }

  const titleId = `modal-title-${Math.random().toString(36).slice(2, 8)}`;
  const buttons = opts.buttons.map((b) =>
    h(
      'button',
      {
        type: b.form ? 'submit' : 'button',
        form: b.form,
        class: b.primary ? 'btn btn--default' : 'btn',
        onclick: b.onClick ? (e: Event) => b.onClick!(e as MouseEvent) : undefined,
      },
      b.label,
    ),
  );

  const closeBtn = h('button', {
    type: 'button',
    class: 'title-bar__close',
    'aria-label': copy.closeAria,
  });

  const dialog = h(
    'dialog',
    { class: `window window--${opts.size ?? 'small'}`, 'aria-labelledby': titleId },
    h(
      'div',
      { class: 'title-bar' },
      h(
        'div',
        { class: 'title-bar__text', id: titleId },
        opts.icon ? svg(opts.icon) : null,
        h('span', {}, opts.title),
      ),
      closeBtn,
    ),
    h('div', { class: 'window__body' }, opts.body),
    h('div', { class: 'window__footer' }, ...buttons),
  );

  const state = { returnTo, close: () => {} };
  const close = () => {
    if (!dialog.isConnected) return;
    dialog.close();
    dialog.remove();
    if (current === state) current = null;
    if (!current) document.documentElement.classList.remove('has-modal');
    opts.onClose?.();
    state.returnTo?.focus();
  };
  state.close = close;
  current = state;

  closeBtn.addEventListener('click', close);
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });

  document.body.append(dialog);
  document.documentElement.classList.add('has-modal');
  dialog.showModal();
  document.dispatchEvent(new Event('modal-open'));
  const primary = buttons[opts.buttons.findIndex((b) => b.primary)];
  (opts.initialFocus ?? primary ?? closeBtn).focus();

  return { dialog, buttons, close };
}
