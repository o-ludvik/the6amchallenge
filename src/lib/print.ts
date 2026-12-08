export type Orientation = 'portrait' | 'landscape';

let printable: { el: HTMLElement; orientation: Orientation } | null = null;

const root = (): HTMLElement => document.getElementById('print-root')!;

/** Register the document that Ctrl/Cmd+P should print while a document modal is open. */
export function setPrintable(el: HTMLElement | null, orientation: Orientation = 'portrait'): void {
  printable = el ? { el, orientation } : null;
}

/** Clone the full-size paper into #print-root, with unique ids so SVG url(#…) refs resolve. */
function fill(el: HTMLElement, orientation: Orientation): void {
  const clone = el.cloneNode(true) as HTMLElement;
  clone.style.transform = '';
  for (const node of clone.querySelectorAll('[id]')) node.id += '-p';
  for (const node of clone.querySelectorAll('*')) {
    for (const attr of Array.from(node.attributes)) {
      if (attr.value.includes('url(#')) {
        node.setAttribute(attr.name, attr.value.replace(/url\(#([^)]+)\)/g, 'url(#$1-p)'));
      } else if (attr.name.endsWith('href') && attr.value.startsWith('#')) {
        node.setAttribute(attr.name, `${attr.value}-p`);
      }
    }
  }
  root().replaceChildren(clone);

  let style = document.getElementById('page-size');
  if (!style) {
    style = document.createElement('style');
    style.id = 'page-size';
    document.head.append(style);
  }
  style.textContent = `@page { size: A4 ${orientation}; margin: 0; }`;
  document.documentElement.classList.add('is-printing');
}

function clear(): void {
  root().replaceChildren();
  document.documentElement.classList.remove('is-printing');
}

export async function printDocument(el: HTMLElement, orientation: Orientation): Promise<void> {
  fill(el, orientation);
  await new Promise(requestAnimationFrame);
  await document.fonts.ready;
  window.print();
}

window.addEventListener('beforeprint', () => {
  if (printable && !root().hasChildNodes()) fill(printable.el, printable.orientation);
});
window.addEventListener('afterprint', clear);
