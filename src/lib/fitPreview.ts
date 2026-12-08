/**
 * Scale a real-size paper element into its preview container.
 * Structure: container > stage > paper. Returns a disconnect function.
 */
export function fitPreview(container: HTMLElement, stage: HTMLElement, paper: HTMLElement) {
  const update = () => {
    const pad = 32;
    const w = paper.offsetWidth;
    const h = paper.offsetHeight;
    if (!w || !h) return;
    const s = Math.min((container.clientWidth - pad) / w, (container.clientHeight - pad) / h, 1);
    paper.style.transform = `scale(${s})`;
    stage.style.width = `${w * s}px`;
    stage.style.height = `${h * s}px`;
  };
  const ro = new ResizeObserver(update);
  ro.observe(container);
  update();
  return () => ro.disconnect();
}
