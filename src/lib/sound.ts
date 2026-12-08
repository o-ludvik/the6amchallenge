export type SoundName = 'tick' | 'pop' | 'chime' | 'ding' | 'fanfare' | 'bonk';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let muted = false;

export const setMuted = (value: boolean): void => {
  muted = value;
};
export const isMuted = (): boolean => muted;

function audio(): AudioContext | null {
  if (!ctx) {
    const AC = window.AudioContext as typeof AudioContext | undefined;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.08;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(
  c: AudioContext,
  type: OscillatorType,
  freq: number,
  at: number,
  dur: number,
  opts: { glideTo?: number; peak?: number } = {},
): void {
  const start = c.currentTime + at;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (opts.glideTo) osc.frequency.exponentialRampToValueAtTime(opts.glideTo, start + dur);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(opts.peak ?? 1, start + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(gain).connect(master!);
  osc.start(start);
  osc.stop(start + dur + 0.02);
}

const SOUNDS: Record<SoundName, (c: AudioContext) => void> = {
  tick: (c) => tone(c, 'square', 1800, 0, 0.012, { peak: 0.35 }),
  pop: (c) => tone(c, 'sine', 600, 0, 0.05, { glideTo: 900 }),
  chime: (c) => {
    tone(c, 'sine', 659.25, 0, 0.22, { peak: 0.8 });
    tone(c, 'sine', 987.77, 0.08, 0.3, { peak: 0.8 });
  },
  ding: (c) => {
    tone(c, 'sine', 880, 0, 0.4);
    tone(c, 'sine', 1320, 0, 0.4, { peak: 0.4 });
  },
  fanfare: (c) => {
    [523.25, 659.25, 783.99].forEach((f, i) => tone(c, 'triangle', f, i * 0.09, 0.12));
    tone(c, 'triangle', 1046.5, 0.27, 0.4);
  },
  bonk: (c) => tone(c, 'sine', 220, 0, 0.12),
};

/** Fails silently: sound is a garnish. */
export function playSound(name: SoundName): void {
  if (muted) return;
  try {
    const c = audio();
    if (c) SOUNDS[name](c);
  } catch {
    /* no audio, no problem */
  }
}
