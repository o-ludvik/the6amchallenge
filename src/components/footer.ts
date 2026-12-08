import { h, svg } from '../lib/dom';
import { isMuted, setMuted } from '../lib/sound';
import { copy } from '../content/copy';
import { CONTACT_EMAIL } from '../content/config';
import { speakerIcon } from './icons';

export function createFooter(now: Date): HTMLElement {
  const toggle = h('button', { type: 'button', class: 'btn98 btn98--small footer__sound' });
  const render = () => {
    const on = !isMuted();
    toggle.setAttribute('aria-pressed', String(on));
    toggle.replaceChildren(svg(speakerIcon(on)), on ? copy.footer.soundOn : copy.footer.soundOff);
  };
  toggle.addEventListener('click', () => {
    setMuted(!isMuted());
    render();
  });
  render();

  return h(
    'footer',
    { class: 'footer' },
    h('p', {}, copy.footer.line1(now.getFullYear())),
    h('p', {}, copy.footer.line2),
    h(
      'p',
      { class: 'footer__row' },
      `${copy.footer.contact} `,
      h('a', { href: `mailto:${CONTACT_EMAIL}` }, CONTACT_EMAIL),
      ' · ',
      h('a', { class: 'footer__legal', href: '/informace/' }, copy.footer.legal),
      ' · ',
      toggle,
    ),
  );
}
