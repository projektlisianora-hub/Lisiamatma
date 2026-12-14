// Krótkie efekty dźwiękowe generowane w przeglądarce (bez plików audio).
import { S } from './state.js';

let ctx = null;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
  return ctx;
}

function tone(freq, dur, type = 'square', vol = 0.06, when = 0, slide = 0) {
  if (!S.settings.sound) return;
  const a = ac(); if (!a) return;
  try {
    const t = a.currentTime + when;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
  } catch (e) { /* ignoruj */ }
}

export const sfx = {
  tap: () => tone(660, 0.06, 'square', 0.03),
  hit: () => { tone(220, 0.12, 'sawtooth', 0.06, 0, -120); tone(880, 0.08, 'square', 0.04, 0.03); },
  crit: () => { tone(523, 0.08, 'square', 0.05); tone(784, 0.08, 'square', 0.05, 0.07); tone(1046, 0.14, 'square', 0.05, 0.14); },
  miss: () => tone(160, 0.25, 'sawtooth', 0.07, 0, -80),
  win: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'triangle', 0.07, i * 0.11)),
  lose: () => [392, 330, 262].forEach((f, i) => tone(f, 0.2, 'triangle', 0.07, i * 0.14)),
  level: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.12, 'square', 0.04, i * 0.08)),
};
