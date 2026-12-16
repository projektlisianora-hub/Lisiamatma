// Generatory zadań: Miasto Funkcji.
import { rnd, pick, shuffle, choice, keypad, big, one } from './tasks.js';
import { signed } from '../visuals.js';
import { plot, C } from '../plot.js';
import { lin } from './tasks3.js';

const sq = (a, b, c) => { // zapis ax² + bx + c
  let s = a === 1 ? 'x^2' : a === -1 ? '−x^2' : `${signed(a)}x^2`;
  if (b) s += ` ${b > 0 ? '+' : '−'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x`;
  if (c) s += ` ${c > 0 ? '+' : '−'} ${Math.abs(c)}`;
  return s;
};
const cap = s => s[0].toUpperCase() + s.slice(1);

// =================== SŁOWNIK FUNKCJI ===================
const TERMS = {
  zero: ['miejsce zerowe', 'argument, dla którego wartość funkcji wynosi 0 (wykres przecina oś x)'],
  yint: ['punkt przecięcia z osią y', 'punkt wykresu o pierwszej współrzędnej 0, czyli (0, f(0))'],
  vertex: ['wierzchołek paraboli', 'najniższy lub najwyższy punkt paraboli'],
  asym: ['asymptota', 'prosta, do której wykres zbliża się coraz bardziej, ale jej nie dotyka'],
  dom: ['dziedzina', 'zbiór wszystkich argumentów (x), dla których funkcja jest określona'],
  range: ['zbiór wartości', 'zbiór wszystkich wartości (y), które funkcja przyjmuje'],
};
function termPicQ() {
  const k = pick(Object.keys(TERMS));
  let vis;
  if (k === 'zero') { const p = rnd(-3, 3); vis = plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => x - p }], pts: [{ x: p, y: 0, color: C.zero, glow: true, r: 8 }] }); }
  else if (k === 'yint') { const b = rnd(1, 4); vis = plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => -0.5 * x + b }], pts: [{ x: 0, y: b, color: C.yint, glow: true, r: 8 }] }); }
  else if (k === 'vertex') { const p = rnd(-2, 2), q = rnd(-3, 0); vis = plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => (x - p) ** 2 + q }], pts: [{ x: p, y: q, color: C.vertex, glow: true, r: 8 }] }); }
  else if (k === 'asym') vis = plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => 1 / (x - 1) }], vlines: [{ x: 1 }] });
  else if (k === 'dom') vis = plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => Math.sqrt(x + 2), from: -2 }], xbar: { from: -2, to: 5 } });
  else vis = plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => x * x - 2 }], ybar: { from: -2, to: 5 } });
  const ans = TERMS[k][0];
  return one(vis, choice('Jak nazywa się <b>podświetlony</b> element?', cap(ans), shuffle(Object.keys(TERMS).filter(x => x !== k)).map(x => cap(TERMS[x][0])),
    `To <b>${ans}</b>: ${TERMS[k][1]}.`));
}
function termDefQ() {
  const k = pick(Object.keys(TERMS));
  return one(big(`„${cap(TERMS[k][1])}”`), choice('Jakie pojęcie opisuje ta definicja?', cap(TERMS[k][0]),
    shuffle(Object.keys(TERMS).filter(x => x !== k)).map(x => cap(TERMS[x][0])), `To definicja pojęcia <b>${TERMS[k][0]}</b>.`));
}
function argValQ() {
  const a = rnd(-5, 9), v = rnd(-9, 9);
  const t = pick([0, 1, 2]);
  if (t === 0) return one(big(`f(${a}) = ${signed(v)}`), choice(`Czym jest liczba <b>${signed(a)}</b>?`, 'Argumentem', ['Wartością funkcji', 'Miejscem zerowym', 'Dziedziną'],
    `W nawiasie stoi <b>argument</b> (x), a po znaku równości <b>wartość</b> (y).`));
  if (t === 1) return one(big(`f(${a}) = ${signed(v)}`), choice(`Czym jest liczba <b>${signed(v)}</b>?`, 'Wartością funkcji', ['Argumentem', 'Miejscem zerowym', 'Dziedziną'],
    `Po znaku równości stoi <b>wartość funkcji</b> dla argumentu ${signed(a)}.`));
  return one(big(`f(${a}) = 0`), choice(`Co możesz powiedzieć o liczbie <b>${signed(a)}</b>?`, 'Jest miejscem zerowym', ['Jest wartością funkcji', 'Nie należy do dziedziny', 'Jest asymptotą'],
    `Skoro dla argumentu ${signed(a)} wartość wynosi 0, to ${signed(a)} jest <b>miejscem zerowym</b>.`));
}
function monoQ() {
  const t = pick(['rośnie', 'maleje', 'jest stała']);
  const f = t === 'rośnie' ? x => 0.8 * x + 1 : t === 'maleje' ? x => -0.8 * x + 1 : () => 2;
  return one(plot({ x: [-5, 5], y: [-4, 5], fns: [{ f }] }), choice('Jak zachowuje się ta funkcja?', `Funkcja ${t}`, ['rośnie', 'maleje', 'jest stała'].filter(x => x !== t).map(x => `Funkcja ${x}`).concat(['Funkcja nie istnieje']),
    'Patrz od lewej do prawej: wykres idzie w górę, czyli funkcja rośnie; w dół, czyli maleje; poziomo, czyli jest stała.'));
}

