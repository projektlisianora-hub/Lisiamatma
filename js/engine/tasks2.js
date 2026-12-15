// Generatory zadań: Archiwum Pojęć i Wieże Potęg.
// Zapis potęg: "2^5", "2^−3", "8^(1/3)" (fmt zamienia na indeks górny).
import { rnd, pick, shuffle, choice, keypad, big, one, dec, fq, gcd } from './tasks.js';
import { numberLine, signed, spaced } from '../visuals.js';

const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const subN = n => String(n).split('').map(c => SUBS[+c]).join('');
const log = (b, x) => `log${subN(b)} ${x}`;

// =================== ARCHIWUM POJĘĆ ===================
const NAMES = {
  '+': ['składnik', 'składnik', 'suma'],
  '−': ['odjemna', 'odjemnik', 'różnica'],
  '×': ['czynnik', 'czynnik', 'iloczyn'],
  ':': ['dzielna', 'dzielnik', 'iloraz'],
};
const ALL_NAMES = ['składnik', 'suma', 'odjemna', 'odjemnik', 'różnica', 'czynnik', 'iloczyn', 'dzielna', 'dzielnik', 'iloraz'];

function opNamesQ() {
  const op = pick(['+', '−', '×', ':']);
  let a = rnd(2, 12), b = rnd(2, 12);
  if (op === '−' && a < b) [a, b] = [b, a];
  if (op === ':') a = a * b;
  const r = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b;
  const nums = [a, b, r];
  let k = rnd(0, 2);
  if (op === '+' || op === '×') k = pick([0, 2]);
  const name = NAMES[op][k];
  const shown = nums.map((n, i) => (i === k ? `<span class="hl">${n}</span>` : n));
  const wrong = shuffle(ALL_NAMES.filter(n => n !== name && !(op === '+' && n === 'składnik') && !(op === '×' && n === 'czynnik')));
  const same = NAMES[op].filter(n => n !== name);
  return one(big(`${shown[0]} ${op} ${shown[1]} = ${shown[2]}`), choice('Jak nazywa się podświetlona liczba?', name, [...same, ...wrong],
    `W działaniu ${op === '+' ? 'dodawania' : op === '−' ? 'odejmowania' : op === '×' ? 'mnożenia' : 'dzielenia'}: ${NAMES[op].join(', ')} (wynik to <b>${NAMES[op][2]}</b>).`));
}
function opNameReverseQ() {
  const t = pick([
    ['Suma liczb 8 i 5 to…', 13, [3, 40, 85]], ['Różnica liczb 20 i 4 to…', 16, [24, 80, 5]],
    ['Iloczyn liczb 6 i 7 to…', 42, [13, 1, 67]], ['Iloraz liczb 36 i 4 to…', 9, [32, 40, 144]],
    ['Liczba o 3 większa od 9 to…', 12, [27, 6, 3]], ['Liczba 3 razy większa od 9 to…', 27, [12, 3, 6]],
    ['Połowa iloczynu 4 i 5 to…', 10, [20, 4.5, 9]], ['Kwadrat liczby 6 to…', 36, [12, 66, 3]],
  ]);
  return one(big(t[0]), choice('Przetłumacz słowa na działanie.', t[1], t[2].map(x => String(x).replace('.', ',')),
    'Suma: dodawanie, różnica: odejmowanie, iloczyn: mnożenie, iloraz: dzielenie.'));
}
function fracPartsQ() {
  const b = rnd(3, 12), a = rnd(1, b - 1);
  const k = pick(['licznik', 'mianownik', 'kreska']);
  if (k === 'kreska') return one(big(`${a}/${b}`), choice('Co oznacza <b>kreska ułamkowa</b>?', 'dzielenie', ['mnożenie', 'odejmowanie', 'dodawanie'],
    `Kreska ułamkowa to znak dzielenia: ${a}/${b} = ${a} : ${b}.`));
  const ans = k === 'licznik' ? a : b;
  return one(big(`${a}/${b}`), choice(`Ile wynosi <b>${k}</b> tego ułamka?`, ans, [k === 'licznik' ? b : a, a + b, b - a],
    'Licznik jest na górze (ile części bierzemy), mianownik na dole (na ile części dzielimy).'));
}
function digitNumberQ() {
  const n = rnd(100, 9999), s = String(n);
  const t = pick([0, 1, 2]);
  if (t === 0) return one(big(spaced(n)), choice('Z ilu <b>cyfr</b> składa się ta liczba?', s.length, [s.length + 1, s.length - 1, n % 10 + 10], 'Cyfry to znaki 0–9, z których budujemy liczby. Policz je.'));
  if (t === 1) return one(big('Ile jest różnych <b>cyfr</b> w systemie dziesiątkowym?'), choice('Cyfry to 0, 1, 2, …', 10, [9, 11, 100], 'Cyfry to 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, czyli <b>10</b> znaków. Liczb jest nieskończenie wiele.'));
  const ev = 2 * rnd(10, 400);
  return one(big('Która liczba jest <b>parzysta</b>?'), choice('Parzysta dzieli się przez 2.', ev, [ev + 1, ev + 3, ev - 1].map(x => x + 0), 'Liczba parzysta kończy się cyfrą 0, 2, 4, 6 lub 8.'));
}

