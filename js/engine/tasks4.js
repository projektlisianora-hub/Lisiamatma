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
  const t = rnd(0, 2);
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


// =================== WYMIERNA (rozbudowa) ===================
const sgnTerm = (v, x = '') => v === 0 ? '' : ` ${v > 0 ? '+' : '−'} ${Math.abs(v)}${x}`;
const xMinus = p => p === 0 ? 'x' : `(x ${p > 0 ? '−' : '+'} ${Math.abs(p)})`;
const hypStr = (a, p, q) => `${a < 0 ? '−' : ''}${Math.abs(a)} / ${xMinus(p)}${sgnTerm(q)}`;
const hypPlot = (a, p, q, extra = {}) => plot({ x: [-6, 6], y: [-6, 6], fns: [{ f: x => a / (x - p) + q }], vlines: [{ x: p }], hlines: [{ y: q }], ...extra });

// Odczyt z wykresu: asymptoty, znak a, zbiór wartości
function hypReadQ() {
  const a = pick([1, 2, 3, -1, -2, -3]), p = rnd(-3, 3), q = rnd(-3, 3), t = rnd(0, 3);
  const vis = hypPlot(a, p, q, { pts: [{ x: p + 1, y: q + a, color: C.yint, label: `(${signed(p + 1)}, ${signed(q + a)})` }] });
  if (t === 0) return one(vis, keypad('Wykres to f(x) = a / (x − p) + q. Ile wynosi p?', signed(p), `Pionowa asymptota (czerwona kreska) to x = p, więc <b>p = ${signed(p)}</b>.`, true));
  if (t === 1) return one(vis, keypad('Wykres to f(x) = a / (x − p) + q. Ile wynosi q?', signed(q), `Pozioma asymptota to y = q, więc <b>q = ${signed(q)}</b>.`, true));
  if (t === 2) return one(vis, choice('Co wiesz o współczynniku a?', a > 0 ? 'a > 0' : 'a < 0', [a > 0 ? 'a < 0' : 'a > 0', 'a = 0', 'nie da się tego odczytać'],
    `Gałęzie leżą ${a > 0 ? 'w prawej górnej i lewej dolnej' : 'w lewej górnej i prawej dolnej'} „ćwiartce” wyznaczonej przez asymptoty, więc <b>a ${a > 0 ? '>' : '<'} 0</b>.`));
  return one(vis, choice('Jaki jest zbiór wartości funkcji?', `ℝ ∖ {${signed(q)}}`, [`ℝ ∖ {${signed(p)}}`, 'ℝ', `(${signed(q)}, +∞)`].filter(x => x !== `ℝ ∖ {${signed(q)}}`),
    `Wykres zbliża się do poziomej asymptoty y = ${signed(q)}, ale jej nie dotyka. Przyjmuje wszystkie inne wartości: <b>ℝ ∖ {${signed(q)}}</b>.`));
}

// Wzór z wykresu
function hypFormulaQ() {
  const a = pick([1, 2, 3, -1, -2, -3]), p = rnd(-3, 3) || 2, q = rnd(-3, 3);
  const vis = hypPlot(a, p, q, { pts: [{ x: p + 1, y: q + a, color: C.yint, label: `(${signed(p + 1)}, ${signed(q + a)})` }] });
  const ok = `f(x) = ${hypStr(a, p, q)}`;
  const wrong = [`f(x) = ${hypStr(a, -p, q)}`, `f(x) = ${hypStr(-a, p, q)}`, `f(x) = ${hypStr(a, q === p ? p + 1 : q, p)}`, `f(x) = ${hypStr(a, p, -q || q + 1)}`].filter(w => w !== ok);
  return one(vis, choice('Który wzór pasuje do wykresu?', ok, wrong,
    `Asymptoty: x = ${signed(p)} i y = ${signed(q)}, więc f(x) = a / ${xMinus(p)}${sgnTerm(q)}. Punkt (${signed(p + 1)}, ${signed(q + a)}): a / 1${sgnTerm(q)} = ${signed(q + a)}, więc <b>a = ${signed(a)}</b>.`));
}

