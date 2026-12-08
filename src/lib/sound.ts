export type SoundName = 'tick' | 'pop' | 'chime' | 'ding' | 'fanfare' | 'bonk' | 'gift' | 'restore';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let echo: AudioNode | null = null;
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
  opts: { glideTo?: number; peak?: number; out?: AudioNode } = {},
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
  osc.connect(gain).connect(opts.out ?? master!);
  osc.start(start);
  osc.stop(start + dur + 0.02);
}

/** A short feedback delay: dry + echoes into master. Built once. */
function reverb(c: AudioContext): AudioNode {
  if (!echo) {
    const input = c.createGain();
    const delay = c.createDelay();
    const feedback = c.createGain();
    const wet = c.createGain();
    delay.delayTime.value = 0.11;
    feedback.gain.value = 0.35;
    wet.gain.value = 0.5;
    input.connect(master!);
    input.connect(delay).connect(feedback).connect(delay);
    delay.connect(wet).connect(master!);
    echo = input;
  }
  return echo;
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
  // Whoosh (filtered noise sweep) then a low thump at +0.35 s: call it 350 ms before a climax.
  restore: (c) => {
    const t = c.currentTime;
    const noise = c.createBuffer(1, Math.floor(c.sampleRate * 0.4), c.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = noise;
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.2;
    filter.frequency.setValueAtTime(300, t);
    filter.frequency.exponentialRampToValueAtTime(3200, t + 0.35);
    const gain = c.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.9, t + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    src.connect(filter).connect(gain).connect(master!);
    src.start(t);
    src.stop(t + 0.42);
    tone(c, 'sine', 95, 0.35, 0.3, { glideTo: 40, peak: 1 });
  },
  gift: (c) => {
    const out = reverb(c);
    [783.99, 987.77, 1174.66, 1567.98].forEach((f, i) =>
      tone(c, 'triangle', f, i * 0.07, 0.12, { out }),
    );
    tone(c, 'triangle', 1567.98, 0.28, 0.4, { out, peak: 0.8 });
    tone(c, 'triangle', 1975.53, 0.28, 0.4, { out, peak: 0.6 });
  },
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