// Zbiory liczb
const SETS = ['naturalnych', 'całkowitych', 'wymiernych', 'rzeczywistych'];
const SAMPLES = [
  ['7', 0], ['0', 0], ['125', 0], ['−4', 1], ['−1', 1], ['−30', 1], ['3/4', 2], ['−2/5', 2], ['0,25', 2], ['1,(3)', 2], ['−0,5', 2],
  ['√2', 3], ['π', 3], ['√5', 3], ['−√3', 3], ['√16', 0], ['−√9', 1], ['12/4', 0],
];
function setQ() {
  const [x, k] = pick(SAMPLES);
  const note = { '√16': ' (√16 = 4)', '−√9': ' (−√9 = −3)', '12/4': ' (12/4 = 3)', '1,(3)': ' (okres: 1,333… = 4/3)' }[x] || '';
  const nm = ['naturalnych (ℕ)', 'całkowitych (ℤ)', 'wymiernych (ℚ)', 'niewymiernych (ℝ∖ℚ)'];
  return one(big(x), choice('Do którego <b>najmniejszego</b> zbioru należy ta liczba?', nm[k], nm.filter((_, i) => i !== k),
    `${x}${note} należy do zbioru liczb ${nm[k]}. ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ: każdy zbiór mieści się w następnym.`));
}
function irrationalQ() {
  const irr = pick(['√2', '√3', 'π', '√7', '√10', '2√5']);
  const rat = shuffle(['√9', '0,75', '1/3', '√25', '−8', '2,5', '√36', '0,(6)']).slice(0, 3);
  return one(big('Która liczba jest <b>niewymierna</b>?'), choice('Niewymiernej nie da się zapisać jako ułamek a/b.', irr, rat,
    `${irr} ma nieskończone rozwinięcie bez okresu, więc jest niewymierna. A np. √9 = 3, a 0,(6) = 2/3 to liczby wymierne.`));
}
function setSymbolQ() {
  const t = pick([
    ['ℕ', 'liczby naturalne'], ['ℤ', 'liczby całkowite'], ['ℚ', 'liczby wymierne'], ['ℝ', 'liczby rzeczywiste'],
  ]);
  const other = ['liczby naturalne', 'liczby całkowite', 'liczby wymierne', 'liczby rzeczywiste'].filter(x => x !== t[1]);
  return one(big(t[0]), choice('Co oznacza ten symbol?', t[1], other,
    'ℕ: naturalne (0, 1, 2…), ℤ: całkowite (…, −1, 0, 1…), ℚ: wymierne (ułamki), ℝ: rzeczywiste (wszystkie z osi liczbowej).'));
}