// =================== POJĘCIE FUNKCJI ===================
// łamana przez punkty całkowite
function polyline() {
  const xs = [-4, -2, 0, 2, 4];
  const ys = xs.map(() => rnd(-3, 4));
  const f = x => { for (let i = 0; i < xs.length - 1; i++) if (x >= xs[i] && x <= xs[i + 1]) return ys[i] + (ys[i + 1] - ys[i]) * (x - xs[i]) / (xs[i + 1] - xs[i]); return NaN; };
  return { xs, ys, f };
}
function readValueQ() {
  const { xs, ys, f } = polyline();
  const i = rnd(0, 4);
  return one(plot({ x: [-5, 5], y: [-4, 5], fns: [{ f, from: -4, to: 4 }], pts: xs.map((x, j) => ({ x, y: ys[j], r: 4, color: C.graph })) }),
    keypad(`Odczytaj z wykresu: f(${signed(xs[i])}) = ?`, signed(ys[i]), `Znajdź ${signed(xs[i])} na osi x, idź pionowo do wykresu i odczytaj wysokość: <b>${signed(ys[i])}</b>.`, true));
}
function readZeroQ() {
  const p = rnd(-4, 4), a = pick([1, -1, 2, 0.5]);
  return one(plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => a * (x - p) }] }), keypad('Odczytaj miejsce zerowe funkcji.', signed(p), `Wykres przecina oś x w punkcie <b>${signed(p)}</b>. To miejsce zerowe.`, true));
}
function isFunctionQ() {
  const t = pick([0, 1, 2, 3]);
  const figs = [
    { ok: true, o: { fns: [{ f: x => x * x / 2 - 2 }] } },
    { ok: false, o: { fns: [{ f: x => Math.sqrt(9 - x * x), from: -3, to: 3 }, { f: x => -Math.sqrt(9 - x * x), from: -3, to: 3 }] } },
    { ok: true, o: { fns: [{ f: x => Math.abs(x) - 1 }] } },
    { ok: false, o: { fns: [{ f: x => Math.sqrt(x + 4), from: -4 }, { f: x => -Math.sqrt(x + 4), from: -4 }] } },
  ];
  const F = figs[t];
  return one(plot({ x: [-5, 5], y: [-4, 5], ...F.o }), choice('Czy to jest wykres funkcji?', F.ok ? 'Tak' : 'Nie', [F.ok ? 'Nie' : 'Tak', 'Tylko dla x > 0', 'Nie da się stwierdzić'],
    'Test pionowej linii: funkcja każdemu x przypisuje <b>dokładnie jedną</b> wartość. Jeśli jakaś pionowa linia przecina wykres dwa razy, to nie jest funkcja.'));
}
function domainQ() {
  const p = rnd(-6, 6) || 2, t = pick([0, 0, 1]);
  if (t === 0) return one(big(`f(x) = 1 / (x ${p > 0 ? '−' : '+'} ${Math.abs(p)})`), choice('Jaka jest dziedzina?', `x ≠ ${signed(p)}`, [`x ≠ ${signed(-p)}`, `x > ${signed(p)}`, 'wszystkie liczby rzeczywiste'],
    `<b>Zakaz 1: nie dziel przez zero.</b> Mianownik x ${p > 0 ? '−' : '+'} ${Math.abs(p)} = 0 dla x = ${signed(p)}, więc wyrzucasz tylko tę liczbę: <b>x ≠ ${signed(p)}</b>.`));
  return one(big(`f(x) = √(x ${p > 0 ? '−' : '+'} ${Math.abs(p)})`), choice('Jaka jest dziedzina?', `x ≥ ${signed(p)}`, [`x > ${signed(p)}`, `x ≥ ${signed(-p)}`, `x ≠ ${signed(p)}`],
    `<b>Zakaz 2: pod pierwiastkiem ≥ 0.</b> x ${p > 0 ? '−' : '+'} ${Math.abs(p)} ≥ 0, czyli <b>x ≥ ${signed(p)}</b> (zero jest dozwolone, więc ≥, a nie >).`));
}
function domainGraphQ() {
  const t = pick([0, 1, 2]);
  if (t === 0) {
    const a = rnd(-4, -1), b = rnd(1, 4), ol = Math.random() < 0.4, or = Math.random() < 0.4;
    const f = x => 0.6 * x + 1;
    const ans = `${ol ? '(' : '['}${signed(a)}, ${signed(b)}${or ? ')' : ']'}`;
    const all = [`[${signed(a)}, ${signed(b)}]`, `(${signed(a)}, ${signed(b)})`, `[${signed(a)}, ${signed(b)})`, `(${signed(a)}, ${signed(b)}]`];
    return one(plot({ x: [-5, 5], y: [-4, 5], fns: [{ f, from: a, to: b }], pts: [{ x: a, y: f(a), color: C.graph, hollow: ol, r: 5 }, { x: b, y: f(b), color: C.graph, hollow: or, r: 5 }] }),
      choice('Odczytaj dziedzinę z wykresu.', ans, all.filter(x => x !== ans),
        `Cień wykresu na osi x: od ${signed(a)} do ${signed(b)}. Pełna kropka → nawias kwadratowy, pusta → okrągły: <b>${ans}</b>.`));
  }
  if (t === 1) {
    const a = rnd(-4, 2);
    return one(plot({ x: [-5, 6], y: [-2, 5], fns: [{ f: x => Math.sqrt(x - a), from: a }], pts: [{ x: a, y: 0, color: C.graph, r: 5 }] }),
      choice('Odczytaj dziedzinę z wykresu.', `[${signed(a)}, +∞)`, [`(${signed(a)}, +∞)`, `(−∞, ${signed(a)}]`, `[0, +∞)`],
        `Wykres zaczyna się w x = ${signed(a)} (pełna kropka) i biegnie w prawo bez końca: <b>[${signed(a)}, +∞)</b>.`));
  }
  const p = rnd(-3, 3);
  return one(plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => 1 / (x - p) + 1 }], vlines: [{ x: p }] }),
    choice('Odczytaj dziedzinę z wykresu.', `ℝ ∖ {${signed(p)}}`, [`(${signed(p)}, +∞)`, 'ℝ', `ℝ ∖ {1}`],
      `Wykres istnieje wszędzie oprócz x = ${signed(p)} (tam jest asymptota): <b>ℝ ∖ {${signed(p)}}</b>.`));
}
// Dziedzina krok po kroku: co niebezpieczne → warunek → dziedzina
const DANGER = ['ułamek z x w mianowniku', 'pierwiastek', 'logarytm', 'nic, każdy x jest dozwolony'];
export function domainStepTask(scale = 1) {
  const p = rnd(-6, 6) || 3, q = rnd(-6, 6), t = pick(scale > 1 ? [0, 1, 2, 3, 4] : [0, 1, 2, 3]);
  const xm = v => `x ${v > 0 ? '−' : '+'} ${Math.abs(v)}`;
  let f, dang, cond, condW, D, DW, why;
  if (t === 0) { f = `f(x) = 4 / (${xm(p)})`; dang = DANGER[0]; cond = `${xm(p)} ≠ 0`; condW = [`${xm(p)} ≥ 0`, `${xm(p)} > 0`, `${xm(p)} = 0`]; D = `ℝ ∖ {${signed(p)}}`; DW = [`(${signed(p)}, +∞)`, `ℝ ∖ {${signed(-p)}}`, 'ℝ']; why = `mianownik nie może być zerem, więc x ≠ ${signed(p)}`; }
  if (t === 1) { f = `f(x) = √(${xm(p)})`; dang = DANGER[1]; cond = `${xm(p)} ≥ 0`; condW = [`${xm(p)} ≠ 0`, `${xm(p)} > 0`, `${xm(p)} ≤ 0`]; D = `[${signed(p)}, +∞)`; DW = [`(${signed(p)}, +∞)`, `(−∞, ${signed(p)}]`, `ℝ ∖ {${signed(p)}}`]; why = `pod pierwiastkiem ≥ 0, więc x ≥ ${signed(p)}`; }
  if (t === 2) { f = `f(x) = log₂(${xm(p)})`; dang = DANGER[2]; cond = `${xm(p)} > 0`; condW = [`${xm(p)} ≥ 0`, `${xm(p)} ≠ 0`, `${xm(p)} < 0`]; D = `(${signed(p)}, +∞)`; DW = [`[${signed(p)}, +∞)`, `ℝ ∖ {${signed(p)}}`, `(−∞, ${signed(p)})`]; why = `pod logarytmem > 0, więc x > ${signed(p)}`; }
  if (t === 3) { const a = rnd(2, 5), b = rnd(-9, 9); f = `f(x) = ${a}x^2 ${b >= 0 ? '+' : '−'} ${Math.abs(b)}x`; dang = DANGER[3]; cond = 'brak warunków'; condW = ['x ≠ 0', 'x ≥ 0', 'x > 0']; D = 'ℝ'; DW = ['(0, +∞)', 'ℝ ∖ {0}', '[0, +∞)']; why = 'we wzorze nie ma mianownika z x, pierwiastka ani logarytmu, więc każdy x jest dozwolony'; }
  if (t === 4) { let r = q; if (r <= p) r = p + rnd(1, 4); f = `f(x) = √(${xm(p)}) / (${xm(r)})`; dang = 'pierwiastek i mianownik'; cond = `${xm(p)} ≥ 0 oraz ${xm(r)} ≠ 0`; condW = [`${xm(p)} > 0 oraz ${xm(r)} ≠ 0`, `${xm(p)} ≥ 0`, `${xm(r)} ≠ 0`]; D = `[${signed(p)}, ${signed(r)}) ∪ (${signed(r)}, +∞)`; DW = [`[${signed(p)}, +∞)`, `ℝ ∖ {${signed(r)}}`, `(${signed(p)}, ${signed(r)})`]; why = `x ≥ ${signed(p)} i jednocześnie x ≠ ${signed(r)}`; }
  const dangOpts = t === 4 ? ['pierwiastek i mianownik', 'tylko pierwiastek', 'tylko mianownik', DANGER[3]] : DANGER;
  return {
    steps: [
      choice('Krok 1: co w tym wzorze jest niebezpieczne?', dang, dangOpts.filter(x => x !== dang), `Skanujesz wzór: <b>${dang}</b>. ${t === 3 ? 'Wtedy D = ℝ.' : 'To miejsce wymaga warunku.'}`),
      choice('Krok 2: jaki warunek zapisujesz?', cond, condW, t === 3 ? 'Nie ma czego pilnować, więc <b>brak warunków</b>.' : `Zasada: mianownik ≠ 0, pod pierwiastkiem ≥ 0, pod logarytmem > 0. Tu: <b>${cond}</b>.`),
      choice('Krok 3: jaka jest dziedzina?', D, DW, `${cap(why)}. <b>D = ${D}</b>.`),
    ],
    visual: k => `<div class="bigq">${f}</div>${k >= 3 ? `<div class="dstat" style="color:var(--lime)">D = ${D}</div>` : ''}`,
  };
}
export function vertexTask(scale = 1) {
  const a = scale < 1 ? 1 : pick([1, -1, 2, -2]), p = rnd(-3, 3), q = rnd(-4, 4);
  const b = -2 * a * p, c = a * p * p + q;
  const par = v => (v < 0 ? `(${signed(v)})` : String(v));
  return {
    steps: [
      keypad('Krok 1: ile wynosi <b>a</b>?', signed(a), `a to liczba przy x²: <b>${signed(a)}</b>${Math.abs(a) === 1 ? ' (sam x² lub −x² oznacza 1 lub −1)' : ''}.`, true),
      keypad('Krok 2: ile wynosi <b>b</b>?', signed(b), `b to liczba przy x (ze znakiem!): <b>${signed(b)}</b>${b === 0 ? ' (nie ma wyrazu z x, więc b = 0)' : ''}.`, true),
      keypad('Krok 3: p = −b / 2a = ?', signed(p), `p = −(${signed(b)}) / (2 · ${par(a)}) = ${signed(-b)} / ${signed(2 * a)} = <b>${signed(p)}</b>.`, true),
      keypad(`Krok 4: q = f(${signed(p)}) = ?`, signed(q), `Wstaw ${signed(p)} w miejsce każdego x: ${a}·${par(p)}² ${b >= 0 ? '+' : '−'} ${Math.abs(b)}·${par(p)} ${c >= 0 ? '+' : '−'} ${Math.abs(c)} = <b>${signed(q)}</b>.`, true),
    ],
    visual: k => `<div class="bigq">f(x) = ${sq(a, b, c)}</div>
      <div class="dstat">a = ${k >= 1 ? signed(a) : '?'} · b = ${k >= 2 ? signed(b) : '?'} · <b style="color:var(--pink)">p = ${k >= 3 ? signed(p) : '?'} · q = ${k >= 4 ? signed(q) : '?'}</b></div>
      ${k >= 4 ? plot({ x: [-6, 6], y: [Math.min(-5, q - 2), Math.max(5, q + 2)], fns: [{ f: x => a * x * x + b * x + c }], pts: [{ x: p, y: q, color: C.vertex, label: `W(${signed(p)}, ${signed(q)})`, glow: true }] }) : ''}`,
  };
}
function formulaValueQ() {
  const a = rnd(-3, 3) || 1, b = rnd(-5, 5), x = rnd(-4, 4);
  const quad = Math.random() < 0.5;
  const v = quad ? x * x + a * x + b : a * x + b;
  return one(big(`f(x) = ${quad ? sq(1, a, b) : lin(a, b)}`), keypad(`Oblicz f(${signed(x)}).`, signed(v), `Wstaw ${signed(x)} w miejsce każdego x (w nawiasie!): wynik <b>${signed(v)}</b>.`, true));
}

