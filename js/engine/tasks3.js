// Generatory zadań: Labirynt Równań (wyrażenia, wzory skróconego mnożenia, równania, nierówności, wzory, układy, procenty).
import { rnd, pick, shuffle, choice, keypad, big, one, dec } from './tasks.js';
import { signed } from '../visuals.js';

// ---- zapis wyrażeń ----
const coef = (a, v = 'x') => (a === 1 ? v : a === -1 ? `−${v}` : `${signed(a)}${v}`);
// a·x + b  ->  "3x + 2", "−x − 4", "5"
export function lin(a, b, v = 'x') {
  if (a === 0) return signed(b);
  const t = coef(a, v);
  return b === 0 ? t : `${t} ${b > 0 ? '+' : '−'} ${Math.abs(b)}`;
}
const addTxt = (n, unit = '') => (n >= 0 ? `dodaj ${n}${unit} do obu stron` : `odejmij ${-n}${unit} od obu stron`);
const xs = n => (n === 1 ? 'x' : `${n}x`);

// =========== Wyrażenia algebraiczne ===========
function exprValueQ(scale) {
  const a = rnd(-5, 6) || 2, b = rnd(-9, 9), x = rnd(scale < 1 ? 1 : -5, 6);
  const sq = scale > 1 && Math.random() < 0.5;
  if (sq) {
    const v = x * x + a * x + b;
    return one(big(`x^2 ${a >= 0 ? '+' : '−'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x ${b >= 0 ? '+' : '−'} ${Math.abs(b)}<br><span class="mute" style="font-size:.6em">dla x = ${signed(x)}</span>`),
      keypad('Podstaw liczbę za x i policz.', signed(v), `Za x wstawiasz ${signed(x)} (w nawiasie!): (${signed(x)})^2 ${a >= 0 ? '+' : '−'} ${Math.abs(a)}·(${signed(x)}) ${b >= 0 ? '+' : '−'} ${Math.abs(b)} = <b>${signed(v)}</b>.`, true));
  }
  const v = a * x + b;
  return one(big(`${lin(a, b)}<br><span class="mute" style="font-size:.6em">dla x = ${signed(x)}</span>`),
    keypad('Podstaw liczbę za x i policz.', signed(v), `${signed(a)} · (${signed(x)}) ${b >= 0 ? '+' : '−'} ${Math.abs(b)} = ${signed(a * x)} ${b >= 0 ? '+' : '−'} ${Math.abs(b)} = <b>${signed(v)}</b>.`, true));
}
function reduceQ() {
  const a = rnd(2, 9), b = rnd(-6, 6) || 1, c = rnd(1, 9), d = rnd(1, 9);
  const s1 = pick(['+', '−']), s2 = pick(['+', '−']);
  const X = a + b, C = (s1 === '+' ? c : -c) + (s2 === '+' ? d : -d);
  const txt = `${a}x ${s1} ${c} ${b >= 0 ? '+' : '−'} ${xs(Math.abs(b))} ${s2} ${d}`;
  const ans = lin(X, C);
  return one(big(txt), choice('Zredukuj wyrazy podobne: x-y z x-ami, liczby z liczbami.', ans,
    [lin(X, C + 1), lin(X + 1, C), lin(a, C), lin(X, C - 2), `${X + C}x`].filter(w => w !== ans),
    `x-y: ${a}x ${b >= 0 ? '+' : '−'} ${xs(Math.abs(b))} = ${coef(X)}. Liczby: ${s1 === '+' ? '' : '−'}${c} ${s2} ${d} = ${signed(C)}. Wynik: <b>${ans}</b>.`));
}
function distribQ() {
  const k = pick([2, 3, 4, 5, -2, -3]), a = rnd(1, 6), b = rnd(-9, 9) || 4;
  const ans = lin(k * a, k * b);
  const kk = k < 0 ? `(${signed(k)})` : k;
  return one(big(`${signed(k)}(${lin(a, b)})`), choice('Pomnóż liczbę przed nawiasem przez KAŻDY wyraz w nawiasie.', ans,
    [lin(k * a, b), lin(k * a, -k * b), lin(a + k, b + k)],
    `${kk} · ${xs(a)} = ${coef(k * a)}, ${kk} · (${signed(b)}) = ${signed(k * b)}. Wynik: <b>${ans}</b>.${k < 0 ? ' Minus przed nawiasem zmienia znaki w środku!' : ''}`));
}

