import { h } from '../../lib/dom';
import { buildSpayd } from '../../lib/spayd';
import { playSound } from '../../lib/sound';
import { launchFireworks, originOf } from '../../lib/fireworks';
import { openModal } from '../../components/modal';
import { showMessageBox } from '../../components/messageBox';
import { showBalloon } from '../../components/balloon';
import { giftIcon } from '../../components/icons';
import { copy } from '../../content/copy';
import { GIFT, formatCzk } from '../../content/config';

const g = copy.gift;

/** In memory only: once a gift was sent this visit, features skip the question. */
let giftSent = false;

export const SPAYD = buildSpayd({ iban: GIFT.iban, amount: GIFT.amountCzk, message: GIFT.message });

// The QR library is loaded on demand; the image is a PNG data URL so phones can long-press save it.
let qrPromise: Promise<string> | null = null;
const qrImage = () =>
  (qrPromise ??= import('qrcode').then((QR) =>
    QR.toDataURL(SPAYD, { errorCorrectionLevel: 'M', margin: 4, width: 440 }),
  ));

function copyIban(button: HTMLButtonElement, ibanEl: HTMLElement): void {
  const fallback = () => {
    getSelection()?.selectAllChildren(ibanEl);
    showBalloon(button, g.copyManual, '', { warning: false, timeoutMs: 3000 });
  };
  if (!navigator.clipboard) return fallback();
  navigator.clipboard
    .writeText(GIFT.iban)
    .then(() => showBalloon(button, g.copied, '', { warning: false, timeoutMs: 2000 }))
    .catch(fallback);
}

export interface GiftQrOptions {
  cancelLabel: string;
  onSent: () => void;
  /** Defaults to just closing the window. */
  onCancel?: () => void;
}

export async function openGiftQr({ cancelLabel, onSent, onCancel }: GiftQrOptions): Promise<void> {
  const src = await qrImage();
  const ibanEl = h('span', { class: 'gift__iban' }, GIFT.ibanDisplay);
  const copyBtn = h('button', { type: 'button', class: 'btn btn--tiny' }, g.copyIban);
  copyBtn.addEventListener('click', () => copyIban(copyBtn, ibanEl));

  const body = h(
    'div',
    { class: 'gift' },
    h(
      'div',
      { class: 'gift__panel' },
      h('img', { class: 'gift__qr', src, alt: g.qrAlt, width: 220, height: 220 }),
      h('div', { class: 'gift__qr-label' }, g.qrLabel),
      h(
        'dl',
        { class: 'gift__details' },
        h('dt', {}, g.iban),
        h('dd', {}, ibanEl, ' ', h('span', { class: 'gift__copy' }, copyBtn)),
        h('dt', {}, g.amount),
        h('dd', {}, formatCzk(GIFT.amountCzk)),
        h('dt', {}, g.message),
        h('dd', {}, GIFT.message),
      ),
    ),
    h(
      'div',
      { class: 'gift__text' },
      h('p', {}, g.scan),
      h('p', { class: 'gift__mobile-hint' }, g.mobileHint),
    ),
  );

  let done = false;
  const modal = openModal({
    title: g.qrTitle,
    icon: giftIcon(16),
    size: 'medium',
    body,
    buttons: [
      {
        label: g.sent,
        primary: true,
        onClick: (e) => {
          if (done) return;
          done = true;
          giftSent = true;
          playSound('gift');
          launchFireworks(...originOf(e, e.currentTarget as HTMLElement));
          setTimeout(onSent, 600);
        },
      },
      { label: cancelLabel, onClick: () => (onCancel ? onCancel() : modal.close()) },
    ],
  });
}

/** Step 1 for the free features: ask about a voluntary gift. Both answers open the feature. */
export function askForGift(featureName: string, openFeature: () => void): void {
  if (giftSent) return openFeature();
  void qrImage(); // warm up so step 2 opens instantly

  openModal({
    title: g.questionTitle,
    icon: giftIcon(16),
    body: h(
      'div',
      { class: 'gift-question' },
      h('p', {}, h('strong', {}, g.isFree(featureName))),
      h('p', {}, g.question),
    ),
    buttons: [
      {
        label: g.yes,
        primary: true,
        onClick: () =>
          void openGiftQr({
            cancelLabel: g.cancelInFlow,
            onSent: openFeature,
            onCancel: openFeature,
          }),
      },
      {
        label: g.no,
        onClick: () => {
          playSound('chime');
          openFeature();
        },
      },
    ],
  });
}

/** Standalone "Poslat dar" button with its caption. */
export function createGiftButton(): HTMLElement {
  const button = h('button', { type: 'button', class: 'btn98 btn98--page' }, copy.giftButton);
  button.addEventListener(
    'click',
    () =>
      void openGiftQr({
        cancelLabel: copy.close,
        onSent: () => showMessageBox(g.thanksText, { heading: g.thanksTitle, sound: false }),
      }),
  );
  return h(
    'div',
    { class: 'action action--gift' },
    button,
    h('p', { class: 'action__caption' }, copy.giftCaption),
  );
}