// Równanie a/(x − p) + q = k krok po kroku
function hypEqTask(scale = 1) {
  const d = pick(scale > 1 ? [-3, -2, 2, 3, 4] : [1, 2, 3]), m = pick(scale > 1 ? [-3, -2, 2, 3] : [1, 2, 3, -1]);
  const a = d * m, p = rnd(-4, 4), q = rnd(-3, 3), k = q + d, x = p + m;
  const eq = `${a < 0 ? '−' : ''}${Math.abs(a)} / ${xMinus(p)}${sgnTerm(q)} = ${signed(k)}`;
  return {
    visual: s => big(eq) + (s >= 1 ? `<div class="dstat">${a < 0 ? '−' : ''}${Math.abs(a)} / ${xMinus(p)} = ${signed(d)}</div>` : '') + (s >= 2 ? `<div class="dstat">${p ? `x ${p > 0 ? '−' : '+'} ${Math.abs(p)}` : 'x'} = ${signed(m)}</div>` : '') + (s >= 3 ? `<div class="dstat" style="color:var(--lime)">x = ${signed(x)}</div>` : ''),
    steps: [
      keypad(q ? `Krok 1: przenieś ${signed(q)} na prawą stronę. Ile wynosi ułamek?` : 'Krok 1: ile wynosi sam ułamek?', signed(d), q ? `${signed(k)} ${q > 0 ? '−' : '+'} ${Math.abs(q)} = <b>${signed(d)}</b>.` : `Nie ma czego przenosić: ułamek = <b>${signed(d)}</b>.`, true),
      keypad(`Krok 2: ${a} podzielone przez mianownik daje ${d}. Ile wynosi mianownik?`.replace(/-/g, '−'), signed(m), `Mianownik = ${signed(a)} : ${signed(d)} = <b>${signed(m)}</b>.`, true),
      keypad('Krok 3: ile wynosi x?', signed(x), `x = ${signed(m)}${sgnTerm(p)} = <b>${signed(x)}</b>. Sprawdź dziedzinę: x ≠ ${signed(p)}, więc wynik jest dobry.`, true),
    ],
  };
}

// Monotoniczność hiperboli: pułapka „w całej dziedzinie”
function hypMonoQ() {
  const a = pick([1, 2, -1, -2, 3, -3]), p = rnd(-3, 3), q = rnd(-2, 2), dir = a > 0 ? 'malejąca' : 'rosnąca', inv = a > 0 ? 'rosnąca' : 'malejąca';
  const I = `(−∞, ${signed(p)}) i osobno w (${signed(p)}, +∞)`;
  return one(big(`f(x) = ${hypStr(a, p, q)}`) + hypPlot(a, p, q), choice('Jaka jest ta funkcja?', `${dir} w ${I}`, [`${dir} w całej dziedzinie ℝ ∖ {${signed(p)}}`, `${inv} w ${I}`, `${dir} w ℝ`],
    `a ${a > 0 ? '> 0' : '< 0'}, więc każda gałąź jest <b>${dir}</b>. Ale tylko osobno! Na całej dziedzinie nie: ${a > 0 ? `lewa gałąź jest pod asymptotą, a prawa nad nią, więc przechodząc przez x = ${signed(p)} wartości skaczą w górę` : `lewa gałąź jest nad asymptotą, a prawa pod nią, więc wartości skaczą w dół`}.`));
}

