import { h, mnemonic } from '../../lib/dom';
import { capitalize, getMonthOptions, getScheduleDays, type MonthOption } from '../../lib/dates';
import { pickRandom } from '../../lib/random';
import { playSound } from '../../lib/sound';
import { printDocument, setPrintable } from '../../lib/print';
import { openMenu, closeMenu, isMenuOpen } from '../../components/contextMenu';
import { openModal } from '../../components/modal';
import { createDocPreview } from '../../components/docPreview';
import { calendarIcon } from '../../components/icons';
import { copy } from '../../content/copy';
import { QUOTES } from '../../content/quotes';
import { SITE_DOMAIN } from '../../content/config';
import { createScheduleSheet } from './scheduleSheet';

function openSchedule(month: MonthOption): void {
  const now = new Date();
  const sheet = createScheduleSheet({
    monthLabel: capitalize(month.label),
    days: getScheduleDays(month.year, month.monthIndex, now),
    quote: pickRandom(QUOTES),
    domain: SITE_DOMAIN,
  });
  const preview = createDocPreview(sheet, copy.schedule.printTip);
  playSound('chime');
  const modal = openModal({
    title: copy.schedule.modalTitle(month.label),
    icon: calendarIcon(16),
    size: 'document',
    body: preview.el,
    buttons: [
      { label: copy.print, primary: true, onClick: () => void printDocument(sheet, 'portrait') },
      { label: copy.close, onClick: () => modal.close() },
    ],
    onClose: () => {
      preview.stop();
      setPrintable(null);
    },
  });
  preview.start();
  setPrintable(sheet, 'portrait');
}

export function createMonthPicker(): HTMLButtonElement {
  const button = h(
    'button',
    {
      type: 'button',
      id: 'preset-schedule',
      class: 'btn98 btn98--page',
      accesskey: copy.presetButton.charAt(0).toLowerCase(),
      'aria-haspopup': 'menu',
      'aria-expanded': 'false',
    },
    mnemonic(copy.presetButton),
    h('span', { class: 'btn__arrow', 'aria-hidden': 'true' }, '▼'),
  );

  const show = () =>
    openMenu({
      anchor: button,
      items: getMonthOptions(new Date()).map((m) => ({
        label: capitalize(m.label),
        separatorAfter: m.isCurrent,
        hint: m.isCurrent ? copy.menuFromToday : undefined,
        icon: m.isCurrent ? calendarIcon(16) : undefined,
        onSelect: () => openSchedule(m),
      })),
    });

  button.addEventListener('click', () => (isMenuOpen() ? closeMenu() : show()));
  button.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      show();
    }
  });
  return button;
}
