// Generatory zadań dla lekcji krainy Neon City.
// Zadanie: { visual: html | (k)=>html, steps: [{ q, a, input:'choice'|'keypad', choices?, hint }] }
import { genAdd, genSub, genMul, genDiv } from './column.js';
import * as E from './expr.js';
import { dotArray, numberLine, fracBar, fracPie, areaModel, rhythm, spaced, signed } from '../visuals.js';

export const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const lcm = (a, b) => a / gcd(a, b) * b;
export const dec = x => String(+x.toFixed(3)).replace('.', ',');

// Krok z odpowiedziami do wyboru (4 różne).
export function choice(q, a, wrong, hint) {
  const set = [String(a)];
  for (const w of wrong) { const s = String(w); if (!set.includes(s) && set.length < 4) set.push(s); }
  let k = 1;
  while (set.length < 4) { const s = String(Number.isFinite(+a) ? +a + k * 7 : a + k); if (!set.includes(s)) set.push(s); k++; }
  return { q, a: String(a), input: 'choice', choices: shuffle(set), hint };
}
export const keypad = (q, a, hint, neg = false) => ({ q, a: String(a), input: 'keypad', neg, hint });
export const big = html => `<div class="bigq">${html}</div>`;
export const one = (visual, step) => ({ visual, steps: [step] });

// ---------------- Liczby i system dziesiątkowy ----------------
const PL = ['jedności', 'dziesiątek', 'setek', 'tysięcy', 'dziesiątek tysięcy', 'setek tysięcy', 'milionów'];
function numOfLen(l) { return rnd(10 ** (l - 1), 10 ** l - 1); }

function placeValueQ(scale) {
  const l = scale < 1 ? rnd(3, 4) : scale > 1 ? rnd(6, 7) : rnd(4, 5);
  const n = numOfLen(l), s = String(n);
  let p; do p = rnd(0, l - 1); while (s[l - 1 - p] === '0');
  const d = +s[l - 1 - p];
  const shown = s.split('').map((c, i) => (l - 1 - i === p ? `<span class="hl">${c}</span>` : c)).join('');
  return one(big(shown), choice(`Jaką wartość ma podświetlona cyfra <b>${d}</b>?`, spaced(d * 10 ** p),
    [0, 1, 2, 3, 4, 5, 6].filter(x => x !== p && x < l + 1).map(x => spaced(d * 10 ** x)),
    `Cyfra ${d} stoi na miejscu ${PL[p]}, więc znaczy ${spaced(d * 10 ** p)}.`));
}

function howManyQ(scale) {
  const n = numOfLen(scale < 1 ? 3 : scale > 1 ? 6 : 4);
  const p = pick(scale < 1 ? [1] : [1, 2]);
  const unit = p === 1 ? 'dziesiątek' : 'setek';
  const a = Math.floor(n / 10 ** p);
  return one(big(spaced(n)), choice(`Ile <b>pełnych ${unit}</b> ma ta liczba?`, a,
    [a % 10, Math.floor(n / 10 ** (p + 1)), a + 1, Math.floor(n / 10 ** (p - 1))],
    `Zakryj ${p === 1 ? 'ostatnią cyfrę' : 'dwie ostatnie cyfry'}: zostaje <b>${a}</b>.`));
}

function expandQ(scale) {
  const l = scale < 1 ? 3 : scale > 1 ? 6 : 4;
  let n; do n = numOfLen(l); while (!String(n).slice(1).includes('0') && Math.random() < 0.7);
  const parts = String(n).split('').map((c, i, a) => +c * 10 ** (a.length - 1 - i)).filter(x => x > 0);
  const s = String(n);
  const wrong = [+s.replace(/0/g, ''), +(s + '0'), +s.split('').reverse().join(''), n + 10 ** (l - 2)];
  return one(big(parts.map(spaced).join(' + ')), choice('Jaka to liczba?', spaced(n), wrong.map(spaced),
    `Każdy składnik trafia na swoje miejsce. Puste miejsca wypełniamy zerami: <b>${spaced(n)}</b>.`));
}

function roundQ(scale) {
  const l = scale < 1 ? 3 : scale > 1 ? 6 : 4;
  const n = numOfLen(l);
  const p = rnd(1, Math.min(l - 1, scale > 1 ? 4 : 2));
  const u = 10 ** p, r = Math.round(n / u) * u, down = Math.floor(n / u) * u, up = down + u;
  const name = { 1: 'dziesiątek', 2: 'setek', 3: 'tysięcy', 4: 'dziesiątek tysięcy' }[p];
  return one(big(spaced(n)), choice(`Zaokrąglij do <b>${name}</b>.`, spaced(r),
    [spaced(r === down ? up : down), spaced(Math.round(n / (u * 10)) * u * 10), spaced(Math.floor(n / u))],
    `Patrzymy na cyfrę zaraz za miejscem ${name}: ${String(n)[l - p]}. Jeśli to 5 lub więcej, w górę; jeśli mniej, w dół. Wynik: <b>${spaced(r)}</b>.`));
}