// =========== Wzory skróconego mnożenia ===========
function squareQ(scale) {
  const b = rnd(1, scale > 1 ? 12 : 9), plus = Math.random() < 0.5;
  const v = pick(['x', 'a', 'y']);
  const ans = `${v}^2 ${plus ? '+' : '−'} ${2 * b}${v} + ${b * b}`;
  return one(big(`(${v} ${plus ? '+' : '−'} ${b})^2 = ?`), choice('Użyj wzoru na kwadrat sumy/różnicy.', ans,
    [`${v}^2 + ${b * b}`, `${v}^2 ${plus ? '+' : '−'} ${b}${v} + ${b * b}`, `${v}^2 ${plus ? '−' : '+'} ${2 * b}${v} + ${b * b}`, `${v}^2 ${plus ? '+' : '−'} ${b * b}`],
    `(a ${plus ? '+' : '−'} b)^2 = a^2 ${plus ? '+' : '−'} 2ab + b^2. Tu a = ${v}, b = ${b}: ${v}^2 ${plus ? '+' : '−'} 2·${b}·${v} + ${b * b}. Nie zapominaj o środkowym wyrazie!`));
}
function diffSqQ() {
  const b = rnd(2, 12), v = pick(['x', 'a', 'y']);
  if (Math.random() < 0.5) {
    return one(big(`(${v} − ${b})(${v} + ${b}) = ?`), choice('Różnica kwadratów.', `${v}^2 − ${b * b}`, [`${v}^2 + ${b * b}`, `${v}^2 − ${2 * b}${v} − ${b * b}`, `${v}^2 − ${2 * b}`],
      `(a − b)(a + b) = a^2 − b^2: <b>${v}^2 − ${b * b}</b>. Środkowe wyrazy się skracają.`));
  }
  return one(big(`${v}^2 − ${b * b} = ?`), choice('Rozłóż na iloczyn.', `(${v} − ${b})(${v} + ${b})`, [`(${v} − ${b})^2`, `(${v} + ${b})^2`, `(${v} − ${b * b})(${v} + 1)`],
    `${b * b} = ${b}^2, więc a^2 − b^2 = (a − b)(a + b): <b>(${v} − ${b})(${v} + ${b})</b>.`));
}
function mentalSqQ() {
  const t = pick([20, 30, 40, 50, 60, 70, 80, 90, 100]), d = pick([1, 2, -1, -2]);
  const n = t + d;
  return one(big(`${n}^2 = ?`), keypad(`Policz sprytnie: (${t} ${d > 0 ? '+' : '−'} ${Math.abs(d)})^2.`, n * n,
    `(${t} ${d > 0 ? '+' : '−'} ${Math.abs(d)})^2 = ${t * t} ${d > 0 ? '+' : '−'} ${2 * t * Math.abs(d)} + ${d * d} = <b>${n * n}</b>.`));
}