// Przedziały i symbole
const br = (a, b, l, r) => `${l ? '[' : '('}${signed(a)}, ${signed(b)}${r ? ']' : ')'}`;
function intervalLine(a, b, l, r) {
  const lo = Math.min(a, -1) - 2, hi = Math.max(b, 1) + 2;
  const W = 340, pad = 16, s = (W - 2 * pad) / (hi - lo), X = v => pad + (v - lo) * s;
  let t = '';
  for (let v = lo; v <= hi; v++) t += `<line x1="${X(v)}" x2="${X(v)}" y1="40" y2="50" stroke="var(--mute)"/><text x="${X(v)}" y="66" font-size="11" text-anchor="middle" fill="var(--mute)">${signed(v)}</text>`;
  return `<svg class="vis" viewBox="0 0 ${W} 74" role="img" aria-label="Przedział na osi">
    <line x1="4" x2="${W - 4}" y1="45" y2="45" stroke="var(--mute)" stroke-width="2"/>${t}
    <line x1="${X(a)}" x2="${X(b)}" y1="45" y2="45" stroke="var(--pink)" stroke-width="6"/>
    <circle cx="${X(a)}" cy="45" r="7" fill="${l ? 'var(--pink)' : 'var(--bg)'}" stroke="var(--pink)" stroke-width="3"/>
    <circle cx="${X(b)}" cy="45" r="7" fill="${r ? 'var(--pink)' : 'var(--bg)'}" stroke="var(--pink)" stroke-width="3"/></svg>`;
}
function intervalReadQ() {
  const a = rnd(-6, 2), b = a + rnd(2, 6), l = Math.random() < 0.5, r = Math.random() < 0.5;
  const ans = br(a, b, l, r);
  const all = [br(a, b, true, true), br(a, b, false, false), br(a, b, true, false), br(a, b, false, true)];
  return one(`<div class="bigq">Jaki przedział zaznaczono?</div>${intervalLine(a, b, l, r)}`, choice('Kropka pełna = koniec należy (nawias kwadratowy). Pusta = nie należy (okrągły).', ans, all.filter(x => x !== ans),
    `Lewy koniec ${l ? 'zamalowany → [' : 'pusty → ('}, prawy ${r ? 'zamalowany → ]' : 'pusty → )'}. Wynik: <b>${ans}</b>.`));
}
function intervalMemberQ() {
  const a = rnd(-5, 2), b = a + rnd(3, 7), l = Math.random() < 0.5, r = !l || Math.random() < 0.5;
  const inside = rnd(a + 1, b - 1);
  const edgeOut = !l ? a : !r ? b : null;
  const outs = shuffle([a - 1, b + 1, edgeOut, a - 2, b + 2].filter(x => x !== null)).slice(0, 3);
  return one(big(`Która liczba należy do ${br(a, b, l, r)}?`), choice('Uważaj na końce przedziału!', signed(inside), outs.map(signed),
    `Przedział ${br(a, b, l, r)}: liczby od ${signed(a)} do ${signed(b)}; ${l ? `${signed(a)} należy` : `${signed(a)} NIE należy`}, ${r ? `${signed(b)} należy` : `${signed(b)} NIE należy`}.`));
}
function ineqSymbolQ() {
  const a = rnd(-6, 4);
  const t = pick([['x ≥', true, '['], ['x >', false, '(']]);
  const inf = `${t[2]}${signed(a)}, +∞)`;
  return one(big(`${t[0]} ${signed(a)}`), choice('Zapisz jako przedział.', inf, [`(−∞, ${signed(a)}${t[1] ? ']' : ')'}`, `${t[1] ? '(' : '['}${signed(a)}, +∞)`, `(${signed(a)}, ${signed(a + 1)})`],
    `${t[0]} ${signed(a)} to wszystkie liczby ${t[1] ? 'od' : 'większe od'} ${signed(a)} w prawo, bez końca: <b>${inf}</b>. Przy ∞ zawsze nawias okrągły.`));
}
function elemSymbolQ() {
  const t = pick([
    ['5 ? ℕ', '∈', 'należy'], ['−3 ? ℕ', '∉', 'nie należy'], ['1/2 ? ℤ', '∉', 'nie należy'], ['√2 ? ℚ', '∉', 'nie należy'], ['−7 ? ℤ', '∈', 'należy'], ['0,3 ? ℚ', '∈', 'należy'],
  ]);
  return one(big(t[0]), choice('Jaki symbol wstawić zamiast „?”', t[1], [t[1] === '∈' ? '∉' : '∈', '⊂', '='],
    `∈ znaczy „należy do”, ∉ „nie należy do”. Tutaj liczba ${t[2]} do zbioru, więc <b>${t[1]}</b>.`));
}