function compareQ(scale) {
  const l = scale < 1 ? 3 : scale > 1 ? 6 : 4;
  const n = numOfLen(l), ds = String(n).split('');
  const set = new Set([n]);
  let guard = 0;
  while (set.size < 4 && guard++ < 50) { const m = +shuffle(ds).join(''); if (String(m).length === l) set.add(m); }
  while (set.size < 4) set.add(n + rnd(1, 99));
  const arr = [...set], mx = Math.max(...arr);
  return one(big('Która jest <b>największa</b>?'), choice('Wybierz największą liczbę.', spaced(mx), arr.filter(x => x !== mx).map(spaced),
    'Porównuj od lewej: wygrywa liczba z większą cyfrą na najwyższym miejscu.'));
}

// ---------------- Tabliczka mnożenia ----------------
const TIP = {
  1: (a) => `Razy 1 nic nie zmienia: ${a}.`,
  2: (a) => `Razy 2 to podwojenie: ${a} + ${a} = ${2 * a}.`,
  3: (a) => `Razy 3: najpierw razy 2 (${2 * a}), potem dodaj ${a}: ${3 * a}.`,
  4: (a) => `Razy 4: podwój dwa razy: ${a} → ${2 * a} → ${4 * a}.`,
  5: (a) => `Razy 5: połowa z razy 10: ${10 * a} : 2 = ${5 * a}.`,
  6: (a) => `Razy 6: razy 5 i jeszcze raz ${a}: ${5 * a} + ${a} = ${6 * a}.`,
  7: (a) => `Razy 7: razy 5 plus razy 2: ${5 * a} + ${2 * a} = ${7 * a}.`,
  8: (a) => `Razy 8: podwój trzy razy: ${a} → ${2 * a} → ${4 * a} → ${8 * a}.`,
  9: (a) => `Razy 9: razy 10 minus raz: ${10 * a} − ${a} = ${9 * a}.`,
  10: (a) => `Razy 10: dopisz zero: ${10 * a}.`,
};
function timesQ(set, scale, allowDiv = false) {
  const f = pick(set), a = rnd(scale < 1 ? 1 : 2, scale > 1 ? 10 : 9);
  const [x, y] = Math.random() < 0.5 ? [a, f] : [f, a];
  if (allowDiv && Math.random() < 0.35) {
    const p = x * y;
    return one(big(`${p} : ${y} = ?`), keypad('Wpisz wynik dzielenia.', x,
      `Dzielenie to odwrotność mnożenia: szukasz liczby, która razy ${y} daje ${p}. ${y} × ${x} = ${p}.`));
  }
  const vis = scale < 1 && x * y <= 36 ? dotArray(Math.min(x, y), Math.max(x, y)) : '';
  return one(big(`${x} × ${y} = ?`) + vis, keypad('Wpisz wynik.', x * y, TIP[f](a) + (x !== f ? ` (A ${x} × ${y} to to samo co ${y} × ${x}.)` : '')));
}

// ---------------- Dzielenie z resztą ----------------
function dots(n, d) {
  const q = Math.floor(n / d), r = n % d;
  const g = Array.from({ length: q }, () => `<span class="grp">${'<i></i>'.repeat(d)}</span>`).join('');
  return `<div class="dotgrp">${g}${r ? `<span class="grp rest">${'<i></i>'.repeat(r)}</span>` : ''}</div>`;
}
export function remDivTask(scale = 1) {
  const d = rnd(2, scale < 1 ? 5 : 9), q = rnd(scale < 1 ? 1 : 2, scale > 1 ? 12 : 9), r = rnd(1, d - 1);
  const n = d * q + r;
  const vis = scale < 1 && n <= 30;
  return {
    steps: [
      keypad(`Ile razy <b>${d}</b> mieści się w <b>${n}</b>? (wynik)`, q, `${d} · ${q} = ${d * q}, a ${d} · ${q + 1} = ${d * (q + 1)} to już więcej niż ${n}. Wynik: <b>${q}</b>.`),
      keypad('Ile zostaje? (reszta)', r, `${n} − ${d * q} = <b>${r}</b>. Reszta musi być mniejsza niż ${d}. Sprawdzenie: ${d} · ${q} + ${r} = ${n}.`),
    ],
    visual: k => `<div class="bigq">${n} : ${d} = ${k >= 1 ? q : '?'} r. ${k >= 2 ? r : '?'}</div>${vis ? dots(n, d) : ''}`,
  };
}
function remStoryQ(scale) {
  const t = rnd(0, 2);
  if (t === 0) { const c = rnd(3, 6), p = c * rnd(3, 9) + rnd(1, c - 1); const a = Math.ceil(p / c);
    return one(big(`${p} osób jedzie na wycieczkę. Do jednego auta wsiada ${c} osób.`), keypad('Ile aut potrzeba?', a, `${p} : ${c} = ${Math.floor(p / c)} r. ${p % c}. Pozostałe ${p % c} osób też musi jechać, więc potrzeba jeszcze jednego auta: <b>${a}</b>.`)); }
  if (t === 1) { const c = rnd(4, 8), n = c * rnd(3, 9) + rnd(1, c - 1);
    return one(big(`Masz ${n} cukierków. Pakujesz po ${c} do paczki.`), keypad('Ile pełnych paczek zrobisz?', Math.floor(n / c), `${n} : ${c} = ${Math.floor(n / c)} r. ${n % c}. Pełnych paczek: <b>${Math.floor(n / c)}</b> (zostaje ${n % c} cukierków).`)); }
  const d = rnd(3, 9), q = rnd(3, 9), r = rnd(1, d - 1), n = d * q + r;
  return one(big(`${n} : ${d} = ?`), choice('Który zapis jest poprawny?', `${q} r. ${r}`, [`${q - 1} r. ${r + d}`, `${q + 1} r. ${r}`, `${q} r. ${r + 1}`],
    `${d} · ${q} = ${d * q}, ${n} − ${d * q} = ${r}. Uwaga: „${q - 1} r. ${r + d}” to błąd, bo reszta ${r + d} jest większa niż dzielnik ${d}.`));
}