// Postać (bx + c)/(x − p) → a/(x − p) + q (poziom trudny)
function hypCanonTask() {
  const b = pick([1, 2, 3, -2]), p = rnd(-4, 4) || 3, a = pick([1, 2, 3, 4, 5, -1, -2, -3]), c = a - b * p;
  if (c === 0) return hypCanonTask();
  const co = v => (v === 1 ? '' : v === -1 ? '−' : signed(v)), bx = `${co(b)}x`;
  const num = `${bx}${sgnTerm(c)}`, bP = `${co(b)}${b === 1 || b === -1 ? '' : '·'}${xMinus(p)}`, bPexp = `${bx}${sgnTerm(-b * p)}`;
  const f = `f(x) = (${num}) / ${xMinus(p)}`;
  return {
    visual: s => big(f) + (s >= 1 ? `<div class="dstat">${num} = ${bP}${sgnTerm(a)}</div>` : '') + (s >= 2 ? `<div class="dstat">f(x) = ${hypStr(a, p, b)}</div>` : '') + (s >= 3 ? hypPlot(a, p, b) : ''),
    steps: [
      keypad(`Krok 1: zapisz licznik jako ${bP} + r. Ile wynosi r?`, signed(a), `${bP} = ${bPexp}. Do licznika ${num} brakuje: ${signed(c)} − (${signed(-b * p)}) = <b>${signed(a)}</b>.`, true),
      keypad('Krok 2: rozbij ułamek na dwa. Ile wynosi q w postaci a / (x − p) + q?', signed(b), `${bP} / ${xMinus(p)} = ${signed(b)}, więc <b>q = ${signed(b)}</b>, a zostaje ${hypStr(a, p, 0)}.`, true),
      choice('Krok 3: jakie są asymptoty?', `x = ${signed(p)}, y = ${signed(b)}`, [`x = ${signed(-p)}, y = ${signed(b)}`, `x = ${signed(p)}, y = ${signed(a)}`, `x = ${signed(b)}, y = ${signed(p)}`], `Pionowa: mianownik = 0, czyli <b>x = ${signed(p)}</b>. Pozioma: <b>y = q = ${signed(b)}</b>.`),
    ],
  };
}

// =================== WYKŁADNICZA (rozbudowa) ===================
const POW = { 2: [1, 2, 3, 4, 5, 6], 3: [1, 2, 3, 4], 5: [1, 2, 3], 10: [1, 2, 3] };
// Równanie wykładnicze krok po kroku
function expEqTask(scale = 1) {
  const t = scale > 1 ? rnd(0, 2) : rnd(0, 1);
  if (t === 0) { // b^(x+k) = N
    const b = pick([2, 3, 5]), m = pick(POW[b]), k = rnd(-3, 3), N = b ** m, x = m - k;
    const lhs = k ? `${b}^(x${sgnTerm(k)})` : `${b}^x`;
    return { visual: s => big(`${lhs} = ${N}`) + (s >= 1 ? `<div class="dstat">${lhs} = ${b}^${m}</div>` : '') + (s >= 2 ? `<div class="dstat" style="color:var(--lime)">x = ${signed(x)}</div>` : ''),
      steps: [keypad(`Krok 1: zapisz ${N} jako potęgę ${b}. ${N} = ${b}<sup>?</sup>`, m, `${b}^${m} = ${N}, więc wykładnik to <b>${m}</b>.`),
        keypad('Krok 2: te same podstawy, więc porównaj wykładniki. x = ?', signed(x), `${k ? `x${sgnTerm(k)} = ${m}, więc ` : ''}<b>x = ${signed(x)}</b>.`, true)] };
  }
  if (t === 1) { // b^x = 1/b^m
    const b = pick([2, 3, 5]), m = pick(POW[b].slice(0, 3)), N = b ** m;
    return { visual: s => big(`${b}^x = 1/${N}`) + (s >= 1 ? `<div class="dstat">1/${N} = ${b}^(−${m})</div>` : ''),
      steps: [keypad(`Krok 1: 1/${N} jako potęga ${b}. 1/${N} = ${b}<sup>?</sup>`, signed(-m), `${N} = ${b}^${m}, a odwrotność to wykładnik ujemny: 1/${N} = ${b}^(−${m}). Odpowiedź: <b>−${m}</b>.`, true),
        keypad('Krok 2: x = ?', signed(-m), `Porównujesz wykładniki: <b>x = −${m}</b>.`, true)] };
  }
  // (c^2)^x = c^n, np. 4^x = 8
  const c = pick([2, 3]), b = c * c, n = pick(c === 2 ? [1, 3, 5, 7] : [1, 3, 5]), N = c ** n;
  return { visual: s => big(`${b}^x = ${N}`) + (s >= 1 ? `<div class="dstat">${c}^(2x) = ${c}^${n}</div>` : ''),
    steps: [choice(`Krok 1: ${N} nie jest potęgą ${b}. Jaką wspólną podstawę wybrać?`, String(c), [String(b), String(N), '10'], `${b} = ${c}^2 i ${N} = ${c}^${n}. Wspólna podstawa: <b>${c}</b>.`),
      keypad(`Krok 2: ${b}^x = ${c}^(2x), a ${N} = ${c}<sup>?</sup>`, n, `${c}^${n} = ${N}, więc <b>${n}</b>.`),
      choice('Krok 3: 2x = ' + n + '. Ile wynosi x?', `${n}/2`, [`${n * 2}`, `${n - 2}`, `2/${n}`].filter(v => v !== `${n}/2`), `x = <b>${n}/2</b>. Wynik nie musi być całkowity!`)] };
}