// =================== FUNKCJA LINIOWA ===================
function linCoefQ() {
  const a = pick([-3, -2, -1, 1, 2, 3]), b = rnd(-4, 4);
  const t = pick([0, 1, 2]);
  if (t === 0) return one(big(`y = ${lin(a, b)}`), keypad('Ile wynosi współczynnik kierunkowy a?', signed(a), `W y = ax + b liczba przy x to <b>a = ${signed(a)}</b>. Mówi, o ile rośnie y, gdy x rośnie o 1.`, true));
  if (t === 1) return one(big(`y = ${lin(a, b)}`), keypad('W jakim punkcie wykres przecina oś y? (podaj y)', signed(b), `Dla x = 0: y = b = <b>${signed(b)}</b>. To wyraz wolny.`, true));
  return one(big(`y = ${lin(a, b)}`), choice('Czy funkcja rośnie, czy maleje?', a > 0 ? 'Rośnie' : 'Maleje', [a > 0 ? 'Maleje' : 'Rośnie', 'Jest stała', 'Nie da się stwierdzić'],
    `a = ${signed(a)} ${a > 0 ? '> 0, więc funkcja <b>rośnie</b>' : '< 0, więc funkcja <b>maleje</b>'}.`));
}
function linZeroQ() {
  const a = pick([-3, -2, -1, 1, 2, 3, 4]), x0 = rnd(-5, 5), b = -a * x0;
  return one(big(`f(x) = ${lin(a, b)}`), keypad('Oblicz miejsce zerowe.', signed(x0), `Rozwiąż ${lin(a, b)} = 0: ${a === 1 ? 'x' : `${signed(a)}x`} = ${signed(-b)}, więc x = <b>${signed(x0)}</b>.`, true));
}
function linGraphQ() {
  const a = pick([-2, -1, 1, 2, 0.5, -0.5]), b = rnd(-3, 3);
  const L = (A, B) => `y = ${Number.isInteger(A) ? lin(A, B) : `${A < 0 ? '−' : ''}1/2x${B ? ` ${B > 0 ? '+' : '−'} ${Math.abs(B)}` : ''}`}`;
  const ans = L(a, b);
  return one(plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => a * x + b }], pts: [{ x: 0, y: b, color: C.yint }] }),
    choice('Który wzór pasuje do wykresu?', ans, [L(-a, b), L(a, -b || b + 2), L(a * 2, b)].filter(w => w !== ans),
      `Wykres przecina oś y w <b>${signed(b)}</b> (to b). ${a > 0 ? 'Rośnie' : 'Maleje'}: o ${Math.abs(a) === 0.5 ? '1/2' : Math.abs(a)} na każdy krok w prawo, więc a = ${a === 0.5 ? '1/2' : a === -0.5 ? '−1/2' : signed(a)}.`));
}

