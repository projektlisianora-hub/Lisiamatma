// Stan gracza zapisywany w przeglądarce (bez konta). Klucz i struktura muszą zostać zgodne wstecz.

const KEY = 'lisiamatma.save.v1';

const fresh = () => ({
  v: 1, nick: '', xp: 0,
  streak: { count: 0, last: '' },
  stages: {},          // 'kolejnosc/m1' -> { stars, wins, best }
  dex: {},             // 'mnozak' -> { wins }
  badges: {},          // id -> data zdobycia
  settings: { sound: true },
});

export let S = load();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...fresh(), ...JSON.parse(raw) };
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
  S = { ...fresh(), ...data };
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
  touchStreak();
  save();
  return levelOf(S.xp) > before;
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
