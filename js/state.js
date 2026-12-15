// Stan gracza zapisywany w przeglądarce (bez konta). Klucz i struktura muszą zostać zgodne wstecz.

import { ITEMS, growthOf } from './content/items.js';

const KEY = 'lisiamatma.save.v1';

const fresh = () => ({
  v: 1, nick: '', xp: 0,
  streak: { count: 0, last: '' },
  stages: {},          // 'kolejnosc/m1' -> { stars, wins, best }
  dex: {},             // 'mnozak' -> { wins }
  badges: {},          // id -> data zdobycia
  settings: { sound: true },
  seen: {},
  story: { intro: false, ending: false },
  stats: {},           // 'lekcja/etap' -> { att, wins, losses, starSum, ms, steps, mistakes, ratings: [] }
  fox: freshFox(),
});
const freshFox = () => ({ v: 1, name: '', owned: [], eq: {}, pending: 0, offer: null, care: null });

export let S = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const d = JSON.parse(raw); return { ...fresh(), ...d, fox: d.fox || null }; }
  } catch (e) { /* brak dostępu do pamięci */ }
  return fresh();
}

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignoruj */ }
}

export function reset() { S = fresh(); save(); }

export function exportCode() {
  return btoa(unescape(encodeURIComponent(JSON.stringify(S))));
}
export function importCode(code) {
  const data = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
  if (typeof data !== 'object' || data.v !== 1) throw new Error('Zły kod');
  S = { ...fresh(), ...data, fox: data.fox || null };
  migrate();
  save();
}

// ---- Poziomy i rangi ----
export const RANKS = ['Nowy gracz', 'Rekrut', 'Łowca', 'Pogromca', 'Mistrz areny', 'Legenda'];
export const levelOf = xp => Math.floor(Math.sqrt(xp / 100)) + 1;
export const xpFor = lvl => (lvl - 1) ** 2 * 100;
export const rankOf = lvl => RANKS[Math.min(RANKS.length - 1, Math.floor((lvl - 1) / 3))];

export function addXP(n) {
  const before = levelOf(S.xp);
  S.xp += n;
  const gained = levelOf(S.xp) - before;
  if (gained > 0) S.fox.pending += gained;
  touchStreak();
  save();
  return gained > 0;
}

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function touchStreak() {
  const t = today();
  if (S.streak.last === t) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  const ys = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  S.streak.count = S.streak.last === ys ? S.streak.count + 1 : 1;
  S.streak.last = t;
  if (S.streak.count >= 3) giveBadge('seria3');
}

export function streakNow() {
  const t = today();
  const y = new Date(); y.setDate(y.getDate() - 1);
  const ys = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  return S.streak.last === t || S.streak.last === ys ? S.streak.count : 0;
}

// ---- Odznaki ----
export const BADGES = {
  pierwsza: { name: 'Pierwsza wygrana', desc: 'Pokonaj pierwszego potwora' },
  czysto: { name: 'Bez skazy', desc: 'Wygraj walkę bez żadnego błędu' },
  combo10: { name: 'Combo x10', desc: 'Zrób 10 poprawnych ruchów z rzędu' },
  krytyk: { name: 'Snajper', desc: 'Zadaj 5 ciosów krytycznych w jednej walce' },
  boss1: { name: 'Pogromca Nawiasaurusa', desc: 'Pokonaj bossa kolejności działań' },
  tabliczka: { name: 'Mistrz tabliczki', desc: 'Pokonaj Tabliczora' },
  neon: { name: 'Odznaka Neon City', desc: 'Pokonaj Strażnika krainy Neon City' },
  archiwum: { name: 'Odznaka Archiwum', desc: 'Pokonaj Strażnika Archiwum Pojęć' },
  wieze: { name: 'Odznaka Wież', desc: 'Pokonaj Strażnika Wież Potęg' },
  labirynt: { name: 'Odznaka Labiryntu', desc: 'Pokonaj Strażnika Labiryntu Równań' },
  funkcje: { name: 'Odznaka Miasta Funkcji', desc: 'Pokonaj Strażnika Miasta Funkcji' },
  obserwatorium: { name: 'Odznaka Obserwatorium', desc: 'Pokonaj Strażnika Obserwatorium Kątów' },
  powrot: { name: 'Powrót do domu', desc: 'Odbuduj świat i wróć do roku 2026' },
  ewolucja: { name: 'Ewolucja', desc: 'Doprowadź potwora do ewolucji' },
  seria3: { name: 'Płomień', desc: 'Ucz się 3 dni z rzędu' },
};

export function giveBadge(id) {
  if (S.badges[id]) return false;
  S.badges[id] = today();
  save();
  return true;
}

export const EVO_WINS = 3;

// ---- Poziomy trudności ----
export const DIFFS = {
  easy: { name: 'Łatwy', sub: 'Dużo czasu, 5 tarcz, mniejsze liczby', crit: 15000, shields: 5, rounds: -1, scale: 0.6, xp: 0.7 },
  normal: { name: 'Normalny', sub: 'Klasyczna walka: 3 tarcze', crit: 10000, shields: 3, rounds: 0, scale: 1, xp: 1 },
  hard: { name: 'Trudny', sub: 'Mało czasu, większe liczby, dłuższe walki, XP x1,5', crit: 5000, shields: 3, rounds: 1, scale: 1.6, xp: 1.5 },
};
export const diffKey = () => (DIFFS[S.settings.diff] ? S.settings.diff : 'normal');
export const diff = () => DIFFS[diffKey()];
export function setDiff(k) { if (DIFFS[k]) { S.settings.diff = k; save(); } }