// =========== Równania liniowe krok po kroku ===========
const eqLine = (L, R) => `<div class="eqline">${L} = ${R}</div>`;
export function equationTask(scale = 1) {
  if (scale < 1 || Math.random() < 0.3) {
    // a x + b = c
    const a = rnd(2, 6), x = rnd(1, 10), b = rnd(-15, 15) || 3, c = a * x + b;
    const lines = [eqLine(lin(a, b), c), eqLine(xs(a), c - b), eqLine('x', `${c - b} : ${a}`)];
    return {
      steps: [
        choice(`Krok 1: pozbądź się liczby ${signed(b)} z lewej strony.`, addTxt(-b), [addTxt(b), `podziel obie strony przez ${b}`, `pomnóż obie strony przez ${a}`],
          `Żeby z lewej zniknęło ${signed(b)}, robisz działanie odwrotne: <b>${addTxt(-b)}</b>. Co robisz z jedną stroną, robisz z drugą!`),
        choice(`Krok 2: jak zostawić samo x?`, `podziel obie strony przez ${a}`, [`odejmij ${a} od obu stron`, `pomnóż obie strony przez ${a}`, `podziel tylko lewą stronę przez ${a}`],
          `${xs(a)} to ${a} razy x. Odwrotność mnożenia to dzielenie: <b>podziel obie strony przez ${a}</b>.`),
        keypad('Krok 3: ile wynosi x?', signed(x), `${c - b} : ${a} = <b>${signed(x)}</b>. Sprawdź: ${a} · ${signed(x)} ${b > 0 ? '+' : '−'} ${Math.abs(b)} = ${c}. ✓`, true),
      ],
      visual: k => `<div class="eqs">${lines.slice(0, k + 1).join('')}${k >= 3 ? eqLine('x', `<b style="color:var(--lime)">${signed(x)}</b>`) : ''}</div>`,
    };
  }
  // a x + b = c x + d
  for (;;) {
    const a = rnd(-4, 8), c = rnd(-4, 8), x = rnd(scale > 1 ? -9 : 1, 9), b = rnd(-12, 12), d0 = 0;
    if (!a || !c || a === c || a - c === 1) continue;
    const d = (a - c) * x + b - c * 0 + d0;
    if (Math.abs(d) > 40) continue;
    const A = a - c, R = d - b;
    const lines = [eqLine(lin(a, b), lin(c, d)), eqLine(lin(A, b), signed(d)), eqLine(coef(A), signed(R)), eqLine('x', `${signed(R)} : ${A < 0 ? `(${A})`.replace('-', '−') : A}`)];
    return {
      steps: [
        choice(`Krok 1: przenieś x-y na lewą stronę. Co robisz z ${coef(c)} po prawej?`, addTxt(-c, 'x'), [addTxt(c, 'x'), `podziel obie strony przez ${signed(c)}`, `podziel tylko lewą stronę przez ${a}`],
          `Żeby ${coef(c)} zniknęło z prawej: <b>${addTxt(-c, 'x')}</b>. Z lewej: ${coef(a)} ${-c >= 0 ? '+' : '−'} ${xs(Math.abs(c))} = ${coef(A)}.`),
        choice(`Krok 2: przenieś liczby na prawą stronę.`, addTxt(-b), [addTxt(b), `pomnóż obie strony przez ${b || 2}`, `podziel tylko prawą stronę przez ${A}`],
          `Żeby ${signed(b)} zniknęło z lewej: <b>${addTxt(-b)}</b>. Z prawej: ${signed(d)} ${-b >= 0 ? '+' : '−'} ${Math.abs(b)} = ${signed(R)}.`),
        choice(`Krok 3: zostaw samo x.`, `podziel obie strony przez ${signed(A)}`, [`odejmij ${signed(A)} od obu stron`, `pomnóż obie strony przez ${signed(A)}`, `podziel tylko lewą stronę przez ${signed(A)}`],
          `${coef(A)} to ${signed(A)} razy x, więc <b>dzielisz obie strony przez ${signed(A)}</b>.`),
        keypad('Krok 4: ile wynosi x?', signed(x), `${signed(R)} : ${signed(A)} = <b>${signed(x)}</b>.`, true),
      ],
      visual: k => `<div class="eqs">${lines.slice(0, k + 1).join('')}${k >= 4 ? eqLine('x', `<b style="color:var(--lime)">${signed(x)}</b>`) : ''}</div>`,
    };
  }
}