// =================== FUNKCJA KWADRATOWA ===================
function vertexQ() {
  const a = pick([1, -1, 2]), p = rnd(-3, 3), q = rnd(-3, 3);
  const b = -2 * a * p, c = a * p * p + q;
  const t = pick([0, 1, 2]);
  if (t === 0) return one(big(`f(x) = ${sq(a, b, c)}`), keypad('Pierwsza współrzędna wierzchołka: p = −b / 2a = ?', signed(p), `p = −(${signed(b)}) / (2 · ${signed(a)}) = <b>${signed(p)}</b>.`, true));
  if (t === 1) return one(plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => a * (x - p) ** 2 + q }], pts: [{ x: p, y: q, color: C.vertex, label: 'W' }] }),
    choice('Jakie są współrzędne wierzchołka W?', `(${signed(p)}, ${signed(q)})`, [`(${signed(q)}, ${signed(p)})`, `(${signed(-p)}, ${signed(q)})`, `(${signed(p)}, ${signed(-q)})`].filter(w => w !== `(${signed(p)}, ${signed(q)})`),
      `Wierzchołek leży w punkcie x = ${signed(p)}, y = ${signed(q)}.`));
  return one(big(`f(x) = ${sq(a, b, c)}`), choice('Ramiona paraboli są skierowane…', a > 0 ? 'W górę' : 'W dół', [a > 0 ? 'W dół' : 'W górę', 'W prawo', 'Zależy od c'],
    `Decyduje znak a: a = ${signed(a)} ${a > 0 ? '> 0, ramiona <b>w górę</b> (uśmiech)' : '< 0, ramiona <b>w dół</b> (smutna mina)'}.`));
}
function canonQ() {
  const a = pick([1, -1, 2]), p = rnd(-4, 4) || 1, q = rnd(-5, 5);
  const ans = `${a === 1 ? '' : a === -1 ? '−' : a}(x ${p > 0 ? '−' : '+'} ${Math.abs(p)})^2 ${q >= 0 ? '+' : '−'} ${Math.abs(q)}`;
  const w = (P, Q) => `${a === 1 ? '' : a === -1 ? '−' : a}(x ${P > 0 ? '−' : '+'} ${Math.abs(P)})^2 ${Q >= 0 ? '+' : '−'} ${Math.abs(Q)}`;
  return one(big(`Wierzchołek W = (${signed(p)}, ${signed(q)}), a = ${signed(a)}`), choice('Wybierz postać kanoniczną f(x) = a(x − p)² + q.', ans, [w(-p, q), w(p, -q || q + 1), w(-p, -q || q + 2)].filter(x => x !== ans),
    `Wstaw p = ${signed(p)} i q = ${signed(q)}. Uwaga na znak: (x − p), więc dla p = ${signed(p)} piszesz (x ${p > 0 ? '−' : '+'} ${Math.abs(p)}).`));
}