export function stage(lessonId, stageId) { return S.stages[`${lessonId}/${stageId}`] || { stars: 0, wins: 0 }; }

export function recordWin(lessonId, stageId, stars, monsterId) {
  const k = `${lessonId}/${stageId}`;
  const s = S.stages[k] || { stars: 0, wins: 0 };
  s.stars = Math.max(s.stars, stars); s.wins++;
  S.stages[k] = s;
  let evolved = false;
  if (monsterId) {
    const d = S.dex[monsterId] || { wins: 0 };
    d.wins++;
    if (d.wins === EVO_WINS) evolved = true;
    S.dex[monsterId] = d;
  }
  save();
  return { evolved };
}

export function markDone(lessonId, stageId) {
  const k = `${lessonId}/${stageId}`;
  if (!S.stages[k]) S.stages[k] = { stars: 3, wins: 1 };
  save();
}

// ---- Lis gracza ----
// Starsze zapisy nie mają lisa: dostają go z nagrodami za już zdobyte poziomy.
function migrate() {
  if (!S.fox || !S.fox.v) {
    S.fox = { ...freshFox(), pending: Math.min(12, levelOf(S.xp) - 1) };
    save();
  }
}
migrate();

export const foxName = () => S.fox.name || 'Lis';
export const foxLook = () => ({ stage: growthOf(levelOf(S.xp)), eq: S.fox.eq, name: foxName() });

// 3 losowe przedmioty, których gracz jeszcze nie ma (zapamiętane, żeby odświeżenie nie losowało od nowa)
export function rewardOffer() {
  if (S.fox.pending <= 0) return [];
  const free = Object.keys(ITEMS).filter(id => !S.fox.owned.includes(id));
  if (!S.fox.offer || S.fox.offer.some(id => S.fox.owned.includes(id))) {
    S.fox.offer = free.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).slice(0, 3).map(x => x[1]);
    save();
  }
  return S.fox.offer;
}
export function claimReward(id) {
  if (S.fox.pending <= 0 || !S.fox.offer?.includes(id)) return false;
  S.fox.owned.push(id);
  S.fox.eq[ITEMS[id].slot] = id;
  S.fox.pending--; S.fox.offer = null;
  save();
  return true;
}
export function equip(slot, id) {
  if (id && !S.fox.owned.includes(id)) return;
  if (id) S.fox.eq[slot] = id; else delete S.fox.eq[slot];
  save();
}

// ---- Statystyki do raportu w Dexie ----
export function recordAttempt(lessonId, stageId, r) {
  const k = `${lessonId}/${stageId}`;
  const s = S.stats[k] || { att: 0, wins: 0, losses: 0, starSum: 0, ms: 0, steps: 0, mistakes: 0, ratings: [] };
  s.att++;
  if (r.win) { s.wins++; s.starSum += r.stars; } else s.losses++;
  s.ms += Math.round(r.ms || 0); s.steps += r.steps || 0; s.mistakes += r.mistakes || 0;
  S.stats[k] = s;
  save();
}
export function rateStage(lessonId, stageId, n) {
  const s = S.stats[`${lessonId}/${stageId}`];
  if (!s) return;
  s.ratings = [...(s.ratings || []), n].slice(-10);
  save();
}

// ---- Opieka nad lisem: radość, bystrość, chytrość (0–100) ----
// Spadek 4 pkt za każdy dzień bez ćwiczeń, wzrost z nagród za powtórki, limit 10 pkt na cechę dziennie.
export const CARE = { decay: 4, cap: 10, gain: 4, goal: 80, start: 40 };
export const TRAITS = { joy: 'Radość', wit: 'Bystrość', cun: 'Chytrość' };
const dayNum = s => Math.round(new Date(s + 'T12:00:00').getTime() / 864e5);

export function careTick() {
  const t = today();
  let c = S.fox.care;
  if (!c) c = S.fox.care = { joy: CARE.start, wit: CARE.start, cun: CARE.start, last: t, gained: { day: t, joy: 0, wit: 0, cun: 0 } };
  const days = dayNum(t) - dayNum(c.last);
  if (days > 0) {
    for (const k of Object.keys(TRAITS)) c[k] = Math.max(0, c[k] - CARE.decay * days);
    c.last = t;
  }
  if (c.gained.day !== t) c.gained = { day: t, joy: 0, wit: 0, cun: 0 };
  save();
  return c;
}
export const careLeft = k => CARE.cap - (careTick().gained[k] || 0);
export function careGive(k, amount = CARE.gain) {
  const c = careTick();
  const add = Math.max(0, Math.min(amount, CARE.cap - c.gained[k], 100 - c[k]));
  c[k] += add; c.gained[k] += add;
  save();
  return add;
}
export const careMin = () => { const c = careTick(); return Math.min(c.joy, c.wit, c.cun); };
