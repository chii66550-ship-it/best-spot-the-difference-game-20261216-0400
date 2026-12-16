// Tiny WebAudio synth: no audio files, every sound is a few oscillators.
// The find-chime climbs a pentatonic ladder as the combo grows.
let ctx = null;
let muted = false;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const a = ac();
  if (!a || muted) return;
  const t = a.currentTime + at;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

const LADDER = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5, 1568, 1760];

export const sfx = {
  find(combo) {
    const base = LADDER[Math.min(combo, LADDER.length - 1)];
    tone(base, 0, 0.34, 'sine', 0.18);
    tone(base * 1.5, 0.07, 0.3, 'sine', 0.12);
    tone(base * 2, 0.14, 0.36, 'triangle', 0.1);
  },
  miss() {
    tone(196, 0, 0.22, 'triangle', 0.14);
    tone(155.6, 0.09, 0.28, 'triangle', 0.12);
  },
  hint() {
    tone(987.8, 0, 0.2, 'sine', 0.1);
    tone(1318.5, 0.12, 0.26, 'sine', 0.1);
  },
  click() { tone(660, 0, 0.08, 'triangle', 0.07); },
  win() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, i * 0.13, 0.5, 'sine', 0.16));
    tone(1568, 0.72, 0.8, 'triangle', 0.12);
  },
  toggleMute() {
    muted = !muted;
    return muted;
  },
  get muted() { return muted; },
};