// Wartość bezwzględna
function absQ(scale) {
  const t = rnd(0, scale < 1 ? 1 : 3);
  if (t === 0) { const a = rnd(-20, 20); return one(big(`|${signed(a)}| = ?`), keypad('Odległość od zera na osi.', Math.abs(a), `|${signed(a)}| to odległość ${signed(a)} od zera: <b>${Math.abs(a)}</b>. Wartość bezwzględna nigdy nie jest ujemna.`)); }
  if (t === 1) { const a = rnd(1, 9), b = rnd(10, 20); return one(big(`|${a} − ${b}| = ?`), keypad('Najpierw policz w środku.', b - a, `${a} − ${b} = ${signed(a - b)}, a |${signed(a - b)}| = <b>${b - a}</b>.`)); }
  if (t === 2) {
    const a = rnd(-6, 6), d = rnd(1, 5);
    return one(big(`|x − ${signed(a)}| = ${d}`.replace('− −', '+ ')) + numberLine(a - d - 2, a + d + 2, null, null, [a - d, a + d]),
      choice('Które liczby są w odległości ' + d + ' od ' + signed(a) + '?', `${signed(a - d)} i ${signed(a + d)}`, [`${signed(a + d)}`, `${signed(-a - d)} i ${signed(-a + d)}`, `${signed(a - d)}`],
        `|x − a| = d to liczby oddalone o d od a: ${signed(a)} − ${d} = ${signed(a - d)} oraz ${signed(a)} + ${d} = ${signed(a + d)}.`));
  }
  const a = rnd(-9, -1), b = rnd(1, 9);
  return one(big(`|${signed(a)}| + |${b}| = ?`), keypad('Wartość bezwzględna każdej liczby, potem dodaj.', -a + b, `|${signed(a)}| = ${-a}, |${b}| = ${b}, razem <b>${-a + b}</b>.`));
}

