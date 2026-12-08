import { h, svg } from '../lib/dom';
import { playSound } from '../lib/sound';
import { copy, SITE_TITLE } from '../content/copy';
import { infoIcon } from './icons';
import { openModal } from './modal';

export function showMessageBox(message: string, { heading = '', sound = true } = {}): void {
  if (sound) playSound('ding');
  const handle = openModal({
    title: SITE_TITLE,
    body: h(
      'div',
      { class: 'msgbox' },
      svg(infoIcon),
      h('div', {}, heading ? h('p', {}, h('strong', {}, heading)) : null, h('p', {}, message)),
    ),
    buttons: [{ label: copy.ok, primary: true, onClick: () => handle.close() }],
  });
  handle.dialog.classList.add('window--msgbox');
}