// =================== DELTA ===================
export function deltaTask(scale = 1) {
  const a = scale > 1 ? pick([1, 2, -1]) : 1;
  let x1 = rnd(-6, 6), x2 = rnd(-6, 6);
  const kind = scale < 1 ? 2 : pick([2, 2, 2, 1, 0]);
  if (kind === 1) x2 = x1;
  let b, c;
  if (kind === 0) { b = pick([-2, 0, 2, 4]); c = b * b / 4 + rnd(1, 5); }
  else { if (x1 > x2) [x1, x2] = [x2, x1]; b = -a * (x1 + x2); c = a * x1 * x2; }
  const D = b * b - 4 * a * c;
  const n = D > 0 ? 2 : D === 0 ? 1 : 0;
  const steps = [
    keypad(`Krok 1: ile wynosi współczynnik <b>b</b>?`, signed(b), `W ${sq(a, b, c)} = 0 liczba przy x to b = <b>${signed(b)}</b> (a = ${signed(a)}, c = ${signed(c)}).`, true),
    keypad(`Krok 2: Δ = b² − 4ac = ?`, signed(D), `Δ = (${signed(b)})² − 4 · ${a < 0 ? `(${signed(a)})` : a} · ${c < 0 ? `(${signed(c)})` : c} = ${b * b} ${-4 * a * c >= 0 ? '+' : '−'} ${Math.abs(4 * a * c)} = <b>${signed(D)}</b>.`, true),
    choice('Krok 3: ile rozwiązań ma równanie?', ['Brak rozwiązań', 'Jedno rozwiązanie', 'Dwa rozwiązania'][n], ['Brak rozwiązań', 'Jedno rozwiązanie', 'Dwa rozwiązania', 'Nieskończenie wiele'].filter((_, i) => i !== n),
      D > 0 ? 'Δ > 0, więc są <b>dwa</b> rozwiązania (parabola przecina oś x dwa razy).' : D === 0 ? 'Δ = 0, więc jest <b>jedno</b> rozwiązanie (parabola dotyka osi x).' : 'Δ < 0, więc <b>brak</b> rozwiązań (parabola nie dotyka osi x).'),
  ];
  const sD = Math.sqrt(D);
  if (n === 2) {
    steps.push(keypad(`Krok 4: x₁ = (−b − √Δ) / 2a = ?`, signed(x1), `√Δ = ${sD}. x₁ = (${signed(-b)} − ${sD}) / ${2 * a} = <b>${signed(x1)}</b>.`, true));
    steps.push(keypad(`Krok 5: x₂ = (−b + √Δ) / 2a = ?`, signed(x2), `x₂ = (${signed(-b)} + ${sD}) / ${2 * a} = <b>${signed(x2)}</b>.`, true));
  } else if (n === 1) steps.push(keypad('Krok 4: x₀ = −b / 2a = ?', signed(x1), `x₀ = ${signed(-b)} / ${2 * a} = <b>${signed(x1)}</b>.`, true));
  const f = x => a * x * x + b * x + c;
  const lo = Math.min(-5, (n ? Math.min(x1, x2) : -b / 2 / a) - 2), hi = Math.max(5, (n ? Math.max(x1, x2) : -b / 2 / a) + 2);
  return {
    steps,
    visual: k => `<div class="bigq">${sq(a, b, c)} = 0</div>
      <div class="dstat">a = ${signed(a)} · b = ${k >= 1 ? signed(b) : '?'} · c = ${signed(c)} · <b>Δ = ${k >= 2 ? signed(D) : '?'}</b></div>
      ${k >= 3 ? plot({ x: [lo, hi], y: [-6, 6], step: hi - lo > 12 ? 2 : 1, fns: [{ f }], pts: n === 2 && k >= 5 ? [{ x: x1, y: 0, label: 'x₁', dy: 18 }, { x: x2, y: 0, label: 'x₂', dy: 18 }] : n === 1 && k >= 4 ? [{ x: x1, y: 0, label: 'x₀', dy: 18 }] : [] }) : ''}`,
  };
}
function deltaSignQ() {
  const t = rnd(0, 2), p = rnd(-2, 2);
  const q = t === 0 ? -rnd(1, 3) : t === 1 ? 0 : rnd(1, 3);
  const ans = ['Δ > 0', 'Δ = 0', 'Δ < 0'][t];
  return one(plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => (x - p) ** 2 + q }] }), choice('Jaki znak ma delta tej paraboli?', ans, ['Δ > 0', 'Δ = 0', 'Δ < 0'].filter(x => x !== ans).concat(['Nie da się stwierdzić']),
    'Licz punkty wspólne z osią x: dwa → Δ > 0, jeden (dotyka) → Δ = 0, brak → Δ < 0.'));
}