// =========== Nierówności ===========
const ivl = (op, v) => ({ '<': `(−∞, ${signed(v)})`, '≤': `(−∞, ${signed(v)}]`, '>': `(${signed(v)}, +∞)`, '≥': `[${signed(v)}, +∞)` }[op]);
const FLIP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' };
export function inequalityTask(scale = 1) {
  const neg = scale >= 1 ? Math.random() < 0.55 : Math.random() < 0.25;
  const a = (neg ? -1 : 1) * rnd(2, 6), x0 = rnd(-6, 8), b = rnd(-12, 12) || 5, op = pick(['<', '≤', '>', '≥']);
  const c = a * x0 + b, op2 = a < 0 ? FLIP[op] : op;
  const lines = [`${lin(a, b)} ${op} ${signed(c)}`, `${coef(a)} ${op} ${signed(c - b)}`, `x ${op2} ${signed(x0)}`];
  return {
    steps: [
      choice(`Krok 1: przenieś liczbę ${signed(b)} na prawą stronę.`, addTxt(-b), [addTxt(b), `podziel obie strony przez ${b}`, `odwróć znak nierówności`],
        `Tak samo jak w równaniu: <b>${addTxt(-b)}</b>. Dodawanie i odejmowanie nie zmienia znaku nierówności.`),
      choice(`Krok 2: podziel przez ${signed(a)}. Co ze znakiem ${op}?`, a < 0 ? `podziel przez ${signed(a)} i odwróć znak` : `podziel przez ${a}, znak bez zmian`,
        [a < 0 ? `podziel przez ${signed(a)}, znak bez zmian` : `podziel przez ${a} i odwróć znak`, `odejmij ${signed(a)} od obu stron`, `pomnóż przez ${signed(a)}`],
        a < 0 ? `Dzielisz przez liczbę <b>ujemną</b>, więc znak nierówności się <b>odwraca</b>: ${op} zmienia się w ${op2}.` : `Dzielisz przez liczbę dodatnią, więc znak zostaje: ${op}.`),
      choice('Krok 3: zapisz rozwiązanie jako przedział.', ivl(op2, x0), ['<', '≤', '>', '≥'].filter(o => o !== op2).map(o => ivl(o, x0)),
        `x ${op2} ${signed(x0)} to <b>${ivl(op2, x0)}</b>. Znak ≤ lub ≥ to nawias kwadratowy, a < lub > to okrągły.`),
    ],
    visual: k => `<div class="eqs">${lines.slice(0, Math.min(k + 1, 3)).map(l => `<div class="eqline">${l}</div>`).join('')}${k >= 3 ? `<div class="eqline" style="color:var(--lime)">x ∈ ${ivl(op2, x0)}</div>` : ''}</div>`,
  };
}