// Nierówność wykładnicza: pułapka przy podstawie < 1
function expIneqQ(scale = 1) {
  const up = scale < 1 ? true : Math.random() < 0.5, m = rnd(2, 4), gt = Math.random() < 0.5;
  if (up) { const N = 2 ** m, r = gt ? `x > ${m}` : `x < ${m}`;
    return one(big(`2^x ${gt ? '>' : '<'} ${N}`) + plot({ x: [-2, 6], y: [-1, 20], fns: [{ f: x => 2 ** x }], hlines: [{ y: N, color: C.yint }] }),
      choice('Rozwiąż nierówność.', r, [gt ? `x < ${m}` : `x > ${m}`, gt ? `x > ${N}` : `x < ${N}`, gt ? `x ≥ ${m}` : `x ≤ ${m}`],
        `${N} = 2^${m}. Podstawa 2 > 1, funkcja rośnie, więc znak <b>zostaje</b>: <b>${r}</b>.`)); }
  const N = 2 ** m, r = gt ? `x < −${m}` : `x > −${m}`;
  return one(big(`(1/2)^x ${gt ? '>' : '<'} ${N}`) + plot({ x: [-6, 2], y: [-1, 20], fns: [{ f: x => 0.5 ** x }], hlines: [{ y: N, color: C.yint }] }),
    choice('Rozwiąż nierówność.', r, [gt ? `x > −${m}` : `x < −${m}`, gt ? `x < ${m}` : `x > ${m}`, gt ? `x > ${m}` : `x < ${m}`],
      `${N} = (1/2)^(−${m}). Podstawa 1/2 < 1, funkcja <b>maleje</b>, więc znak się <b>odwraca</b>: <b>${r}</b>.`));
}

// Porównywanie potęg
function expCompareQ() {
  const up = Math.random() < 0.5, b = up ? pick(['3', '1,5', '5/4']) : pick(['2/3', '0,7', '1/4']), e1 = rnd(-4, 6); let e2 = rnd(-4, 6); if (e2 === e1) e2 = e1 + 2;
  const ans = (up ? e1 > e2 : e1 < e2) ? '>' : '<', B = /\/|,/.test(b) ? `(${b})` : b;
  return one(big(`${B}^${e1 < 0 ? `(${e1})` : e1} ? ${B}^${e2 < 0 ? `(${e2})` : e2}`.replace(/-/g, '−')),
    choice('Jaki znak wstawić?', ans, ['>', '<', '=', 'nie da się porównać'].filter(x => x !== ans),
      `Podstawa ${b} jest ${up ? 'większa od 1: funkcja rośnie, większy wykładnik daje większą liczbę' : 'między 0 a 1: funkcja maleje, większy wykładnik daje mniejszą liczbę'}. Odpowiedź: <b>${ans}</b>.`));
}

// Podstawa z wykresu
function expBaseQ() {
  const a = pick([2, 3, 4, '1/2', '1/3']), v = typeof a === 'number' ? a : 1 / +a.slice(2);
  const px = typeof a === 'number' ? 1 : -1, py = typeof a === 'number' ? a : +a.slice(2);
  return one(plot({ x: [-4, 4], y: [-1, 7], fns: [{ f: x => v ** x }], hlines: [{ y: 0 }], pts: [{ x: 0, y: 1, color: C.yint, label: '(0, 1)' }, { x: px, y: py, color: C.vertex, label: `(${signed(px)}, ${py})` }] }),
    choice('To wykres f(x) = aˣ. Ile wynosi a?', String(a), ['2', '3', '4', '1/2', '1/3'].filter(x => x !== String(a)),
      px === 1 ? `f(1) = a^1 = a, a wykres przechodzi przez (1, ${py}), więc <b>a = ${a}</b>.` : `f(−1) = a^(−1) = 1/a = ${py}, więc <b>a = ${a}</b>.`));
}