// ---------------- Prawa działań ----------------
function commQ(scale) {
  if (Math.random() < 0.5) {
    const [p, q] = pick([[25, 4], [2, 50], [5, 20], [4, 25], [20, 5], ...(scale > 1 ? [[125, 8], [8, 125]] : [])]);
    const x = rnd(3, scale > 1 ? 19 : 9);
    return one(big(`${p} × ${x} × ${q} = ?`), keypad('Policz sprytnie.', p * x * q,
      `Zamień kolejność: ${p} × ${q} = ${p * q}, a potem ${p * q} × ${x} = ${p * q * x}.`));
  }
  const a = rnd(11, 89), c = 100 - a, b = rnd(scale < 1 ? 3 : 12, scale > 1 ? 199 : 49);
  return one(big(`${a} + ${b} + ${c} = ?`), keypad('Policz sprytnie.', a + b + c,
    `Najpierw ${a} + ${c} = 100, potem 100 + ${b} = ${100 + b}.`));
}
function sameAsQ() {
  const a = rnd(3, 12), b = rnd(3, 12);
  const op = pick(['+', '×']);
  return one(big(`${a} ${op} ${b} to to samo co:`), choice('Wybierz zapis, który znaczy to samo.', `${b} ${op} ${a}`,
    [`${b} − ${a}`, `${a} : ${b}`, op === '+' ? `${a} × ${b}` : `${a} + ${b}`],
    op === '+' ? 'Przemienność: składniki można zamieniać miejscami.' : 'Przemienność: czynniki można zamieniać miejscami.'));
}
function distQ(scale) {
  const a = rnd(3, 9), t = pick(scale > 1 ? [20, 30, 100] : [10, 20]), u = rnd(1, 9), n = t + u;
  if (Math.random() < 0.5) {
    return one(big(`${a} × ${n} = ${a} × ${t} + ${a} × ?`) + areaModel(a, t, u), keypad('Uzupełnij brakującą liczbę.', u,
      `${n} = ${t} + ${u}, więc ${a} × ${n} = ${a} × ${t} + ${a} × <b>${u}</b>.`));
  }
  if (Math.random() < 0.5 && scale >= 1) {
    const m = rnd(1, 3), base = pick([100, 50, 20]);
    return one(big(`${a} × ${base - m} = ?`), keypad('Policz sprytnie.', a * (base - m),
      `${a} × ${base} − ${a} × ${m} = ${a * base} − ${a * m} = ${a * (base - m)}.`));
  }
  return one(big(`${a} × ${n} = ?`) + areaModel(a, t, u), keypad('Policz, rozbijając liczbę.', a * n,
    `${a} × ${t} = ${a * t}, ${a} × ${u} = ${a * u}, razem ${a * n}.`));
}