// =========== Przekształcanie wzorów ===========
const FORMULAS = [
  ['v = s / t', 'droga, prędkość, czas', [['t', 't = s / v', ['t = v · s', 't = v / s', 't = s − v']], ['s', 's = v · t', ['s = v / t', 's = t / v', 's = v + t']]]],
  ['P = a · b', 'pole prostokąta', [['a', 'a = P / b', ['a = P · b', 'a = b / P', 'a = P − b']]]],
  ['F = m · a', 'siła (II zasada dynamiki)', [['m', 'm = F / a', ['m = F · a', 'm = a / F', 'm = F − a']]]],
  ['d = m / V', 'gęstość', [['V', 'V = m / d', ['V = d · m', 'V = d / m', 'V = m − d']], ['m', 'm = d · V', ['m = d / V', 'm = V / d', 'm = d + V']]]],
  ['P = a · h / 2', 'pole trójkąta', [['h', 'h = 2P / a', ['h = P / 2a', 'h = 2a / P', 'h = P · a / 2']]]],
  ['I = U / R', 'prawo Ohma', [['R', 'R = U / I', ['R = U · I', 'R = I / U', 'R = U − I']]]],
  ['y = ax + b', 'funkcja liniowa', [['x', 'x = (y − b) / a', ['x = y / a − b', 'x = (y + b) / a', 'x = a(y − b)']], ['b', 'b = y − ax', ['b = y + ax', 'b = ax − y', 'b = y / ax']]]],
  ['Obw = 2a + 2b', 'obwód prostokąta', [['a', 'a = (Obw − 2b) / 2', ['a = Obw / 2 − 2b', 'a = (Obw + 2b) / 2', 'a = Obw − b']]]],
];
function formulaQ() {
  const [f, nm, vars] = pick(FORMULAS);
  const [v, ans, wrong] = pick(vars);
  return one(big(f) + `<p class="mute" style="text-align:center;margin:0">${nm}</p>`, choice(`Wyznacz <b>${v}</b>.`, ans, wrong,
    `Traktuj wzór jak równanie, a ${v} jak niewiadomą. Wykonuj działania odwrotne na obu stronach, aż ${v} zostanie samo: <b>${ans}</b>.`));
}
function formulaNumQ(scale) {
  const t = rnd(0, 2);
  if (t === 0) { const v = rnd(4, 30) * 5, tt = rnd(2, 6); return one(big(`s = ${v * tt} km, v = ${v} km/h`), keypad('Ile godzin trwa podróż? (t = s / v)', tt, `t = s / v = ${v * tt} / ${v} = <b>${tt}</b> h.`)); }
  if (t === 1) { const b = rnd(3, 15), a = rnd(3, 15); return one(big(`P = ${a * b} cm², b = ${b} cm`), keypad('Ile wynosi bok a? (a = P / b)', a, `a = P / b = ${a * b} / ${b} = <b>${a}</b> cm.`)); }
  const a = rnd(2, 12), h = rnd(2, 12) * 2 / 2; const P = a * h / 2;
  if (!Number.isInteger(P)) return formulaNumQ(scale);
  return one(big(`P = ${P}, a = ${a}`), keypad('Wysokość trójkąta? (h = 2P / a)', h, `h = 2P / a = ${2 * P} / ${a} = <b>${h}</b>.`));
}