// Przesunięcia wykresu
function expShiftQ() {
  const p = rnd(-3, 3), q = rnd(-3, 3), t = rnd(0, 2), f = `f(x) = 2^${p ? `(x${sgnTerm(-p)})` : 'x'}${sgnTerm(q)}`;
  const vis = big(f) + plot({ x: [-5, 5], y: [-4, 8], fns: [{ f: x => 2 ** (x - p) + q }], hlines: [{ y: q }] });
  if (t === 0) return one(vis, keypad('Asymptota pozioma ma równanie y = ?', signed(q), `Wykres 2^x zbliża się do y = 0. Dodanie ${signed(q)} przesuwa wszystko w pionie: <b>y = ${signed(q)}</b>.`, true));
  if (t === 1) return one(vis, choice('Jaki jest zbiór wartości?', `(${signed(q)}, +∞)`, [`[${signed(q)}, +∞)`, 'ℝ', `(${signed(p)}, +∞)`], `2^(…) jest zawsze dodatnie, więc f(x) > ${signed(q)}: <b>(${signed(q)}, +∞)</b>. Nawias okrągły, bo asymptoty wykres nie dotyka.`));
  return one(vis, keypad(`Oblicz f(${signed(p)}).`, signed(1 + q), `Wykładnik: ${signed(p)} − (${signed(p)}) = 0, a 2^0 = 1. Wynik: 1${sgnTerm(q)} = <b>${signed(1 + q)}</b>.`, true));
}

// Wzrost i zanik w życiu
function growthTask(scale = 1) {
  const t = rnd(0, 2);
  if (t === 0) { const S = pick([100, 200, 500]), n = rnd(2, scale > 1 ? 6 : 4);
    return one(big(`N(t) = ${S} · 2^t`), keypad(`W hodowli jest ${S} bakterii, a ich liczba podwaja się co godzinę. Ile będzie ich po ${n} h?`, S * 2 ** n, `${S} · 2^${n} = ${S} · ${2 ** n} = <b>${S * 2 ** n}</b>.`)); }
  if (t === 1) { const D = pick([800, 1600, 640]), h = pick([2, 3, 4]), n = rnd(2, 4);
    return one(big(`m(t) = ${D} · (1/2)^(t/${h})`), keypad(`Lek: ${D} mg w organizmie, co ${h} h ubywa połowa. Ile mg zostanie po ${n * h} h?`, D / 2 ** n, `${n * h} h to ${n} okresy po ${h} h: ${D} · (1/2)^${n} = ${D} : ${2 ** n} = <b>${D / 2 ** n}</b>.`)); }
  const K = pick([1000, 2000, 5000]), n = 2;
  return one(big(`K(n) = ${K} · 1,1^n`), keypad(`Lokata ${K} zł, 10% rocznie, odsetki doliczane co roku. Ile zł po ${n} latach?`, Math.round(K * 1.21), `${K} · 1,1 = ${K * 1.1}, potem ${K * 1.1} · 1,1 = <b>${Math.round(K * 1.21)}</b>. Odsetki rosną, bo liczą się też od odsetek.`));
}