// ---------------- Podzielność ----------------
const RULE = {
  2: 'przez 2: ostatnia cyfra parzysta', 3: 'przez 3: suma cyfr dzieli się przez 3', 4: 'przez 4: dwie ostatnie cyfry tworzą liczbę podzielną przez 4',
  5: 'przez 5: na końcu 0 lub 5', 9: 'przez 9: suma cyfr dzieli się przez 9', 10: 'przez 10: na końcu 0',
};
function divRuleQ(scale) {
  for (;;) {
    const ds = shuffle([2, 3, 4, 5, 9, 10]).slice(0, 4);
    const n = rnd(scale < 1 ? 20 : 100, scale > 1 ? 9999 : scale < 1 ? 199 : 999);
    const ok = ds.filter(d => n % d === 0);
    if (ok.length !== 1) continue;
    const sum = String(n).split('').reduce((s, c) => s + +c, 0);
    return one(big(spaced(n)), choice('Przez którą liczbę ta liczba dzieli się <b>bez reszty</b>?', ok[0], ds.filter(d => d !== ok[0]),
      `Cecha podzielności ${RULE[ok[0]]}. (Suma cyfr ${spaced(n)} to ${sum}.)`));
  }
}
const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const smallestDiv = n => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return d; return n; };
function primeQ(scale) {
  const max = scale < 1 ? 50 : scale > 1 ? 200 : 100;
  let p; do p = rnd(11, max); while (!isPrime(p));
  const comps = new Set();
  while (comps.size < 3) { const c = rnd(9, max) | 1; if (!isPrime(c) && c % 5 !== 0) comps.add(c); }
  const ex = [...comps].map(c => `${c} = ${smallestDiv(c)} · ${c / smallestDiv(c)}`).join(', ');
  return one(big('Która liczba jest <b>pierwsza</b>?'), choice('Liczba pierwsza dzieli się tylko przez 1 i przez siebie.', p, [...comps],
    `Pozostałe mają dzielniki: ${ex}. A ${p} dzieli się tylko przez 1 i ${p}.`));
}
function factorQ(scale) {
  const ps = scale < 1 ? [2, 3, 5] : [2, 3, 5, 7];
  let f; do f = Array.from({ length: rnd(3, scale > 1 ? 5 : 4) }, () => pick(ps)).sort((a, b) => a - b); while (f.reduce((a, b) => a * b) > (scale > 1 ? 500 : 200));
  const n = f.reduce((a, b) => a * b), str = x => x.join(' · ');
  const w1 = [...f]; w1[0] = w1[0] === 2 ? 4 : w1[0] * w1[0];
  const w2 = [...f.slice(1)]; const w3 = [...f, 2];
  return one(big(`${n} = ?`), choice('Wybierz rozkład na <b>czynniki pierwsze</b>.', str(f), [str(w1.sort((a, b) => a - b)), str(w2), str(w3.sort((a, b) => a - b))],
    `Dziel przez najmniejsze liczby pierwsze, dopóki się da: ${n} = <b>${str(f)}</b>. Każdy czynnik musi być liczbą pierwszą.`));
}
function nwdQ(scale) {
  const g = rnd(2, scale > 1 ? 15 : 9);
  let x, y; do { x = rnd(1, scale < 1 ? 5 : 9); y = rnd(1, scale < 1 ? 5 : 9); } while (x === y || gcd(x, y) !== 1);
  const a = g * x, b = g * y;
  if (Math.random() < 0.5) {
    const dv = n => Array.from({ length: n }, (_, i) => i + 1).filter(d => n % d === 0).join(', ');
    return one(big(`NWD(${a}, ${b}) = ?`), keypad('Największa liczba, przez którą dzielą się obie?', g,
      `Dzielniki ${a}: ${dv(a)}. Dzielniki ${b}: ${dv(b)}. Największy wspólny: <b>${g}</b>.`));
  }
  const A = rnd(2, scale < 1 ? 6 : 10), B = rnd(2, scale < 1 ? 6 : 12);
  if (A === B) return nwdQ(scale);
  const L = lcm(A, B);
  const story = Math.random() < 0.5
    ? `Lampka <span style="color:var(--pink)">różowa</span> miga co ${A} s, <span style="color:var(--cyan)">niebieska</span> co ${B} s. Po ilu sekundach mignie razem pierwszy raz?`
    : `NWW(${A}, ${B}) = ?`;
  return one(big(story) + (L <= 40 ? rhythm(A, B, Math.min(40, L + Math.min(A, B))) : ''), keypad('Pierwsza liczba, do której dojdą obie?', L,
    `Co ${A}: ${Array.from({ length: L / A }, (_, i) => A * (i + 1)).join(', ')}. Co ${B}: ${Array.from({ length: L / B }, (_, i) => B * (i + 1)).join(', ')}. Pierwsza wspólna: <b>${L}</b>.`));
}