// =================== NIERÓWNOŚCI KWADRATOWE ===================
function quadIneqQ() {
  let x1 = rnd(-5, 4), x2 = rnd(-4, 5); if (x1 === x2) x2 = x1 + 2; if (x1 > x2) [x1, x2] = [x2, x1];
  const a = pick([1, -1]), op = pick(['<', '>', '≤', '≥']);
  const b = -a * (x1 + x2), c = a * x1 * x2;
  const below = op === '<' || op === '≤', closed = op === '≤' || op === '≥';
  const between = (a > 0) === below;
  const L = closed ? '[' : '(', R = closed ? ']' : ')';
  const inside = `${L}${signed(x1)}, ${signed(x2)}${R}`;
  const outside = `(−∞, ${signed(x1)}${R} ∪ ${L}${signed(x2)}, +∞)`;
  const ans = between ? inside : outside;
  const alt = [between ? outside : inside, `${closed ? '(' : '['}${signed(x1)}, ${signed(x2)}${closed ? ')' : ']'}`, `(−∞, ${signed(x1)}${R}`];
  const f = x => a * (x - x1) * (x - x2);
  return one(`<div class="bigq">${sq(a, b, c)} ${op} 0</div>` + plot({ x: [Math.min(-6, x1 - 1), Math.max(6, x2 + 1)], y: [-6, 6], fns: [{ f }], pts: [{ x: x1, y: 0, label: signed(x1), dy: 18 }, { x: x2, y: 0, label: signed(x2), dy: 18 }] }),
    choice('Odczytaj rozwiązanie z wykresu.', ans, alt.filter(x => x !== ans),
      `„${op} 0” znaczy: szukamy x, dla których parabola jest ${below ? '<b>pod</b> osią (y < 0)' : '<b>nad</b> osią (y > 0)'}${closed ? ' albo na niej (miejsca zerowe też się liczą)' : ''}. Ramiona ${a > 0 ? 'w górę' : 'w dół'}, więc ${between ? 'to fragment <b>między</b>' : 'to dwa kawałki <b>na zewnątrz</b>'} miejscami zerowymi ${signed(x1)} i ${signed(x2)}. Cień na osi x: <b>${ans}</b>.`));
}