// =========== Układy równań ===========
export function systemTask(scale = 1) {
  const x = rnd(scale > 1 ? -6 : 1, 9), y = rnd(scale > 1 ? -6 : 1, 9);
  if (scale >= 1 && Math.random() < 0.35) {
    // najpierw pomnóż drugie równanie, żeby współczynniki przy y były przeciwne
    const a = rnd(1, 3), b = rnd(2, 4), s1 = a * x + b * y, d = x - y;
    const L = [`${xs(a)} + ${b}y = ${signed(s1)}`, `x − y = ${signed(d)}`];
    return {
      steps: [
        choice(`Krok 1: przy y stoją ${b} i −1. Jak zrobić z nich liczby przeciwne?`, `pomnożyć drugie równanie przez ${b}`, [`pomnożyć pierwsze równanie przez ${b}`, 'od razu dodać równania', `podzielić drugie równanie przez ${b}`],
          `Mnożysz <b>całe</b> drugie równanie przez ${b}: ${b}x − ${b}y = ${signed(b * d)}. Teraz ${b}y i −${b}y się zniosą.`),
        keypad(`Krok 2: po dodaniu ${xs(a + b)} = ${signed(s1 + b * d)}. Ile wynosi x?`, signed(x), `${signed(s1 + b * d)} : ${a + b} = <b>${signed(x)}</b>.`, true),
        keypad(`Krok 3: wstaw x = ${signed(x)} do x − y = ${signed(d)}. Ile wynosi y?`, signed(y), `${signed(x)} − y = ${signed(d)}, więc y = <b>${signed(y)}</b>.`, true),
      ],
      visual: k => `<div class="eqs sys"><div class="eqline">${L[0]}</div><div class="eqline">${k >= 1 ? `${b}x − ${b}y = ${signed(b * d)}` : L[1]}</div>${k >= 1 ? `<div class="eqline">${xs(a + b)} = ${signed(s1 + b * d)}</div>` : ''}${k >= 2 ? `<div class="eqline">x = ${signed(x)}</div>` : ''}${k >= 3 ? `<div class="eqline" style="color:var(--lime)">y = ${signed(y)}</div>` : ''}</div>`,
    };
  }
  if (Math.random() < 0.5) {
    const s = x + y, d = x - y;
    const L = [`x + y = ${signed(s)}`, `x − y = ${signed(d)}`];
    return {
      steps: [
        choice('Krok 1: jak najszybciej pozbyć się y?', 'dodać równania stronami', ['odjąć 1 od obu równań', 'pomnożyć pierwsze przez y', 'podzielić drugie przez x'],
          'W jednym równaniu jest +y, w drugim −y. Po <b>dodaniu stronami</b> y się skraca: 2x = ' + (s + d) + '.'),
        keypad(`Krok 2: 2x = ${signed(s + d)}. Ile wynosi x?`, signed(x), `x = ${signed(s + d)} : 2 = <b>${signed(x)}</b>.`, true),
        keypad(`Krok 3: wstaw x = ${signed(x)} do x + y = ${signed(s)}. Ile wynosi y?`, signed(y), `${signed(x)} + y = ${signed(s)}, więc y = ${signed(s)} − (${signed(x)}) = <b>${signed(y)}</b>.`, true),
      ],
      visual: k => `<div class="eqs sys"><div class="eqline">${L[0]}</div><div class="eqline">${L[1]}</div>${k >= 1 ? `<div class="eqline">2x = ${signed(s + d)}</div>` : ''}${k >= 2 ? `<div class="eqline">x = ${signed(x)}</div>` : ''}${k >= 3 ? `<div class="eqline" style="color:var(--lime)">y = ${signed(y)}</div>` : ''}</div>`,
    };
  }
  const a = rnd(2, 4), c = y - a * x, s = x + y;
  const L = [`y = ${lin(a, c)}`, `x + y = ${signed(s)}`];
  return {
    steps: [
      choice('Krok 1: y jest już wyznaczone. Co robisz?', `wstawiam ${lin(a, c)} za y w drugim równaniu`, ['dodaję równania stronami', 'mnożę pierwsze przez x', 'odejmuję y od obu równań'],
        `To metoda <b>podstawiania</b>: x + (${lin(a, c)}) = ${signed(s)}, czyli ${lin(a + 1, c)} = ${signed(s)}.`),
      keypad(`Krok 2: ${lin(a + 1, c)} = ${signed(s)}. Ile wynosi x?`, signed(x), `${xs(a + 1)} = ${signed(s - c)}, więc x = <b>${signed(x)}</b>.`, true),
      keypad(`Krok 3: y = ${lin(a, c)} dla x = ${signed(x)}. Ile wynosi y?`, signed(y), `y = ${a} · ${signed(x)} ${c >= 0 ? '+' : '−'} ${Math.abs(c)} = <b>${signed(y)}</b>.`, true),
    ],
    visual: k => `<div class="eqs sys"><div class="eqline">${L[0]}</div><div class="eqline">${L[1]}</div>${k >= 1 ? `<div class="eqline">x + ${lin(a, c)} = ${signed(s)}</div>` : ''}${k >= 2 ? `<div class="eqline">x = ${signed(x)}</div>` : ''}${k >= 3 ? `<div class="eqline" style="color:var(--lime)">y = ${signed(y)}</div>` : ''}</div>`,
  };
}