// =================== WIEŻE POTĘG ===================
function powCalcQ(scale) {
  const t = rnd(0, 2);
  if (t === 0) {
    let a, n; do { a = rnd(2, scale > 1 ? 12 : 9); n = rnd(2, scale < 1 ? 3 : 4); } while (a ** n > (scale > 1 ? 20000 : 1000));
    return one(big(`${a}^${n} = ?`), keypad('Policz potęgę.', a ** n, `${a}^${n} to ${a} pomnożone przez siebie ${n} razy: ${Array(n).fill(a).join(' · ')} = <b>${a ** n}</b>.`));
  }
  if (t === 1) {
    const n = rnd(2, 7);
    return one(big(`10^${n} = ?`), choice('Ile zer?', '1' + '0'.repeat(n), ['1' + '0'.repeat(n - 1), '1' + '0'.repeat(n + 1), String(10 * n)], `10^${n} to jedynka i <b>${n}</b> zer.`));
  }
  const a = rnd(2, 6), n = pick([2, 3, 4]);
  const v = (-a) ** n, w = -(a ** n);
  const pair = pick([[`(−${a})^${n}`, v], [`−${a}^${n}`, w]]);
  return one(big(`${pair[0]} = ?`), choice('Uważaj na nawias i znak!', signed(pair[1]), [signed(-pair[1]), signed(a * n), signed(-a * n)].filter(x => x !== signed(pair[1])),
    pair[0].startsWith('(') ? `W nawiasie potęgujesz całe −${a}. ${n % 2 ? 'Nieparzysta' : 'Parzysta'} liczba minusów daje ${n % 2 ? 'minus' : 'plus'}: <b>${signed(pair[1])}</b>.`
      : `Bez nawiasu potęgujesz tylko ${a}, a minus zostaje z przodu: −(${a ** n}) = <b>${signed(pair[1])}</b>.`));
}
function powRulesQ(scale) {
  const b = pick(scale < 1 ? [2, 3, 10] : [2, 3, 5, 10, 'x', 'a']);
  const m = rnd(2, 9), n = rnd(2, 6);
  const t = rnd(0, scale < 1 ? 1 : 3);
  const P = e => `${b}^${e}`;
  if (t === 0) return one(big(`${P(m)} · ${P(n)} = ?`), choice('Ta sama podstawa: co z wykładnikami?', P(m + n), [P(m * n), P(m - n), `${typeof b === 'number' ? b * b : b + b}^${m + n}`],
    `Mnożenie potęg o tej samej podstawie: <b>dodajesz</b> wykładniki: ${m} + ${n} = ${m + n}.`));
  if (t === 1) { const M = m + n; return one(big(`${P(M)} : ${P(n)} = ?`), choice('Dzielenie: co z wykładnikami?', P(M - n), [P(M + n), P(M / n === Math.floor(M / n) ? M / n : M * n), `1^${M - n}`],
    `Dzielenie potęg o tej samej podstawie: <b>odejmujesz</b> wykładniki: ${M} − ${n} = ${M - n}.`)); }
  if (t === 2) return one(big(`(${P(m)})^${n} = ?`), choice('Potęga potęgi…', P(m * n), [P(m + n), P(m ** 2), `${b}^${m}${n}`],
    `Potęga potęgi: <b>mnożysz</b> wykładniki: ${m} · ${n} = ${m * n}.`));
  const c = pick([2, 3, 5]); const k = rnd(2, 4);
  return one(big(`(${c}·${b})^${k} = ?`), choice('Potęga iloczynu…', `${c}^${k}·${b}^${k}`, [`${c}·${b}^${k}`, `${c}^${k}·${b}`, `${c * k}·${b}^${k}`],
    `Potęga iloczynu: potęgujesz <b>każdy</b> czynnik: (${c}·${b})^${k} = ${c}^${k}·${b}^${k}.`));
}
function powNegQ(scale, only) {
  const t = only === 'neg' ? rnd(0, 1) : only === 'sci' ? 2 : rnd(0, 2);
  if (t === 0) { const a = pick([2, 3, 4, 5, 10]); const n = rnd(1, a === 10 ? 3 : 3); return one(big(`${a}^−${n} = ?`), choice('Minus w wykładniku = odwrotność.', `1/${a ** n}`, [`−${a ** n}`, `${a ** n}`, `−${a * n}`, `1/${a * n}`, `1/${a ** n * 2}`].filter(x => x !== `1/${a ** n}`),
    `Schodki: ${a}^1 = ${a}, ${a}^0 = 1, ${a}^−1 = 1/${a}${n > 1 ? `, ${a}^−2 = 1/${a * a}` : ''}… Minus w wykładniku = <b>odwróć</b> i potęguj: ${a}^−${n} = (1/${a})^${n} = <b>1/${a ** n}</b>. Liczba NIE robi się ujemna!`)); }
  if (t === 1) { const a = pick([7, 125, '(−3)', '(1/2)', 'x']); return one(big(`${a}^0 = ?`), choice('Wykładnik zero…', '1', ['0', String(a).replace(/[()]/g, ''), '−1'], 'Każda liczba (różna od 0) do potęgi 0 daje <b>1</b>.')); }
  // notacja wykładnicza
  if (Math.random() < 0.5 || scale < 1) {
    const m = rnd(11, 99), e = rnd(3, 8), n = m * 10 ** (e - 1);
    const mant = dec(m / 10);
    return one(big(spaced(n)), choice('Zapisz w notacji wykładniczej.', `${mant} · 10^${e}`, [`${m} · 10^${e - 1}`, `${mant} · 10^${e - 1}`, `${mant} · 10^${e + 1}`],
      `Przesuń przecinek tak, by z przodu była liczba od 1 do 10: ${mant}. Przesunięcie o ${e} miejsc → <b>10^${e}</b>.`));
  }
  const d = rnd(1, 9), e = rnd(2, 6);
  const n = '0,' + '0'.repeat(e - 1) + d;
  return one(big(n), choice('Zapisz w notacji wykładniczej.', `${d} · 10^−${e}`, [`${d} · 10^${e}`, `${d} · 10^−${e - 1}`, `${d} · 10^−${e + 1}`],
    `Cyfra ${d} stoi na ${e}. miejscu po przecinku, więc <b>${d} · 10^−${e}</b>.`));
}
function reciprocalQ() {
  const t = rnd(0, 2);
  if (t === 0) { const a = rnd(2, 12); return one(big(`Odwrotność liczby ${a}`), choice('Odwrotność to liczba, która pomnożona przez tę daje 1.', `1/${a}`, [`−${a}`, `${a}/${a}`, `${a * a}`],
    `${a} · 1/${a} = 1, więc odwrotnością ${a} jest <b>1/${a}</b>. Odwrotność to NIE liczba przeciwna (−${a}).`)); }
  if (t === 1) { const a = rnd(2, 12); return one(big(`Odwrotność liczby 1/${a}`), choice('Zamień licznik z mianownikiem.', a, [`−1/${a}`, `1/${a * a}`, 1],
    `1/${a} · ${a} = 1, więc odwrotnością 1/${a} jest <b>${a}</b>.`)); }
  let a, b; do { b = rnd(2, 9); a = rnd(2, 9); } while (a === b || gcd(a, b) !== 1);
  return one(big(`Odwrotność liczby ${a}/${b}`), choice('Ułamek „do góry nogami”.', `${b}/${a}`, [`−${a}/${b}`, `${a}/${b * b}`, `${a * b}/1`.replace('/1', '')],
    `${a}/${b} · ${b}/${a} = 1. Odwrotność ułamka: zamiana licznika z mianownikiem → <b>${b}/${a}</b>.`));
}
function fracNegPowQ(scale) {
  let a, b; do { b = rnd(2, 5); a = rnd(1, 5); } while (a === b || gcd(a, b) !== 1);
  const n = rnd(1, scale > 1 ? 3 : 2);
  const ans = `${b ** n}/${a ** n}`.replace(/\/1$/, '');
  return one(big(`(${a}/${b})^−${n} = ?`), choice('Najpierw odwróć ułamek, potem potęguj.', ans, [`${a ** n}/${b ** n}`, `−${a ** n}/${b ** n}`, `${b * n}/${a * n}`.replace(/\/1$/, '')].filter(x => x !== ans),
    `Minus w wykładniku odwraca ułamek: (${a}/${b})^−${n} = (${b}/${a})^${n} = <b>${ans}</b>.`));
}
const SQF = [2, 3, 5, 6, 7, 10, 11];
export function extractTask(scale = 1) {
  const s = rnd(2, scale < 1 ? 5 : scale > 1 ? 12 : 8), k = pick(SQF), n = s * s * k;
  return {
    steps: [
      keypad(`Krok 1: jaki <b>największy kwadrat</b> (4, 9, 16, 25, 36…) dzieli ${n}?`, s * s,
        `${n} : ${s * s} = ${k}, a w ${k} nie ma już żadnego kwadratu. Największy kwadrat to <b>${s * s}</b>.`),
      keypad(`Krok 2: √${s * s} = ?`, s, `${s} · ${s} = ${s * s}, więc √${s * s} = <b>${s}</b>. Ta liczba wychodzi przed pierwiastek.`),
      keypad(`Krok 3: co zostaje <b>pod</b> pierwiastkiem?`, k, `${n} = ${s * s} · ${k}. Pod pierwiastkiem zostaje <b>${k}</b>.`),
    ],
    visual: kk => `<div class="bigq">√${n} = √(${kk >= 1 ? s * s : '?'} · ${kk >= 1 ? k : '?'})</div><div class="bigq fstep">= ${kk >= 2 ? s : '?'}√${kk >= 3 ? k : '?'}</div>`,
  };
}
function compareRootsQ() {
  let a, b, c, d; do { a = rnd(2, 6); b = pick(SQF); c = rnd(2, 6); d = pick(SQF); } while (a * a * b === c * c * d || (a === c && b === d));
  const L = a * a * b, P = c * c * d;
  return one(big(`${a}√${b} czy ${c}√${d}?`), choice('Która liczba jest większa? Wprowadź czynnik pod pierwiastek.', L > P ? `${a}√${b}` : `${c}√${d}`, [L > P ? `${c}√${d}` : `${a}√${b}`, 'są równe', 'nie da się porównać'],
    `Wprowadzasz liczbę pod pierwiastek, podnosząc ją do kwadratu: ${a}√${b} = √${L}, ${c}√${d} = √${P}. ${L > P ? L : P} > ${L > P ? P : L}, więc większa jest <b>${L > P ? `${a}√${b}` : `${c}√${d}`}</b>.`));
}
function rootQ(scale) {
  const t = rnd(0, 2);
  if (t === 0) { const a = rnd(2, scale > 1 ? 25 : 15); return one(big(`√${a * a} = ?`), keypad('Jaka liczba do kwadratu daje tę liczbę?', a, `${a} · ${a} = ${a * a}, więc √${a * a} = <b>${a}</b>.`)); }
  if (t === 1) { const a = rnd(2, scale > 1 ? 10 : 6); const neg = scale >= 1 && Math.random() < 0.3; return one(big(`∛${neg ? '−' : ''}${a ** 3} = ?`), keypad('Jaka liczba do sześcianu daje tę liczbę?', (neg ? '−' : '') + a, `${neg ? '(−' + a + ')' : a}^3 = ${neg ? '−' : ''}${a ** 3}, więc wynik to <b>${neg ? '−' : ''}${a}</b>.`, neg)); }
  let n; do n = rnd(5, scale > 1 ? 400 : 120); while (Number.isInteger(Math.sqrt(n)));
  const lo = Math.floor(Math.sqrt(n));
  return one(big(`√${n}`), choice('Między którymi liczbami całkowitymi leży?', `${lo} i ${lo + 1}`, [`${lo - 1} i ${lo}`, `${lo + 1} i ${lo + 2}`, `${Math.floor(n / 2)} i ${Math.floor(n / 2) + 1}`],
    `${lo}² = ${lo * lo} < ${n} < ${(lo + 1) ** 2} = ${lo + 1}², więc √${n} leży między <b>${lo} i ${lo + 1}</b>.`));
}
function rootOpsQ(scale) {
  const t = rnd(0, scale < 1 ? 1 : 2);
  if (t === 0) {
    const k = pick([2, 3, 5, 6, 7]); const a = rnd(2, 6); const n = a * a * k;
    return one(big(`√${n} = ?`), choice('Wyłącz czynnik przed pierwiastek.', `${a}√${k}`, [`${k}√${a}`, `${a * a}√${k}`, `${a}√${k * a}`],
      `Rozbij na kwadrat i resztę: √${n} = √(${a * a} · ${k}) = √${a * a} · √${k} = <b>${a}√${k}</b>.`));
  }
  if (t === 1) {
    const a = pick([2, 3, 5]), b = a * pick([2, 8, 18, 3, 12]).valueOf();
    const p = Math.sqrt(a * b);
    if (!Number.isInteger(p)) return rootOpsQ(scale);
    return one(big(`√${a} · √${b} = ?`), keypad('Pierwiastki pomnóż pod jednym pierwiastkiem.', p, `√${a} · √${b} = √${a * b} = <b>${p}</b>.`));
  }
  const k = pick([2, 3, 5, 6]), a = rnd(1, 6), c = a === 1 ? '' : a;
  return one(big(`${a} / √${k} = ?`), choice('Usuń niewymierność z mianownika.', `${c}√${k} / ${k}`, [`${a} / ${k}`, `${c}√${k}`, `√${k} / ${a === 1 ? k * 2 : a}`],
    `Pomnóż licznik i mianownik przez √${k}: ${a}·√${k} / (√${k}·√${k}) = <b>${c}√${k} / ${k}</b>. W mianowniku nie zostaje pierwiastek.`));
}
const ROOTS = [[4, 2], [9, 2], [16, 2], [25, 2], [8, 3], [27, 3], [64, 3], [16, 4], [32, 5], [81, 4], [125, 3], [100, 2]];
function ratExpQ(scale) {
  const t = rnd(0, 2);
  if (t === 0) { const [x, n] = pick(ROOTS); const r = Math.round(x ** (1 / n)); return one(big(`${x}^(1/${n}) = ?`), keypad(`To samo co pierwiastek stopnia ${n}.`, r, `${x}^(1/${n}) = ${n === 2 ? '√' : n === 3 ? '∛' : `pierwiastek ${n}. stopnia z `}${x} = <b>${r}</b>, bo ${r}^${n} = ${x}.`)); }
  if (t === 1) {
    const [x, n] = pick(ROOTS.filter(r => r[0] <= 64)); const m = rnd(2, 3); const r = Math.round(x ** (1 / n)) ** m;
    return one(big(`${x}^(${m}/${n}) = ?`), keypad('Najpierw pierwiastek, potem potęga.', r, `Mianownik ${n} to pierwiastek: ${Math.round(x ** (1 / n))}. Licznik ${m} to potęga: ${Math.round(x ** (1 / n))}^${m} = <b>${r}</b>.`));
  }
  const n = pick([2, 3]); const sym = n === 2 ? '√x' : '∛x';
  return one(big(`${sym} = x^?`), choice('Pierwiastek jako potęga.', `x^(1/${n})`, [`x^${n}`, `x^−${n}`, `${n}x`],
    `Pierwiastek stopnia ${n} to potęga o wykładniku <b>1/${n}</b>.`));
}
function logQ(scale) {
  const t = rnd(0, scale < 1 ? 1 : 3);
  if (t <= 1) {
    const b = pick([2, 3, 5, 10]); const maxE = b === 2 ? 7 : b === 10 ? 5 : 4;
    const e = t === 0 ? rnd(1, maxE) : -rnd(1, 3);
    const x = e >= 0 ? String(b ** e) : `1/${b ** -e}`;
    return one(big(`${log(b, x)} = ?`), keypad(`Do jakiej potęgi podnieść ${b}, żeby dostać ${x}?`, signed(e),
      `${b}^${signed(e)} = ${x}, więc ${log(b, x)} = <b>${signed(e)}</b>. Logarytm to pytanie o wykładnik.`, e < 0));
  }
  if (t === 2) {
    const b = pick([2, 3]); const m = rnd(1, 3), n = rnd(1, 3);
    return one(big(`${log(b, b ** m)} + ${log(b, b ** n)} = ${log(b, '?')}`), keypad('Suma logarytmów = logarytm iloczynu.', b ** (m + n),
      `log(a) + log(c) = log(a · c): ${b ** m} · ${b ** n} = <b>${b ** (m + n)}</b>.`));
  }
  const b = pick([2, 10]); const k = rnd(2, 4), e = rnd(1, 3);
  return one(big(`${log(b, `${b ** e}^${k}`)} = ?`), keypad('Wykładnik liczby logarytmowanej wychodzi przed logarytm.', k * e,
    `${log(b, `x^${k}`)} = ${k} · ${log(b, 'x')}. ${log(b, b ** e)} = ${e}, więc ${k} · ${e} = <b>${k * e}</b>.`));
}