// ---------------- Liczby ujemne ----------------
function negAddQ(scale) {
  const R = scale < 1 ? 10 : scale > 1 ? 30 : 15;
  for (;;) {
    const a = rnd(-R + 2, R - 2), b = rnd(1, Math.min(9, R)), op = pick(['+', '−']);
    const r = op === '+' ? a + b : a - b;
    if (r < -R || r > R || (a >= 0 && r >= 0)) continue;
    const L = Math.min(a, r) - 2, H = Math.max(a, r) + 2;
    const lo = Math.max(-R, Math.min(L, -2)), hi = Math.min(R, Math.max(H, 2));
    return one(big(`${signed(a)} ${op} ${b} = ?`) + numberLine(lo, hi, a),
      choice(`Startujesz w ${signed(a)} i idziesz o ${b} w ${op === '+' ? 'prawo' : 'lewo'}.`, signed(r),
        [signed(-r), signed(op === '+' ? a - b : a + b), signed(r + 1), signed(r - 1)],
        `Na osi: ${signed(a)} → ${b} kroków w ${op === '+' ? 'prawo' : 'lewo'} → <b>${signed(r)}</b>.`));
  }
}
function negSubNegQ() {
  const a = rnd(-9, 9), b = rnd(1, 9), r = a + b;
  return one(big(`${signed(a)} − (−${b}) = ?`), choice('Odejmowanie liczby ujemnej…', signed(r), [signed(a - b), signed(-r), signed(-a - b)],
    `Odjąć minus to jak dodać: ${signed(a)} − (−${b}) = ${signed(a)} + ${b} = <b>${signed(r)}</b>.`));
}
function negMulQ(scale) {
  const a = rnd(2, scale > 1 ? 12 : 9), b = rnd(2, scale > 1 ? 12 : 9);
  const sa = pick([-1, 1]), sb = sa === 1 ? -1 : pick([-1, 1]);
  const x = sa * a, y = sb * b, p = x * y;
  const fmtN = v => (v < 0 ? `(${signed(v)})` : String(v));
  if (Math.random() < 0.4) {
    return one(big(`${fmtN(p)} : ${fmtN(y)} = ?`), choice('Uważaj na znak!', signed(x), [signed(-x), signed(p), signed(-p)],
      `Znaki ${sb === sa ? 'takie same → wynik dodatni' : 'różne → wynik ujemny'}. ${Math.abs(p)} : ${b} = ${a}, więc <b>${signed(x)}</b>.`));
  }
  return one(big(`${fmtN(x)} × ${fmtN(y)} = ?`), choice('Uważaj na znak!', signed(p), [signed(-p), signed(x + y), signed(p + (p > 0 ? 1 : -1) * a)],
    `Znaki ${sa === sb ? 'takie same → wynik dodatni' : 'różne → wynik ujemny'}. ${a} × ${b} = ${a * b}, więc <b>${signed(p)}</b>.`));
}
function negCompareQ() {
  const s = new Set();
  while (s.size < 4) s.add(rnd(-20, 10));
  const arr = [...s], mn = Math.min(...arr);
  return one(big('Która liczba jest <b>najmniejsza</b>?') + numberLine(-20, 10, null, null, []),
    choice('Im bardziej w lewo na osi, tym mniejsza.', signed(mn), arr.filter(x => x !== mn).map(signed),
      `Na osi liczbowej najbardziej na lewo leży <b>${signed(mn)}</b>. Pamiętaj: −15 jest mniejsze niż −3!`));
}