// =================== LOGARYTMICZNA ===================
function logValQ(scale = 1) {
  const b = pick([2, 3, 5, 10]), k = rnd(scale < 1 ? 0 : -2, POW[b].at(-1) > 4 ? 4 : POW[b].at(-1));
  if (scale > 1 && Math.random() < 0.3) { const c = pick([2, 3]), n = pick([1, 3, 5]);
    return one(big(`log_${c * c}(${c ** n})`.replace(/_(\d+)/, (_, d) => `<sub>${d}</sub>`)), choice('Ile wynosi ten logarytm?', `${n}/2`, [`${n}`, `2/${n}`, `${n * 2}`].filter(v => v !== `${n}/2`),
      `Pytasz: ${c * c} do jakiej potęgi daje ${c ** n}? ${c * c} = ${c}^2, ${c ** n} = ${c}^${n}, więc (${c}^2)^x = ${c}^${n}, 2x = ${n}, <b>x = ${n}/2</b>.`)); }
  const N = k >= 0 ? String(b ** k) : `1/${b ** -k}`;
  return one(big(`log<sub>${b}</sub> ${N}`), keypad('Ile wynosi ten logarytm?', signed(k), `Pytasz: ${b} do jakiej potęgi daje ${N}? ${b}^${k < 0 ? `(${signed(k)})` : k} = ${N}, więc <b>${signed(k)}</b>.`, true));
}
function logDomainQ(scale = 1) {
  const p = rnd(-5, 5) || 2, t = scale > 1 ? rnd(0, 2) : rnd(0, 1);
  if (t === 0) return one(big(`f(x) = log<sub>3</sub>(x${sgnTerm(-p)})`), choice('Jaka jest dziedzina?', `(${signed(p)}, +∞)`, [`[${signed(p)}, +∞)`, `(${signed(-p)}, +∞)`, `(−∞, ${signed(p)})`], `Argument logarytmu > 0: x${sgnTerm(-p)} > 0, czyli x > ${signed(p)}: <b>(${signed(p)}, +∞)</b>.`));
  if (t === 1) return one(big(`f(x) = log<sub>2</sub>(${p} − x)`.replace(/-/g, '−')), choice('Jaka jest dziedzina?', `(−∞, ${signed(p)})`, [`(${signed(p)}, +∞)`, `(−∞, ${signed(p)}]`, `(${signed(-p)}, +∞)`], `${p} − x > 0, więc −x > ${signed(-p)}. Dzielisz przez −1 i <b>odwracasz znak</b>: x < ${signed(p)}, czyli <b>(−∞, ${signed(p)})</b>.`.replace(/-/g, '−')));
  const c = pick([1, 2, 3]), c2 = c * c;
  return one(big(`f(x) = log(x^2 − ${c2})`), choice('Jaka jest dziedzina?', `(−∞, −${c}) ∪ (${c}, +∞)`, [`(${c}, +∞)`, `(−${c}, ${c})`, `(${c2}, +∞)`], `x^2 − ${c2} > 0. Parabola z ramionami w górę i miejscami zerowymi ±${c} jest nad osią na zewnątrz: <b>(−∞, −${c}) ∪ (${c}, +∞)</b>.`));
}
function logBaseGraphQ() {
  const a = pick([2, 3, 4, '1/2', '1/3']), v = typeof a === 'number' ? a : 1 / +a.slice(2);
  const pt = typeof a === 'number' ? { x: a, y: 1 } : { x: +a.slice(2), y: -1 };
  return one(plot({ x: [-1, 7], y: [-3, 3], fns: [{ f: x => Math.log(x) / Math.log(v), from: 0.03 }], vlines: [{ x: 0 }], pts: [{ x: 1, y: 0, color: C.zero, label: '(1, 0)', dy: 18 }, { x: pt.x, y: pt.y, color: C.vertex, label: `(${pt.x}, ${signed(pt.y)})` }] }),
    choice('To wykres f(x) = log<sub>a</sub> x. Ile wynosi a?', String(a), ['2', '3', '4', '1/2', '1/3'].filter(x => x !== String(a)),
      pt.y === 1 ? `log<sub>a</sub> a = 1, a wykres przechodzi przez (${pt.x}, 1), więc <b>a = ${a}</b>.` : `log<sub>a</sub> ${pt.x} = −1 znaczy a^(−1) = ${pt.x}, czyli 1/a = ${pt.x}, więc <b>a = ${a}</b>. Wykres maleje, bo a < 1.`));
}
function logPropsQ() {
  const p = rnd(-3, 3), q = rnd(-2, 2), t = rnd(0, 2), f = `f(x) = log<sub>2</sub>${p ? `(x${sgnTerm(-p)})` : ' x'}${sgnTerm(q)}`;
  const vis = big(f) + plot({ x: [-5, 7], y: [-4, 4], fns: [{ f: x => Math.log2(x - p) + q, from: p + 0.03 }], vlines: [{ x: p }] });
  if (t === 0) return one(vis, keypad('Asymptota pionowa ma równanie x = ?', signed(p), `Argument x${sgnTerm(-p)} musi być > 0, a przy x → ${signed(p)} wykres spada w dół bez końca. Asymptota: <b>x = ${signed(p)}</b>.`, true));
  if (t === 1) return one(vis, keypad(`Oblicz f(${signed(p + 4)}).`, signed(2 + q), `Argument: ${signed(p + 4)}${sgnTerm(-p)} = 4, a log<sub>2</sub> 4 = 2. Wynik: 2${sgnTerm(q)} = <b>${signed(2 + q)}</b>.`, true));
  return one(vis, choice('Jaki jest zbiór wartości?', 'ℝ', [`(${signed(q)}, +∞)`, `(${signed(p)}, +∞)`, '(0, +∞)'].filter((x, i, A) => A.indexOf(x) === i).concat(['[0, +∞)']).slice(0, 3), 'Logarytm przyjmuje <b>wszystkie</b> wartości: rośnie bez końca (powoli) i spada bez końca przy asymptocie. Zbiór wartości: <b>ℝ</b>. Przesunięcia tego nie zmieniają.'));
}
// Równanie logarytmiczne krok po kroku
function logEqTask(scale = 1) {
  if (scale >= 1 && Math.random() < 0.4) { // log₂x + log₂c = n
    const c = pick([2, 4, 8]), x = pick([2, 4, 8, 16].filter(v => v * c <= 128)), n = Math.log2(c * x);
    return { visual: s => big(`log<sub>2</sub> x + log<sub>2</sub> ${c} = ${n}`) + (s >= 1 ? `<div class="dstat">log<sub>2</sub>(${c}x) = ${n}</div>` : '') + (s >= 2 ? `<div class="dstat">${c}x = ${c * x}</div>` : ''),
      steps: [keypad(`Krok 1: suma logarytmów to logarytm iloczynu: log₂(?·x). Jaka liczba?`, c, `log<sub>a</sub> b + log<sub>a</sub> c = log<sub>a</sub>(b·c), więc log₂(<b>${c}</b>x) = ${n}.`),
        keypad(`Krok 2: z definicji ${c}x = 2^${n}. Ile to jest?`, c * x, `2^${n} = <b>${c * x}</b>.`),
        keypad('Krok 3: x = ?', x, `x = ${c * x} : ${c} = <b>${x}</b>. Dziedzina: x > 0, pasuje.`)] };
  }
  const b = pick([2, 3]), k = rnd(1, b === 2 ? 4 : 3), a = pick(scale < 1 ? [1] : [1, 2, 3]), x = rnd(1, 6), c = b ** k - a * x;
  const arg = `${a === 1 ? '' : a}x${sgnTerm(c)}`;
  return { visual: s => big(`log<sub>${b}</sub>(${arg}) = ${k}`) + (s >= 1 ? `<div class="dstat">${arg} = ${b}^${k} = ${b ** k}</div>` : '') + (s >= 2 ? `<div class="dstat" style="color:var(--lime)">x = ${x}</div>` : ''),
    steps: [keypad(`Krok 1: z definicji ${arg} = ${b}^${k}. Ile to jest?`, b ** k, `log<sub>${b}</sub>(…) = ${k} znaczy: ${b}^${k} = (…). ${b}^${k} = <b>${b ** k}</b>.`),
      keypad('Krok 2: rozwiąż równanie liniowe. x = ?', x, a === 1 ? `x = ${b ** k}${sgnTerm(-c)} = <b>${x}</b>.` : `${arg} = ${b ** k}, ${a}x = ${a * x}, więc <b>x = ${x}</b>.`),
      choice('Krok 3: sprawdź dziedzinę. Czy wynik pasuje?', 'tak, argument jest dodatni', ['nie, argument jest ujemny', 'nie, argument jest zerem', 'dziedziny nie trzeba sprawdzać'], `Wstawiasz x = ${x}: ${a * x}${sgnTerm(c)} = ${b ** k} > 0. <b>Pasuje.</b> Zawsze sprawdzaj, czy argument logarytmu jest dodatni!`)] };
}
// Nierówność logarytmiczna: pułapka z dziedziną
function logIneqQ(scale = 1) {
  const m = rnd(1, 4), N = 2 ** m, t = scale < 1 ? rnd(0, 1) : rnd(0, 2);
  if (t === 0) return one(big(`log<sub>2</sub> x > ${m}`) + plot({ x: [-1, 18], y: [-3, 5], fns: [{ f: x => Math.log2(x), from: 0.05 }], hlines: [{ y: m, color: C.yint }], vlines: [{ x: 0 }] }),
    choice('Rozwiąż nierówność.', `x > ${N}`, [`x > ${m}`, `0 < x < ${N}`, `x < ${N}`], `${m} = log<sub>2</sub> ${N}. Funkcja rośnie (2 > 1), więc znak zostaje: <b>x > ${N}</b>. Te x są już dodatnie.`));
  if (t === 1) return one(big(`log<sub>2</sub> x < ${m}`) + plot({ x: [-1, 18], y: [-3, 5], fns: [{ f: x => Math.log2(x), from: 0.05 }], hlines: [{ y: m, color: C.yint }], vlines: [{ x: 0 }], xbar: { from: 0, to: N, openL: true, openR: true } }),
    choice('Rozwiąż nierówność.', `0 < x < ${N}`, [`x < ${N}`, `x > ${N}`, `x < ${m}`], `Z monotoniczności: x < ${N}. Ale dziedzina to x > 0! Razem: <b>0 < x < ${N}</b>. To najczęstsza pułapka.`));
  const k = rnd(1, 3), V = 2 ** k;
  return one(big(`log<sub>½</sub> x > ${k}`), choice('Rozwiąż nierówność.', `0 < x < 1/${V}`, [`x > 1/${V}`, `x < 1/${V}`, `x > ${V}`], `${k} = log<sub>½</sub>(1/${V}). Podstawa 1/2 < 1, funkcja maleje, więc znak się <b>odwraca</b>: x < 1/${V}. Z dziedziną: <b>0 < x < 1/${V}</b>.`));
}
// Szacowanie logarytmu
function logCompareQ() {
  const n = rnd(2, 6), lo = 2 ** n, x = rnd(lo + 1, 2 * lo - 1);
  return one(big(`log<sub>2</sub> ${x}`), choice('Między jakimi liczbami całkowitymi leży ten logarytm?', `${n} i ${n + 1}`, [`${n - 1} i ${n}`, `${n + 1} i ${n + 2}`, `${x - 1} i ${x}`], `2^${n} = ${lo} < ${x} < ${2 * lo} = 2^${n + 1}, więc log<sub>2</sub> ${x} leży między <b>${n} i ${n + 1}</b>.`));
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
  'fun.wym1': mix(rationalQ, hypReadQ, hypReadQ, hypFormulaQ),
  'fun.wym2': s => (s > 1 ? mix(hypEqTask, hypCanonTask, hypMonoQ, hypFormulaQ, domainStepTask) : mix(hypEqTask, hypEqTask, hypMonoQ, hypFormulaQ, domainStepTask))(s),
  'fun.exp1': mix(expLogQ, expBaseQ, expShiftQ, growthTask, expCompareQ),
  'fun.exp2': mix(expEqTask, expEqTask, expIneqQ, expCompareQ, growthTask),
  'fun.log1': mix(logValQ, logValQ, logBaseGraphQ, logPropsQ, logDomainQ),
  'fun.log2': mix(logEqTask, logEqTask, logIneqQ, logCompareQ, logDomainQ),
  'fun.boss': mix(termPicQ, readValueQ, domainStepTask, domainGraphQ, linGraphQ, linZeroQ, vertexTask, deltaTask, quadIneqQ, hypEqTask, hypReadQ, expEqTask, expIneqQ, logEqTask, logIneqQ),
};
