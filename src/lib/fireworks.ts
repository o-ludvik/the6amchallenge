// Canvas fireworks in the top layer (a manual popover), so they play above modal dialogs.

const COLORS = ['#0058EE', '#3A93FF', '#5FBF3F', '#F6D365', '#FF7A00', '#FFFFFF'];
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  color: string;
}

/** Re-enter the top layer so a later dialog doesn't cover us. */
function keepOnTop(el: HTMLElement): () => void {
  const raise = () => {
    if (!el.isConnected || !el.showPopover) return;
    el.hidePopover();
    el.showPopover();
  };
  document.addEventListener('modal-open', raise);
  return () => document.removeEventListener('modal-open', raise);
}

function staticSparkle(x: number, y: number): void {
  const el = document.createElement('div');
  el.className = 'fx-sparkle';
  el.setAttribute('popover', 'manual');
  el.setAttribute('aria-hidden', 'true');
  el.textContent = '🎉';
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  document.body.append(el);
  el.showPopover?.();
  const stop = keepOnTop(el);
  setTimeout(() => {
    stop();
    el.remove();
  }, 1000);
}

export function launchFireworks(x: number, y: number, rng: () => number = Math.random): void {
  if (reduceMotion()) return staticSparkle(x, y);

  const canvas = document.createElement('canvas');
  canvas.className = 'fx-canvas';
  canvas.setAttribute('popover', 'manual');
  canvas.setAttribute('aria-hidden', 'true');
  const dpr = window.devicePixelRatio || 1;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  document.body.append(canvas);
  canvas.showPopover?.();
  const stop = keepOnTop(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas.remove();
  ctx.scale(dpr, dpr);

  const particles: Particle[] = [];
  const burst = () => {
    const cx = x + (rng() * 80 - 40);
    const cy = y + (rng() * 80 - 40);
    const n = 40 + Math.floor(rng() * 21);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + rng() * 0.3;
      const speed = 2 + rng() * 4;
      const max = 50 + rng() * 30;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        life: max,
        max,
        color: COLORS[Math.floor(rng() * COLORS.length)],
      });
    }
  };
  [0, 150, 300].forEach((ms) => setTimeout(burst, ms));

  const start = performance.now();
  const frame = (now: number) => {
    // Fading trails: erase a little of the previous frame instead of clearing it.
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, 0, innerWidth, innerHeight);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of particles) {
      if (p.life <= 0) continue;
      p.vx *= 0.97;
      p.vy = p.vy * 0.97 + 0.09;
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      ctx.globalAlpha = (p.life / p.max) * (0.6 + rng() * 0.4); // twinkle
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    const alive = particles.some((p) => p.life > 0);
    if (alive || now - start < 400) requestAnimationFrame(frame);
    else {
      stop();
      canvas.remove();
    }
  };
  requestAnimationFrame(frame);
}

/** Click position, or the element's centre when the click came from the keyboard. */
export function originOf(e: MouseEvent | undefined, el: HTMLElement): [number, number] {
  if (e && e.detail > 0) return [e.clientX, e.clientY];
  const r = el.getBoundingClientRect();
  return [r.left + r.width / 2, r.top + r.height / 2];
}
