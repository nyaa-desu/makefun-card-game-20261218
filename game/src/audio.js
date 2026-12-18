// audio.js — synthesized WebAudio salon sounds; no audio files, mutable with M.
let ctx = null;
export let muted = false;
export function toggleMute() { muted = !muted; return muted; }

function tone(freq, dur = 0.16, type = 'sine', gain = 0.08, when = 0) {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type; osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t); osc.stop(t + dur);
  } catch { /* audio is decoration; never break the duel */ }
}

export const sfx = {
  deal: () => tone(520, 0.07, 'triangle', 0.05),
  select: () => tone(740, 0.06, 'triangle', 0.04),
  play: () => { tone(392, 0.12, 'triangle', 0.07); tone(587, 0.14, 'triangle', 0.06, 0.06); },
  rival: () => { tone(330, 0.12, 'sine', 0.06); tone(262, 0.16, 'sine', 0.06, 0.07); },
  draft: () => [523, 659, 784].forEach((f, i) => tone(f, 0.18, 'triangle', 0.06, i * 0.08)),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.34, 'triangle', 0.08, i * 0.13)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.36, 'sine', 0.08, i * 0.15)),
};
