import { h, svg } from '../../lib/dom';
import { parseLocalDate, startOfDay, toDateInputValue } from '../../lib/dates';
import { normalizeName } from '../../lib/text';
import { playSound } from '../../lib/sound';
import { printDocument, setPrintable } from '../../lib/print';
import { openModal } from '../../components/modal';
import { showBalloon } from '../../components/balloon';
import { createDocPreview } from '../../components/docPreview';
import { trophyIcon } from '../../components/icons';
import { copy } from '../../content/copy';
import type { DiplomaDefinition } from '../../content/diplomas';
import { createDiplomaDocument, fitName } from './diplomaDocument';

let fontsLoading: Promise<unknown> | null = null;
const loadDiplomaFonts = () =>
  (fontsLoading ??= Promise.all([
    import('@fontsource/unifrakturmaguntia/400.css'),
    import('@fontsource/pinyon-script/400.css'),
    import('@fontsource/eb-garamond/400.css'),
    import('@fontsource/eb-garamond/400-italic.css'),
    import('@fontsource/eb-garamond/600.css'),
  ]).catch(() => undefined));

interface Values {
  name: string;
  date: string;
}

function openForm(def: DiplomaDefinition, values?: Values): void {
  void loadDiplomaFonts();
  const today = toDateInputValue(new Date());
  const formId = `diploma-form-${def.id}`;
  const nameInput = h('input', {
    type: 'text',
    id: `${formId}-name`,
    maxlength: 40,
    autocomplete: 'nickname',
    required: true,
  });
  nameInput.value = values?.name ?? '';
  const dateInput = h('input', { type: 'date', id: `${formId}-date`, max: today, required: true });
  dateInput.value = values?.date ?? today;

  const field = (label: string, input: HTMLInputElement) =>
    h('div', { class: 'field' }, h('label', { for: input.id }, label), input);

  const form = h(
    'form',
    { id: formId, class: 'diploma-form', novalidate: true },
    h('p', {}, copy.diploma.intro),
    field(copy.diploma.nameLabel, nameInput),
    field(copy.diploma.dateLabel, dateInput),
  );

  const fail = (input: HTMLInputElement, title: string, msg: string) => {
    playSound('bonk');
    showBalloon(input, title, msg);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = normalizeName(nameInput.value);
    const date = parseLocalDate(dateInput.value);
    if (!name) return fail(nameInput, copy.diploma.errNameTitle, copy.diploma.errName);
    if (!date) return fail(dateInput, copy.diploma.errDateTitle, copy.diploma.errDate);
    if (date > startOfDay(new Date())) {
      return fail(dateInput, copy.diploma.errFutureTitle, copy.diploma.errFuture);
    }
    playSound('fanfare');
    void openDiploma(def, { name, date: dateInput.value }, date);
  });

  const modal = openModal({
    title: def.formTitle,
    icon: trophyIcon(16),
    body: form,
    initialFocus: nameInput,
    buttons: [
      { label: copy.diploma.create, primary: true, form: formId },
      { label: copy.cancel, onClick: () => modal.close() },
    ],
  });
  modal.dialog.classList.add('window--form');
}

async function openDiploma(def: DiplomaDefinition, values: Values, date: Date): Promise<void> {
  const diploma = createDiplomaDocument(def, values.name, date);
  const preview = createDocPreview(diploma);
  const modal = openModal({
    title: copy.diploma.modalTitle,
    icon: trophyIcon(16),
    size: 'document',
    body: preview.el,
    buttons: [
      { label: copy.print, primary: true, onClick: () => void printDocument(diploma, 'landscape') },
      { label: copy.diploma.edit, onClick: () => openForm(def, values) },
      { label: copy.close, onClick: () => modal.close() },
    ],
    onClose: () => {
      preview.stop();
      setPrintable(null);
    },
  });
  setPrintable(diploma, 'landscape');
  preview.start();
  await loadDiplomaFonts();
  await document.fonts.load('44pt "Pinyon Script"', values.name).catch(() => undefined);
  fitName(diploma);
}

export function createDiplomaButton(def: DiplomaDefinition): HTMLElement {
  const button = h('button', { type: 'button', class: 'btn-showpiece' }, def.buttonLabel);
  button.addEventListener('click', () => openForm(def));
  return h(
    'div',
    { class: 'showpiece' },
    h(
      'span',
      { class: 'showpiece__trophy', 'aria-hidden': 'true' },
      svg(trophyIcon(44)),
      h('span', { class: 'showpiece__sparkle' }),
    ),
    button,
  );
}