// ---------------- Ułamki ----------------
const fr = (a, b) => `${a}/${b}`;
function seeFracQ(scale) {
  const n = rnd(scale < 1 ? 2 : 3, scale > 1 ? 12 : 8), k = rnd(1, n - 1);
  const vis = Math.random() < 0.5 ? fracBar(k, n) : fracPie(k, n);
  return one(`<div class="bigq">Jaka część jest zamalowana?</div>${vis}`, choice('Policz zamalowane części i wszystkie części.', fr(k, n),
    [fr(n - k, n), fr(k, n - k), fr(k, n + 1), fr(n, k)],
    `Zamalowane: ${k}, wszystkich części: ${n}. To <b>${k}/${n}</b>: licznik to zamalowane, mianownik to wszystkie.`));
}
function simplifyQ(scale) {
  let a, b; do { b = rnd(2, scale > 1 ? 12 : 8); a = rnd(1, b - 1); } while (gcd(a, b) !== 1);
  const m = rnd(2, scale > 1 ? 9 : 5);
  const A = a * m, B = b * m;
  const half = gcd(A, B) > 2 && m % 2 === 0 ? fr(A / 2, B / 2) : fr(a + 1, b);
  return one(big(`${fr(A, B)} = ?`), choice('Skróć do postaci <b>nieskracalnej</b>.', fr(a, b), [half, fr(b, a), fr(A - m, B), fr(a, B)],
    `Licznik i mianownik dzielimy przez ich NWD = ${m}: ${A} : ${m} = ${a}, ${B} : ${m} = ${b}. Wynik <b>${a}/${b}</b>.`));
}
function compareFracQ() {
  const b = rnd(5, 12);
  const s = new Set(); while (s.size < 4) s.add(rnd(1, b - 1));
  const arr = [...s], mx = Math.max(...arr);
  if (Math.random() < 0.5) {
    return one(big('Który ułamek jest <b>największy</b>?'), choice('Te same mianowniki: porównaj liczniki.', fr(mx, b), arr.filter(x => x !== mx).map(x => fr(x, b)),
      `Przy tych samych mianownikach większy jest ten z większym licznikiem: <b>${mx}/${b}</b>.`));
  }
  const s2 = new Set(); while (s2.size < 4) s2.add(rnd(2, 12));
  const ds = [...s2], mn = Math.min(...ds);
  return one(big('Który ułamek jest <b>największy</b>?'), choice('Te same liczniki: porównaj mianowniki.', fr(1, mn), ds.filter(x => x !== mn).map(x => fr(1, x)),
    `Kawałek tortu podzielonego na mniej części jest większy: <b>1/${mn}</b>.`));
}
const DEC = [[1, 2, 0.5], [1, 4, 0.25], [3, 4, 0.75], [1, 5, 0.2], [2, 5, 0.4], [3, 5, 0.6], [4, 5, 0.8], [1, 10, 0.1], [3, 10, 0.3], [7, 10, 0.7], [9, 10, 0.9], [1, 20, 0.05], [3, 20, 0.15], [1, 25, 0.04], [1, 8, 0.125]];
function decimalQ(scale) {
  if (Math.random() < 0.5) {
    const [a, b, d] = pick(scale < 1 ? DEC.slice(0, 11) : DEC);
    const wrong = [dec(a / 10), `${a},${b}`, dec(d * 10), dec(d + 0.1)];
    return one(big(`${fr(a, b)} = ?`), choice('Zamień na ułamek dziesiętny.', dec(d), wrong,
      `Rozszerz do mianownika 10, 100 lub 1000 albo podziel ${a} : ${b}. Wynik <b>${dec(d)}</b>.`));
  }
  const p = scale < 1 ? 1 : 2;
  const x = rnd(1, 9 * 10 ** (p - 1)) / 10 ** p, y = rnd(1, 9) / 10;
  const r = x + y, op = Math.random() < 0.5 && x > y ? '−' : '+';
  const res = op === '+' ? r : x - y;
  return one(big(`${dec(x)} ${op} ${dec(y)} = ?`), choice('Ustaw przecinek pod przecinkiem.', dec(res),
    [dec(res + 0.1), dec(op === '+' ? x + y / 10 : x - y / 10), dec(res * 10), dec(res - 0.01)],
    `Pisemnie: przecinek pod przecinkiem, dopisz zera, by kolumny się zgadzały. Wynik <b>${dec(res)}</b>.`));
}
function fracOpsQ(scale) {
  const t = rnd(0, scale < 1 ? 1 : 2);
  if (t === 0) {
    const b = rnd(4, 12); const a1 = rnd(1, b - 2), a2 = rnd(1, b - 1 - a1);
    return one(big(`${fr(a1, b)} + ${fr(a2, b)} = ?`), choice('Wspólny mianownik już jest!', fr(a1 + a2, b), [fr(a1 + a2, 2 * b), fr(a1 * a2, b), fr(a1 + a2 + 1, b)],
      `Dodajemy liczniki, mianownik zostaje: ${a1} + ${a2} = ${a1 + a2}, więc <b>${a1 + a2}/${b}</b>.`));
  }
  if (t === 1) {
    const b = pick([2, 3, 4, 5, 10]), a = rnd(1, b - 1), n = b * rnd(2, scale > 1 ? 12 : 8);
    return one(big(`${fr(a, b)} z ${n} = ?`), keypad('Ile to jest?', n / b * a,
      `Najpierw 1/${b} z ${n}: ${n} : ${b} = ${n / b}. Potem razy ${a}: <b>${n / b * a}</b>.`));
  }
  const b = pick([2, 3, 4]), d = b * pick([2, 3]);
  const a = rnd(1, b - 1), c = rnd(1, d - 1);
  const num = a * (d / b) + c, g = gcd(num, d);
  const ans = fr(num / g, d / g);
  return one(big(`${fr(a, b)} + ${fr(c, d)} = ?`), choice('Sprowadź do wspólnego mianownika.', ans, [fr(a + c, b + d), fr(a + c, d), fr(num + 1, d)],
    `${a}/${b} = ${a * d / b}/${d}. Potem ${a * d / b}/${d} + ${c}/${d} = ${num}/${d}${g > 1 ? ` = ${ans} po skróceniu` : ''}.`));
}

// ---- Ułamki krok po kroku ----
export const fq = (n, d, cls = '') => `<span class="frac ${cls}"><span>${n}</span><span>${d}</span></span>`;
const Q = '<span class="qm">?</span>';
const multiples = (n, upto) => Array.from({ length: Math.floor(upto / n) }, (_, i) => n * (i + 1)).join(', ');