// =================== FUNKCJA WYMIERNA ===================
function rationalQ() {
  const p = rnd(-3, 3), q = rnd(-2, 2), a = pick([1, 2, -1, -2]);
  const f = x => a / (x - p) + q;
  const fs = `f(x) = ${a < 0 ? '−' : ''}${Math.abs(a)} / (x ${p > 0 ? '−' : '+'} ${Math.abs(p)})${q ? ` ${q > 0 ? '+' : '−'} ${Math.abs(q)}` : ''}`.replace('(x + 0)', 'x').replace('(x − 0)', 'x');
  const t = pick([0, 1, 2]);
  const vis = big(fs) + plot({ x: [-6, 6], y: [-5, 5], fns: [{ f }], vlines: [{ x: p }], hlines: [{ y: q }] });
  if (t === 0) return one(vis, keypad('Dla jakiego x funkcja NIE jest określona?', signed(p), `Mianownik x ${p >= 0 ? '−' : '+'} ${Math.abs(p)} = 0 dla x = <b>${signed(p)}</b>. Tam jest pionowa asymptota.`, true));
  if (t === 1) return one(vis, keypad('Asymptota pozioma ma równanie y = ?', signed(q), `Daleko od środka ułamek jest prawie zerem, więc wykres zbliża się do y = <b>${signed(q)}</b>.`, true));
  const x = p + pick([-2, -1, 1, 2]) * (Math.abs(a) === 2 ? 1 : 1);
  const v = a / (x - p) + q;
  if (!Number.isInteger(v)) return rationalQ();
  return one(vis, keypad(`Oblicz f(${signed(x)}).`, signed(v), `${a} / (${signed(x)} ${p >= 0 ? '−' : '+'} ${Math.abs(p)}) ${q >= 0 ? '+' : '−'} ${Math.abs(q)} = ${signed(a / (x - p))} ${q >= 0 ? '+' : '−'} ${Math.abs(q)} = <b>${signed(v)}</b>.`, true));
}

