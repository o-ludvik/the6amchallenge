import { h, svg } from '../lib/dom';
import { playSound } from '../lib/sound';

export interface MenuItem {
  label: string;
  hint?: string;
  icon?: string; // static SVG markup
  onSelect: () => void;
}

let closeCurrent: (() => void) | null = null;

export const closeMenu = (): void => closeCurrent?.();

export function openMenu({ anchor, items }: { anchor: HTMLElement; items: MenuItem[] }): void {
  closeMenu();

  const buttons = items.map((item) =>
    h(
      'li',
      { role: 'none' },
      h(
        'button',
        { type: 'button', role: 'menuitem', tabindex: '-1', class: 'menu__item' },
        h('span', { class: 'menu__icon' }, item.icon ? svg(item.icon) : null),
        h('span', { class: 'menu__label' }, item.label),
        item.hint ? h('span', { class: 'menu__hint' }, item.hint) : null,
      ),
    ),
  );
  const menu = h('ul', { class: 'menu', role: 'menu' }, ...buttons);
  if (anchor.id) menu.setAttribute('aria-labelledby', anchor.id);
  const itemEls = buttons.map((li) => li.firstElementChild as HTMLButtonElement);

  document.body.append(menu);
  anchor.setAttribute('aria-expanded', 'true');

  // Position under the anchor (left edges aligned), flip above if no room.
  const a = anchor.getBoundingClientRect();
  const m = menu.getBoundingClientRect();
  const below = a.bottom + 2;
  const top =
    below + m.height > window.innerHeight && a.top - m.height - 2 > 0
      ? a.top - m.height - 2
      : below;
  menu.style.top = `${top}px`;
  menu.style.left = `${Math.max(4, Math.min(a.left, window.innerWidth - m.width - 4))}px`;

  const focusAt = (i: number) => itemEls[(i + itemEls.length) % itemEls.length].focus();
  const close = (restoreFocus = false) => {
    menu.remove();
    anchor.setAttribute('aria-expanded', 'false');
    document.removeEventListener('pointerdown', onOutside, true);
    window.removeEventListener('resize', onDismiss);
    window.removeEventListener('scroll', onDismiss, true);
    closeCurrent = null;
    if (restoreFocus) anchor.focus();
  };
  const onDismiss = () => close();
  const onOutside = (e: Event) => {
    if (!menu.contains(e.target as Node) && !anchor.contains(e.target as Node)) close();
  };

  itemEls.forEach((el, i) => {
    el.addEventListener('click', () => {
      close(true); // focus back on the anchor, so the next modal returns there
      items[i].onSelect();
    });
  });

  menu.addEventListener('keydown', (e) => {
    const i = itemEls.indexOf(document.activeElement as HTMLButtonElement);
    const keys: Record<string, () => void> = {
      ArrowDown: () => focusAt(i + 1),
      ArrowUp: () => focusAt(i - 1),
      Home: () => focusAt(0),
      End: () => focusAt(-1),
      Escape: () => close(true),
    };
    if (e.key === 'Tab') return close(true); // Tab then moves on from the anchor
    const action = keys[e.key];
    if (action) {
      e.preventDefault();
      action();
    }
  });

  document.addEventListener('pointerdown', onOutside, true);
  window.addEventListener('resize', onDismiss);
  window.addEventListener('scroll', onDismiss, true);
  closeCurrent = close;

  playSound('pop');
  focusAt(0);
}

export const isMenuOpen = (): boolean => closeCurrent !== null;