export function commonDenomTask(scale = 1) {
  const maxL = scale < 1 ? 12 : scale > 1 ? 60 : 24;
  for (;;) {
    const b = rnd(2, scale > 1 ? 12 : 8), d = rnd(2, scale > 1 ? 12 : 8);
    if (b === d) continue;
    const L = lcm(b, d);
    if (L > maxL || L === Math.max(b, d) && scale >= 1 && Math.random() < 0.4) continue;
    const a = rnd(1, b - 1), c = rnd(1, d - 1);
    const n1 = a * L / b, n2 = c * L / d;
    const op = scale >= 1 && n1 > n2 && Math.random() < 0.5 ? '−' : '+';
    const r = op === '+' ? n1 + n2 : n1 - n2;
    const m1 = L / b, m2 = L / d;
    const steps = [
      keypad(`Krok 1: jaki jest <b>najmniejszy wspólny mianownik</b> dla ${b} i ${d}?`, L,
        `Wypisz wielokrotności: ${b}: ${multiples(b, L)}. ${d}: ${multiples(d, L)}. Pierwsza wspólna to <b>${L}</b>.`),
      keypad(`Krok 2: ${fq(a, b)} = ${fq('?', L)}. Jaki licznik?`, n1,
        `${L} : ${b} = ${m1}, więc licznik też mnożysz przez ${m1}: ${a} × ${m1} = <b>${n1}</b>.`),
      keypad(`Krok 3: ${fq(c, d)} = ${fq('?', L)}. Jaki licznik?`, n2,
        `${L} : ${d} = ${m2}, więc ${c} × ${m2} = <b>${n2}</b>.`),
      keypad(`Krok 4: ${fq(n1, L)} ${op} ${fq(n2, L)} = ${fq('?', L)}. Licznik wyniku?`, r,
        `Mianowniki są już takie same, więc ${op === '+' ? 'dodajesz' : 'odejmujesz'} tylko liczniki: ${n1} ${op} ${n2} = <b>${r}</b>. Mianownik zostaje ${L}.`),
    ];
    return {
      steps,
      visual: k => {
        const line2 = k >= 1 ? `${fq(k >= 2 ? n1 : '?', L)} ${op} ${fq(k >= 3 ? n2 : '?', L)} = ${fq(k >= 4 ? r : '?', L)}` : '';
        return `<div class="bigq">${fq(a, b)} ${op} ${fq(c, d)}</div>${k >= 1 ? `<div class="bigq fstep">= ${line2}</div>` : `<div class="bigq fstep">= ${fq('?', Q)} ${op} ${fq('?', Q)}</div>`}`;
      },
    };
  }
}

export function mulDivTask(scale = 1) {
  const b = rnd(2, scale > 1 ? 9 : 6), d = rnd(2, scale > 1 ? 9 : 6);
  const a = rnd(1, b - 1 || 1), c = rnd(1, d - 1 || 1);
  const t = rnd(0, scale < 1 ? 1 : 2);
  if (t === 0) {
    return {
      steps: [
        keypad(`Mnożenie: licznik razy licznik. Ile to ${a} × ${c}?`, a * c, `Liczniki mnożysz przez siebie: ${a} × ${c} = <b>${a * c}</b>.`),
        keypad(`Mianownik razy mianownik. Ile to ${b} × ${d}?`, b * d, `Mianowniki też mnożysz: ${b} × ${d} = <b>${b * d}</b>.`),
      ],
      visual: k => `<div class="bigq">${fq(a, b)} × ${fq(c, d)} = ${fq(k >= 1 ? a * c : '?', k >= 2 ? b * d : '?')}</div>`,
    };
  }
  if (t === 1) {
    const n = rnd(2, scale > 1 ? 9 : 5), q = rnd(2, scale > 1 ? 8 : 5);
    return one(`<div class="bigq">${n} : ${fq(1, q)} = ?</div>`, keypad(`Ile razy ${fq(1, q)} mieści się w ${n}?`, n * q,
      `W jednej całości mieści się ${q} kawałków po ${fq(1, q)}, więc w ${n} całościach: ${n} × ${q} = <b>${n * q}</b>.`));
  }
  return {
    steps: [
      choice(`Dzielenie zamieniasz na mnożenie przez <b>odwrotność</b>. Jak wygląda odwrotność ${c}/${d}?`, `${d}/${c}`, [`${c}/${d}`, `1/${d}`, `${d}/1`],
        `Odwrotność to ułamek „do góry nogami”: ${c}/${d} → <b>${d}/${c}</b>.`),
      keypad(`Teraz ${fq(a, b)} × ${fq(d, c)}. Licznik wyniku?`, a * d, `${a} × ${d} = <b>${a * d}</b>.`),
      keypad('Mianownik wyniku?', b * c, `${b} × ${c} = <b>${b * c}</b>.`),
    ],
    visual: k => `<div class="bigq">${fq(a, b)} : ${fq(c, d)}</div><div class="bigq fstep">= ${fq(a, b)} × ${fq(k >= 1 ? d : '?', k >= 1 ? c : '?')} = ${fq(k >= 2 ? a * d : '?', k >= 3 ? b * c : '?')}</div>`,
  };
}