// =================== WYKŁADNICZA I LOGARYTMICZNA ===================
function expLogQ() {
  const t = rnd(0, 4);
  if (t === 0) { const b = pick([2, 3]), x = rnd(0, b === 2 ? 5 : 3); return one(big(`f(x) = ${b}^x`) + plot({ x: [-3, 4], y: [-1, 9], fns: [{ f: z => b ** z }], pts: [{ x: 0, y: 1, color: C.yint }] }), keypad(`Oblicz f(${x}).`, b ** x, `${b}^${x} = <b>${b ** x}</b>.`)); }
  if (t === 1) { const b = pick([2, 3, 5, '1/2']); return one(big(`f(x) = ${b}^x`), keypad('W jakim punkcie wykres przecina oś y? (podaj y)', 1, `Każda funkcja a^x dla x = 0 daje a^0 = <b>1</b>. Dlatego wszystkie te wykresy przechodzą przez (0, 1).`)); }
  if (t === 2) { const up = Math.random() < 0.5; const b = up ? pick(['2', '3', '10']) : pick(['1/2', '1/3', '0,5']);
    return one(big(`f(x) = (${b})^x`.replace('(2)', '2').replace('(3)', '3').replace('(10)', '10')), choice('Czy funkcja rośnie, czy maleje?', up ? 'Rośnie' : 'Maleje', [up ? 'Maleje' : 'Rośnie', 'Jest stała', 'Najpierw rośnie, potem maleje'],
      `Podstawa ${up ? 'większa od 1 → funkcja <b>rośnie</b> (np. bakterie, odsetki)' : 'między 0 a 1 → funkcja <b>maleje</b> (np. rozpad, wychładzanie)'}.`)); }
  if (t === 3) { const p = rnd(-4, 5); return one(big(`f(x) = log₂(x ${p > 0 ? '−' : '+'} ${Math.abs(p)})`.replace(' + 0', '').replace(' − 0', '')), choice('Jaka jest dziedzina?', `x > ${signed(p)}`, [`x ≥ ${signed(p)}`, `x > ${signed(-p)}`, 'wszystkie liczby rzeczywiste'],
    `Logarytmować można tylko liczby <b>dodatnie</b>: x ${p >= 0 ? '−' : '+'} ${Math.abs(p)} > 0, czyli <b>x > ${signed(p)}</b>.`)); }
  const e = rnd(0, 5);
  return one(big(`f(x) = log₂ x`) + plot({ x: [-1, 9], y: [-3, 4], fns: [{ f: z => Math.log2(z), from: 0.05 }], vlines: [{ x: 0 }] }), keypad(`Oblicz f(${2 ** e}).`, e, `log₂ ${2 ** e} = <b>${e}</b>, bo 2^${e} = ${2 ** e}.`));
}

const mix = (...fs) => s => pick(fs)(s);
export const GEN4 = {
  'fun.slownik1': mix(termPicQ, termPicQ, argValQ),
  'fun.slownik2': mix(termDefQ, termPicQ, monoQ),
  'fun.poj1': mix(readValueQ, readZeroQ, isFunctionQ),
  'fun.poj2': mix(domainStepTask, domainStepTask, domainGraphQ, domainQ),
  'fun.lin1': mix(linCoefQ, linCoefQ, linZeroQ),
  'fun.lin2': mix(linGraphQ, linGraphQ, linZeroQ),
  'fun.kw1': vertexQ,
  'fun.kw2': mix(vertexTask, vertexTask, canonQ),
  'fun.delta1': s => deltaTask(Math.min(s, 0.6)),
  'fun.delta2': mix(deltaTask, deltaTask, deltaSignQ),
  'fun.nier1': quadIneqQ,
  'fun.nier2': mix(quadIneqQ, deltaSignQ),
  'fun.wym1': rationalQ,
  'fun.wym2': mix(rationalQ, domainStepTask, domainGraphQ),
  'fun.exp1': expLogQ,
  'fun.exp2': expLogQ,
  'fun.boss': mix(termPicQ, readValueQ, domainStepTask, domainGraphQ, linGraphQ, linZeroQ, vertexTask, deltaTask, quadIneqQ, rationalQ, expLogQ),
};
