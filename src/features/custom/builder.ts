import { h } from '../../lib/dom';
import { capitalize, getMonthOptions, getScheduleDays } from '../../lib/dates';
import { pickRandom } from '../../lib/random';
import { printDocument, setPrintable, type Orientation } from '../../lib/print';
import { openModal } from '../../components/modal';
import { openMenu, closeMenu, isMenuOpen } from '../../components/contextMenu';
import { createDocPreview } from '../../components/docPreview';
import { calendarIcon } from '../../components/icons';
import { copy } from '../../content/copy';
import { QUOTES } from '../../content/quotes';
import { SITE_DOMAIN } from '../../content/config';
import { createCustomSheet } from './customSheet';
import { layoutColumns, rowHeight, type Column, type ColumnType } from './layout';

const c = copy.custom;
const TYPES: ColumnType[] = ['check', 'text', 'mood'];
type Part = 'name' | 'up' | 'down' | 'remove';

let seq = 0;
const newColumn = (type: ColumnType, name: string): Column => ({ id: `c${++seq}`, type, name });
const defaults = (): Column[] => [newColumn('check', copy.schedule.colCheck)];

/** Builder on the left, live A4 preview on the right. Nothing is persisted: closing resets it. */
export function openCustomSchedule(): void {
  const months = getMonthOptions(new Date());
  const quote = pickRandom(QUOTES);
  const state = { month: 0, orientation: 'portrait' as Orientation, columns: defaults() };

  // Month + orientation
  const monthSelect = h(
    'select',
    { id: 'cs-month' },
    ...months.map((m, i) => h('option', { value: String(i) }, capitalize(m.label))),
  );
  monthSelect.addEventListener('change', () => {
    state.month = Number(monthSelect.value);
    renderSheet();
  });
  const radios = (['portrait', 'landscape'] as Orientation[]).map((value) => {
    const input = h('input', { type: 'radio', name: 'cs-orientation', id: `cs-o-${value}`, value });
    input.checked = value === state.orientation;
    input.addEventListener('change', () => {
      state.orientation = value;
      renderSheet();
    });
    return input;
  });

  // Column list
  const list = h('ul', { class: 'cs__list', 'aria-labelledby': 'cs-cols-label' });
  const live = h('div', { class: 'sr-only', 'aria-live': 'polite' });
  const warning = h('p', { class: 'cs__warning', role: 'status' });
  const announce = (msg: string) => {
    live.textContent = msg;
  };

  function focusPart(id: string, part: Part) {
    const row = list.querySelector(`[data-id="${id}"]`);
    const el = row?.querySelector<HTMLButtonElement | HTMLInputElement>(`[data-part="${part}"]`);
    (el && !el.disabled ? el : row?.querySelector<HTMLInputElement>('[data-part="name"]'))?.focus();
  }

  function move(from: number, to: number, focus?: Part) {
    const [col] = state.columns.splice(from, 1);
    state.columns.splice(to, 0, col);
    renderList();
    if (focus) focusPart(col.id, focus);
    renderSheet();
    announce(c.moved(col.name, to + 1));
  }

  function remove(i: number) {
    const [col] = state.columns.splice(i, 1);
    renderList();
    const next = state.columns[Math.min(i, state.columns.length - 1)];
    if (next) focusPart(next.id, 'name');
    else addBtn.focus();
    renderSheet();
    announce(c.removed(col.name));
  }

  function add(type: ColumnType, name: string = c.defaultNames[type]) {
    const col = newColumn(type, name);
    state.columns.push(col);
    renderList();
    const input = list.querySelector<HTMLInputElement>(`[data-id="${col.id}"] [data-part="name"]`)!;
    input.focus();
    input.select();
    renderSheet();
    announce(c.added(name));
  }

  // Document-level listeners: moving the row in the DOM would drop a pointer capture.
  function startDrag(e: PointerEvent, li: HTMLElement, col: Column) {
    e.preventDefault();
    li.classList.add('is-dragging');
    const onMove = (ev: PointerEvent) => {
      const others = Array.from(list.children).filter((x) => x !== li);
      const before = others.find((s) => {
        const r = s.getBoundingClientRect();
        return ev.clientY < r.top + r.height / 2;
      });
      if (before) {
        if (li.nextElementSibling !== before) list.insertBefore(li, before);
      } else if (list.lastElementChild !== li) list.append(li);
    };
    const onUp = () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onUp);
      li.classList.remove('is-dragging');
      const from = state.columns.indexOf(col);
      const to = Array.from(list.children).indexOf(li);
      if (from !== to) move(from, to);
    };
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointercancel', onUp);
  }

  function row(col: Column, i: number): HTMLElement {
    const name = h('input', {
      type: 'text',
      maxlength: 30,
      'aria-label': c.nameAria(i + 1),
      'data-part': 'name',
    });
    name.value = col.name;
    name.addEventListener('input', () => {
      col.name = name.value;
      renderSheet();
    });
    const btn = (part: Part, label: string, text: string, disabled: boolean, fn: () => void) => {
      const b = h(
        'button',
        {
          type: 'button',
          class: 'btn btn--tiny',
          'aria-label': label,
          title: label,
          'data-part': part,
          disabled,
        },
        text,
      );
      b.addEventListener('click', fn);
      return b;
    };
    const handle = h('span', { class: 'cs__handle', 'aria-hidden': 'true', title: c.drag }, '⋮⋮');
    const li = h(
      'li',
      { class: 'cs__item', 'data-id': col.id },
      handle,
      h(
        'span',
        {
          class: 'cs__glyph',
          role: 'img',
          'aria-label': c.types[col.type],
          title: c.types[col.type],
        },
        c.glyphs[col.type],
      ),
      name,
      btn('up', c.up, '▲', i === 0, () => move(i, i - 1, 'up')),
      btn('down', c.down, '▼', i === state.columns.length - 1, () => move(i, i + 1, 'down')),
      btn('remove', c.remove, '✕', false, () => remove(i)),
    );
    handle.addEventListener('pointerdown', (e) => startDrag(e, li, col));
    return li;
  }

  function renderList() {
    list.replaceChildren(...state.columns.map(row));
    if (!state.columns.length) list.append(h('li', { class: 'cs__empty' }, c.noColumns));
  }

  // Add column menu + ideas + reset
  const addBtn = h(
    'button',
    { type: 'button', class: 'btn', 'aria-haspopup': 'menu', 'aria-expanded': 'false' },
    c.add,
  );
  addBtn.addEventListener('click', () =>
    isMenuOpen()
      ? closeMenu()
      : openMenu({
          anchor: addBtn,
          items: TYPES.map((t) => ({
            label: c.types[t],
            glyph: c.glyphs[t],
            onSelect: () => add(t),
          })),
        }),
  );
  const ideas = h(
    'p',
    { class: 'cs__ideas' },
    `${c.ideasLabel} `,
    ...c.ideas.flatMap((idea, i) => {
      const b = h('button', { type: 'button', class: 'cs__idea' }, idea);
      b.addEventListener('click', () => add('check', idea));
      return i ? [' · ', b] : [b];
    }),
  );
  const resetBtn = h('button', { type: 'button', class: 'btn' }, c.reset);
  resetBtn.addEventListener('click', () => {
    state.columns = defaults();
    state.orientation = 'portrait';
    radios.forEach((r) => (r.checked = r.value === 'portrait'));
    renderList();
    renderSheet();
  });

  const panel = h(
    'div',
    { class: 'cs__panel' },
    h('div', { class: 'field' }, h('label', { for: monthSelect.id }, c.month), monthSelect),
    h(
      'fieldset',
      { class: 'cs__fieldset' },
      h('legend', {}, c.orientation),
      ...radios.map((r) =>
        h(
          'span',
          { class: 'cs__radio' },
          r,
          h('label', { for: r.id }, r.value === 'portrait' ? c.portrait : c.landscape),
        ),
      ),
    ),
    h('div', { class: 'cs__label', id: 'cs-cols-label' }, c.columns),
    h('p', { class: 'cs__note' }, c.dayFixed),
    list,
    warning,
    h('div', { class: 'cs__add' }, addBtn),
    ideas,
    h('div', { class: 'cs__reset' }, resetBtn),
    h('p', { class: 'cs__note' }, c.nothingStored),
    live,
  );

  // Preview + fit check
  const previewHost = h('div', { class: 'cs__preview' });
  let preview: ReturnType<typeof createDocPreview> | null = null;
  let sheet: HTMLElement | null = null;
  let printBtn: HTMLButtonElement | null = null;

  function renderSheet() {
    const m = months[state.month];
    const days = getScheduleDays(m.year, m.monthIndex, new Date());
    sheet = createCustomSheet({
      monthLabel: capitalize(m.label),
      days,
      quote,
      domain: SITE_DOMAIN,
      columns: state.columns,
      orientation: state.orientation,
    });
    preview?.stop();
    preview = createDocPreview(sheet);
    previewHost.replaceChildren(preview.el);
    if (previewHost.isConnected) preview.start();

    const fitsLandscape = layoutColumns(state.columns, 'landscape').fits;
    const lay = layoutColumns(state.columns, state.orientation);
    const portrait = state.orientation === 'portrait';
    let msg = '';
    if (!fitsLandscape) msg = c.tooWideLandscape;
    else if (!lay.fits) msg = c.tooWidePortrait;
    else if (rowHeight(state.orientation, lay.headerHeightMm, days.length).tooSmall)
      msg = portrait ? c.rowsTooSmallPortrait : c.rowsTooSmallLandscape;
    warning.textContent = msg;
    warning.hidden = !msg;
    if (printBtn) printBtn.disabled = Boolean(msg);
    setPrintable(msg ? null : sheet, state.orientation);
  }

  renderList();
  const modal = openModal({
    title: c.title,
    icon: calendarIcon(16),
    size: 'document',
    body: h('div', { class: 'cs' }, panel, previewHost),
    initialFocus: monthSelect,
    buttons: [
      {
        label: copy.print,
        primary: true,
        onClick: () => {
          if (sheet) void printDocument(sheet, state.orientation);
        },
      },
      { label: copy.close, onClick: () => modal.close() },
    ],
    onClose: () => {
      preview?.stop();
      setPrintable(null);
    },
  });
  modal.dialog.classList.add('window--builder');
  printBtn = modal.buttons[0];
  renderSheet();
}