// Zamiana na dziesiętny: rozszerzanie do 10/100/1000
const TO_DEC = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10], [1, 20], [7, 20], [9, 20], [1, 25], [6, 25], [3, 50], [1, 8], [3, 8], [5, 8]];
export function toDecimalTask(scale = 1) {
  const pool = scale < 1 ? TO_DEC.slice(0, 9) : scale > 1 ? TO_DEC : TO_DEC.slice(0, 15);
  const [a, b] = pick(pool);
  const D = [10, 100, 1000].find(x => x % b === 0), m = D / b, n = a * m, v = dec(a / b);
  return {
    steps: [
      keypad(`Krok 1: rozszerz do mianownika ${D}. ${fq(a, b)} = ${fq('?', D)}`, n,
        `${D} : ${b} = ${m}, więc licznik też razy ${m}: ${a} × ${m} = <b>${n}</b>.`),
      choice(`Krok 2: ${fq(n, D)} zapisz z przecinkiem.`, v, [dec(n / (D * 10)), dec(n / (D / 10)), `${a},${b}`],
        `Mianownik ${D} ma ${String(D).length - 1} ${D === 10 ? 'zero' : 'zera'}, więc po przecinku są ${String(D).length - 1} ${D === 10 ? 'cyfra' : 'cyfry'}: <b>${v}</b>.`),
    ],
    visual: k => `<div class="bigq">${fq(a, b)} = ${fq(k >= 1 ? n : '?', D)} = ${k >= 2 ? v : '?'}</div>`,
  };
}

// ---------------- Wartość wyrażenia (do bossa krainy) ----------------
function exprValueQ(scale) {
  const t = E.generate(scale > 1 ? 'boss' : 'parens', scale);
  let x = t; while (!E.isDone(x)) x = E.applyOp(x, E.validOps(x)[0]);
  const v = x[0].v;
  let naive = t.filter(z => z.t !== '(' && z.t !== ')');
  let acc = naive[0].v; for (let i = 1; i < naive.length; i += 2) acc = E.calc(acc, naive[i].v, naive[i + 1].v);
  return one(big(E.toText(t) + ' = ?'), choice('Pamiętaj o kolejności działań!', v, [Number.isInteger(acc) && acc >= 0 ? acc : v + 3, v + 10, Math.abs(v - 2)],
    'Nawiasy → mnożenie i dzielenie od lewej → dodawanie i odejmowanie od lewej.'));
}

// ---------------- Rejestr ----------------
const mix = (...fs) => scale => pick(fs)(scale);
export const GEN = {
  'liczby.place': mix(placeValueQ, placeValueQ, howManyQ),
  'liczby.expand': mix(expandQ, roundQ, compareQ),
  'liczby.boss': mix(placeValueQ, howManyQ, expandQ, roundQ, compareQ),
  'tabliczka.easy': s => timesQ([1, 2, 5, 10], s),
  'tabliczka.mid': s => timesQ([3, 4, 9], s),
  'tabliczka.hard': s => timesQ([6, 7, 8], s),
  'tabliczka.boss': s => timesQ([2, 3, 4, 5, 6, 7, 8, 9], s, true),
  'reszta.m1': remDivTask,
  'reszta.m2': mix(remDivTask, remStoryQ, remStoryQ),
  'reszta.boss': mix(remDivTask, remDivTask, remStoryQ),
  'prawa.comm': mix(commQ, commQ, sameAsQ),
  'prawa.dist': distQ,
  'prawa.boss': mix(commQ, distQ, sameAsQ),
  'pisemne.add': genAdd,
  'pisemne.sub': genSub,
  'pisemne.mul': genMul,
  'pisemne.div': genDiv,
  'podziel.rules': divRuleQ,
  'podziel.prime': mix(primeQ, factorQ),
  'podziel.boss': mix(nwdQ, nwdQ, divRuleQ, factorQ),
  'ujemne.add': mix(negAddQ, negAddQ, negCompareQ),
  'ujemne.mul': mix(negMulQ, negMulQ, negSubNegQ),
  'ujemne.boss': mix(negAddQ, negMulQ, negSubNegQ, negCompareQ),
  'ulamki.see': mix(seeFracQ, seeFracQ, compareFracQ),
  'ulamki.simplify': mix(simplifyQ, simplifyQ, compareFracQ),
  'ulamki.common': mix(commonDenomTask, commonDenomTask, commonDenomTask, fracOpsQ),
  'ulamki.muldiv': mulDivTask,
  'ulamki.dec': mix(toDecimalTask, toDecimalTask, decimalQ),
  'ulamki.boss': mix(commonDenomTask, commonDenomTask, mulDivTask, simplifyQ, toDecimalTask, fracOpsQ),
  'neon.boss': mix(placeValueQ, roundQ, remDivTask, s => timesQ([6, 7, 8, 9], s, true), distQ, genMul, genDiv, exprValueQ, nwdQ, divRuleQ, negAddQ, negMulQ, commonDenomTask, mulDivTask, simplifyQ, toDecimalTask),
};
