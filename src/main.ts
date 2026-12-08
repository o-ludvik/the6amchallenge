import '@fontsource/libre-franklin/800-italic.css';
import '@fontsource/libre-franklin/700.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/xp.css';
import './styles/banner.css';
import './styles/sheet.css';
import './styles/diploma.css';
import './styles/print.css';

import { h, mnemonic } from './lib/dom';
import { playSound } from './lib/sound';
import { copy } from './content/copy';
import { DIPLOMAS } from './content/diplomas';
import { createBanner } from './components/banner';
import { createFooter } from './components/footer';
import { createMonthPicker } from './features/schedule/monthPicker';
import { createDiplomaButton } from './features/diploma/diplomaForm';
import * as customSchedule from './features/paid/customSchedule';
import * as streakFreeze from './features/paid/streakFreeze';
import { createGiftButton } from './features/gift/gift';

const paidButton = (label: string, caption: string, open: () => void) =>
  h(
    'div',
    { class: 'action' },
    h(
      'button',
      {
        type: 'button',
        class: 'btn98 btn98--page',
        accesskey: label.charAt(0).toLowerCase(),
        onclick: open,
      },
      mnemonic(label),
    ),
    h('p', { class: 'action__caption' }, caption),
  );

const app = document.getElementById('app')!;
app.replaceChildren(
  createBanner(),
  h('div', { class: 'separator', role: 'presentation' }),
  h(
    'main',
    { class: 'content' },
    h('p', { class: 'intro' }, copy.intro),
    h(
      'div',
      { class: 'actions' },
      h('div', { class: 'action' }, createMonthPicker()),
      paidButton(copy.customButton, copy.customCaption, customSchedule.open),
      paidButton(copy.freezeButton, copy.freezeCaption, streakFreeze.open),
    ),
    h('div', { class: 'actions actions--diploma' }, ...DIPLOMAS.map(createDiplomaButton)),
    h('div', { class: 'actions actions--gift' }, createGiftButton()),
  ),
  createFooter(new Date()),
);

// Soft tick on any button press.
document.addEventListener('click', (e) => {
  if ((e.target as Element).closest('button')) playSound('tick');
});