// =========== Procenty i proporcje ===========
function percentQ(scale) {
  const t = rnd(0, scale < 1 ? 2 : 5);
  if (t === 0) { const p = pick([10, 20, 25, 50, 75, 5, 30, 40]), n = pick([20, 40, 60, 80, 120, 200, 360, 500]); const v = n * p / 100; if (!Number.isInteger(v)) return percentQ(scale);
    return one(big(`${p}% z ${n} = ?`), keypad('Procent to setna część.', v, `${p}% = ${p}/100. ${n} · ${p} / 100 = <b>${v}</b>.${p === 25 ? ' (25% to ćwiartka.)' : p === 50 ? ' (50% to połowa.)' : ''}`)); }
  if (t === 1) { const n = pick([20, 40, 50, 60, 80, 200]), p = pick([10, 20, 25, 50, 75]); const part = n * p / 100; if (!Number.isInteger(part)) return percentQ(scale);
    return one(big(`Jakim procentem liczby ${n} jest ${part}?`), keypad('Podziel część przez całość i pomnóż przez 100.', p, `${part} / ${n} = ${dec(part / n)} = <b>${p}%</b>.`)); }
  if (t === 2) { const c = pick([40, 80, 120, 150, 200, 250]), p = pick([10, 20, 25, 50]); const up = Math.random() < 0.5; const v = c * (100 + (up ? p : -p)) / 100; if (!Number.isInteger(v)) return percentQ(scale);
    return one(big(`Cena ${c} zł ${up ? 'wzrosła' : 'spadła'} o ${p}%.`), keypad('Jaka jest nowa cena?', v, `${p}% z ${c} to ${c * p / 100} zł. ${c} ${up ? '+' : '−'} ${c * p / 100} = <b>${v}</b> zł.`)); }
  if (t === 3) { const a = pick([2, 4, 5, 3]), b = a + pick([1, 2, 3]);
    return one(big(`Oprocentowanie wzrosło z ${a}% do ${b}%.`), keypad('O ile <b>punktów procentowych</b>?', b - a, `Punkty procentowe to zwykła różnica: ${b} − ${a} = <b>${b - a}</b> p.p. (A o procent wzrosło o ${dec(100 * (b - a) / a)}%!)`)); }
  if (t === 4) { const k = rnd(2, 6), u = rnd(2, 9), m = rnd(2, 9); return one(big(`${k} kg kosztuje ${k * u} zł.`), keypad(`Ile kosztuje ${m} kg?`, m * u, `Proporcja: 1 kg = ${k * u} : ${k} = ${u} zł, więc ${m} kg = ${m} · ${u} = <b>${m * u}</b> zł.`)); }
  const w = pick([2, 3, 4, 6]), d = pick([12, 24, 36]); const w2 = pick([2, 3, 4, 6, 8].filter(x => x !== w && (w * d) % x === 0));
  return one(big(`${w} pracowników buduje mur ${d} dni.`), keypad(`Ile dni zajmie to ${w2} pracownikom?`, w * d / w2, `Więcej pracowników = mniej dni (proporcja odwrotna): ${w} · ${d} = ${w * d} „dniówek”, ${w * d} : ${w2} = <b>${w * d / w2}</b>.`));
}

const mix = (...fs) => s => pick(fs)(s);
export const GEN3 = {
  'lab.wyr1': mix(exprValueQ, exprValueQ, reduceQ),
  'lab.wyr2': mix(reduceQ, distribQ, distribQ),
  'lab.wzory1': mix(squareQ, squareQ, mentalSqQ),
  'lab.wzory2': mix(diffSqQ, diffSqQ, mentalSqQ),
  'lab.row1': s => equationTask(Math.min(s, 0.6)),
  'lab.row2': equationTask,
  'lab.nier1': s => inequalityTask(Math.min(s, 0.6)),
  'lab.nier2': inequalityTask,
  'lab.form1': mix(formulaQ, formulaQ, formulaNumQ),
  'lab.form2': mix(formulaQ, formulaNumQ),
  'lab.ukl1': s => systemTask(Math.min(s, 0.6)),
  'lab.ukl2': systemTask,
  'lab.proc1': s => percentQ(Math.min(s, 0.6)),
  'lab.proc2': percentQ,
  'lab.boss': mix(exprValueQ, distribQ, squareQ, diffSqQ, equationTask, inequalityTask, formulaQ, systemTask, percentQ),
};
void shuffle;