const mix = (...fs) => s => pick(fs)(s);
export const GEN2 = {
  'arch.nazwy1': mix(opNamesQ, opNamesQ, opNameReverseQ),
  'arch.nazwy2': mix(fracPartsQ, fracPartsQ, digitNumberQ),
  'arch.zbiory1': mix(setQ, setQ, setSymbolQ),
  'arch.zbiory2': mix(irrationalQ, setQ),
  'arch.symbole1': mix(intervalReadQ, intervalReadQ, elemSymbolQ),
  'arch.symbole2': mix(intervalMemberQ, ineqSymbolQ),
  'arch.modul1': s => absQ(Math.min(s, 0.6)),
  'arch.modul2': absQ,
  'arch.boss': mix(opNamesQ, fracPartsQ, setQ, irrationalQ, intervalReadQ, intervalMemberQ, ineqSymbolQ, elemSymbolQ, absQ),
  'wieze.pot1': s => powCalcQ(s),
  'wieze.pot2': mix(powCalcQ, powCalcQ),
  'wieze.rules1': s => powRulesQ(Math.min(s, 0.6)),
  'wieze.rules2': powRulesQ,
  'wieze.neg1': mix(s => powNegQ(s, 'neg'), s => powNegQ(s, 'neg'), reciprocalQ, fracNegPowQ),
  'wieze.neg2': mix(s => powNegQ(s, 'sci'), s => powNegQ(s, 'sci'), fracNegPowQ),
  'wieze.root1': rootQ,
  'wieze.root2': mix(rootQ, rootQ),
  'wieze.rootops1': mix(extractTask, extractTask, compareRootsQ),
  'wieze.rootops2': rootOpsQ,
  'wieze.ratexp1': ratExpQ,
  'wieze.ratexp2': mix(ratExpQ, rootOpsQ),
  'wieze.log1': s => logQ(Math.min(s, 0.6)),
  'wieze.log2': logQ,
  'wieze.boss': mix(powCalcQ, powRulesQ, powNegQ, fracNegPowQ, rootQ, extractTask, rootOpsQ, ratExpQ, logQ),
};
void gcd; void fq;
