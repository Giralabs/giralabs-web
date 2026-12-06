// Generative ambient sound, built with the Web Audio API (no audio files):
// a warm detuned pad that breathes slowly, sparse glassy notes from a
// pentatonic scale, and soft UI ticks on hover. Off unless the visitor asks.

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let fx: GainNode | null = null;
let on = false;
let noteTimer = 0;
const listeners = new Set<(on: boolean) => void>();

function impulse(c: AudioContext, seconds = 3.2, decay = 2.4) {
  const len = c.sampleRate * seconds;
  const buf = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}

function build() {
  ctx = new AudioContext();
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  const reverb = ctx.createConvolver();
  reverb.buffer = impulse(ctx);
  const wet = ctx.createGain();
  wet.gain.value = 0.55;
  reverb.connect(wet).connect(master);

  fx = ctx.createGain();
  fx.gain.value = 1;
  fx.connect(master);
  fx.connect(reverb);

  // Pad: A major-ish cluster, detuned, through a slowly moving lowpass
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 700;
  filter.Q.value = 0.6;
  const padGain = ctx.createGain();
  padGain.gain.value = 0.045;
  filter.connect(padGain).connect(master);
  padGain.connect(reverb);

  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.05;
  const lfoAmt = ctx.createGain();
  lfoAmt.gain.value = 380;
  lfo.connect(lfoAmt).connect(filter.frequency);
  lfo.start();

  [110, 164.81, 220, 277.18, 329.63].forEach((f, i) => {
    for (const det of [-6, 5]) {
      const o = ctx!.createOscillator();
      o.type = i % 2 ? 'triangle' : 'sine';
      o.frequency.value = f;
      o.detune.value = det;
      o.connect(filter);
      o.start();
    }
  });
}

const SCALE = [440, 493.88, 554.37, 659.25, 739.99, 880, 987.77, 1108.73];

function bell(freq: number, vol = 0.05, len = 2.6) {
  if (!ctx || !fx) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  const o2 = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'sine';
  o2.type = 'sine';
  o.frequency.value = freq;
  o2.frequency.value = freq * 2.01;
  const g2 = ctx.createGain();
  g2.gain.value = 0.25;
  o2.connect(g2).connect(g);
  o.connect(g).connect(fx);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.start(t);
  o2.start(t);
  o.stop(t + len + 0.1);
  o2.stop(t + len + 0.1);
}

function scheduleNotes() {
  clearTimeout(noteTimer);
  if (!on) return;
  bell(SCALE[Math.floor(Math.random() * SCALE.length)], 0.035 + Math.random() * 0.03);
  noteTimer = window.setTimeout(scheduleNotes, 1800 + Math.random() * 3800);
}

export function setSound(next: boolean) {
  if (next && !ctx) build();
  if (!ctx || !master) return;
  on = next;
  if (on) ctx.resume();
  const t = ctx.currentTime;
  master.gain.cancelScheduledValues(t);
  master.gain.setValueAtTime(master.gain.value, t);
  master.gain.linearRampToValueAtTime(on ? 0.9 : 0, t + (on ? 2.5 : 0.8));
  if (on) scheduleNotes();
  else clearTimeout(noteTimer);
  try {
    sessionStorage.setItem('gl-sound', on ? '1' : '0');
  } catch {}
  listeners.forEach((l) => l(on));
}

export function isSoundOn() {
  return on;
}

export function onSoundChange(cb: (on: boolean) => void) {
  listeners.add(cb);
}

let lastTick = 0;
export function tick(kind: 'hover' | 'click' = 'hover') {
  if (!on || !ctx) return;
  const now = performance.now();
  if (now - lastTick < 60) return;
  lastTick = now;
  bell(kind === 'click' ? 1318.5 : SCALE[5 + Math.floor(Math.random() * 3)], kind === 'click' ? 0.05 : 0.018, kind === 'click' ? 1.2 : 0.6);
}

export function wantsSound() {
  try {
    return sessionStorage.getItem('gl-sound') === '1';
  } catch {
    return false;
  }
}
