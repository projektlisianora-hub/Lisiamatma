// Generatory zadań: Obserwatorium Kątów (trygonometria).
import { rnd, pick, shuffle, choice, keypad, big, one } from './tasks.js';
import { plot, C } from '../plot.js';

// Trójkąt prostokątny z bokami (a przy kącie α przeciwległa, b przyległa, c przeciwprostokątna)
export function triSVG(a, b, c, opts = {}) {
  const W = 300, H = 200, s = Math.min(220 / b, 150 / a);
  const A = [40, 170], B = [40 + b * s, 170], Cc = [40 + b * s, 170 - a * s]; // kąt prosty w B, α w A
  const lab = (p, q, t, col, dx = 0, dy = 0) => `<text x="${(p[0] + q[0]) / 2 + dx}" y="${(p[1] + q[1]) / 2 + dy}" fill="${col}" font-size="16" font-weight="700" text-anchor="middle">${t}</text>`;
  const hl = opts.hl || {};
  return `<svg class="vis" viewBox="0 0 ${W} ${H}" style="max-width:320px" role="img" aria-label="Trójkąt prostokątny">
    <polygon points="${A} ${B} ${Cc}" fill="#33f0ff11" stroke="var(--mute)" stroke-width="2"/>
    <line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${hl.b || 'var(--mute)'}" stroke-width="${hl.b ? 5 : 2}"/>
    <line x1="${B[0]}" y1="${B[1]}" x2="${Cc[0]}" y2="${Cc[1]}" stroke="${hl.a || 'var(--mute)'}" stroke-width="${hl.a ? 5 : 2}"/>
    <line x1="${A[0]}" y1="${A[1]}" x2="${Cc[0]}" y2="${Cc[1]}" stroke="${hl.c || 'var(--mute)'}" stroke-width="${hl.c ? 5 : 2}"/>
    <rect x="${B[0] - 14}" y="${B[1] - 14}" width="14" height="14" fill="none" stroke="var(--mute)"/>
    <path d="M${A[0] + 30} ${A[1]} A30 30 0 0 0 ${A[0] + 30 * b / c} ${A[1] - 30 * a / c}" fill="none" stroke="var(--amber)" stroke-width="2"/>
    <text x="${A[0] + 38}" y="${A[1] - 8}" fill="var(--amber)" font-size="15" font-weight="700">α</text>
    ${opts.labels !== false ? lab(B, Cc, opts.la ?? a, hl.a || 'var(--ink)', 16, 4) + lab(A, B, opts.lb ?? b, hl.b || 'var(--ink)', 0, 20) + lab(A, Cc, opts.lc ?? c, hl.c || 'var(--ink)', -14, -8) : ''}</svg>`;
}
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [6, 8, 10], [7, 24, 25]];
const FN = { sin: ['przeciwległa', 'przeciwprostokątna'], cos: ['przyległa', 'przeciwprostokątna'], tg: ['przeciwległa', 'przyległa'] };

function ratioQ() {
  const [a, b, c] = pick(TRIPLES), fn = pick(['sin', 'cos', 'tg']);
  const val = { sin: `${a}/${c}`, cos: `${b}/${c}`, tg: `${a}/${b}` };
  const wrong = Object.values(val).filter(v => v !== val[fn]).concat([`${c}/${a}`, `${b}/${a}`]);
  return one(triSVG(a, b, c), choice(`Ile wynosi <b>${fn} α</b>?`, val[fn], wrong,
    `${fn} α = ${FN[fn][0]} / ${FN[fn][1]} = <b>${val[fn]}</b>. Przyprostokątna ${FN[fn][0] === 'przeciwległa' ? 'naprzeciw kąta α' : 'leżąca przy kącie α'}.`));
}
function sideNameQ() {
  const [a, b, c] = pick(TRIPLES), k = pick(['a', 'b', 'c']);
  const nm = { a: 'Przyprostokątna przeciwległa do α', b: 'Przyprostokątna przyległa do α', c: 'Przeciwprostokątna' };
  return one(triSVG(a, b, c, { hl: { [k]: '#ff3df2' } }), choice('Jak nazywa się podświetlony bok?', nm[k], Object.values(nm).filter(v => v !== nm[k]).concat(['Wysokość']),
    'Przeciwprostokątna leży naprzeciw kąta prostego i jest najdłuższa. Przyprostokątne tworzą kąt prosty: jedna leży przy α, druga naprzeciw α.'));
}
function sideCalcQ() {
  const [a, b, c] = pick(TRIPLES), k = rnd(1, 3), A = a * k, B = b * k, Cc = c * k;
  return one(triSVG(a, b, c, { la: '?', lb: B, lc: Cc }) + `<p class="mute" style="text-align:center;margin:0">sin α = ${a}/${c}</p>`, keypad('Ile wynosi bok oznaczony „?”', A,
    `sin α = przeciwległa / przeciwprostokątna, więc ? = sin α · ${Cc} = ${a}/${c} · ${Cc} = <b>${A}</b>.`));
}

const SPEC = { 30: { sin: '1/2', cos: '√3/2', tg: '√3/3' }, 45: { sin: '√2/2', cos: '√2/2', tg: '1' }, 60: { sin: '√3/2', cos: '1/2', tg: '√3' } };
const VALS = ['1/2', '√2/2', '√3/2', '√3/3', '1', '√3'];
function specialQ() {
  const ang = pick([30, 45, 60]), fn = pick(['sin', 'cos', 'tg']);
  return one(big(`${fn} ${ang}° = ?`), choice('Wartość dla kąta specjalnego.', SPEC[ang][fn], shuffle(VALS.filter(v => v !== SPEC[ang][fn])),
    `Tabelka: sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2. Cosinus to ta sama tabelka czytana od tyłu. tg = sin / cos. Tu: <b>${SPEC[ang][fn]}</b>.`));
}
function specialAngleQ() {
  const ang = pick([30, 45, 60]), fn = pick(['sin', 'cos']);
  return one(big(`${fn} α = ${SPEC[ang][fn]}`), choice('Ile wynosi kąt ostry α?', `${ang}°`, ['30°', '45°', '60°', '90°'].filter(x => x !== `${ang}°`),
    `${fn} ${ang}° = ${SPEC[ang][fn]}, więc <b>α = ${ang}°</b>.`));
}

function identityQ() {
  const [a, b, c] = pick(TRIPLES), t = rnd(0, 2);
  if (t === 0) return one(big(`sin α = ${a}/${c}, α ostry`), choice('Oblicz cos α.', `${b}/${c}`, [`${a}/${b}`, `${c}/${b}`, `${c - a}/${c}`],
    `sin²α + cos²α = 1, więc cos²α = 1 − ${a * a}/${c * c} = ${b * b}/${c * c}, a cos α = <b>${b}/${c}</b> (dodatni, bo α ostry).`));
  if (t === 1) return one(big(`sin α = ${a}/${c}, cos α = ${b}/${c}`), choice('Oblicz tg α.', `${a}/${b}`, [`${b}/${a}`, `${a * b}/${c * c}`, `${a}/${c}`],
    `tg α = sin α / cos α = (${a}/${c}) : (${b}/${c}) = <b>${a}/${b}</b>.`));
  const ang = rnd(10, 80);
  return one(big(`sin²${ang}° + cos²${ang}° = ?`), keypad('Jedynka trygonometryczna!', 1, 'Dla <b>każdego</b> kąta sin²α + cos²α = <b>1</b>.'));
}

// Koło jednostkowe
export function unitCircle(deg, opts = {}) {
  const R = 100, cx = 150, cy = 130, r = deg * Math.PI / 180;
  const px = cx + R * Math.cos(r), py = cy - R * Math.sin(r);
  const q = ['I', 'II', 'III', 'IV'];
  return `<svg class="vis" viewBox="0 0 300 260" style="max-width:320px" role="img" aria-label="Koło jednostkowe, kąt ${deg}°">
    <line x1="20" x2="280" y1="${cy}" y2="${cy}" stroke="var(--mute)"/><line x1="${cx}" x2="${cx}" y1="10" y2="250" stroke="var(--mute)"/>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--line)" stroke-width="2"/>
    ${opts.quads !== false ? q.map((t, i) => `<text x="${cx + (i === 0 || i === 3 ? 60 : -60)}" y="${cy + (i < 2 ? -60 : 70)}" fill="var(--mute)" font-size="14" text-anchor="middle">${t}</text>`).join('') : ''}
    <path d="M${cx + 26} ${cy} A26 26 0 ${deg % 360 > 180 ? 1 : 0} 0 ${cx + 26 * Math.cos(r)} ${cy - 26 * Math.sin(r)}" fill="none" stroke="var(--amber)" stroke-width="2"/>
    <line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="var(--ink)" stroke-width="2"/>
    <line x1="${px}" y1="${py}" x2="${px}" y2="${cy}" stroke="var(--pink)" stroke-width="4"/>
    <line x1="${cx}" y1="${cy}" x2="${px}" y2="${cy}" stroke="var(--cyan)" stroke-width="4"/>
    <circle cx="${px}" cy="${py}" r="7" fill="var(--lime)"/>
    <text x="${px + (Math.cos(r) >= 0 ? 10 : -10)}" y="${py - 10}" fill="var(--lime)" font-size="13" text-anchor="${Math.cos(r) >= 0 ? 'start' : 'end'}">${opts.label || ''}</text></svg>`;
}
function quadrantQ() {
  const deg = pick([120, 135, 150, 210, 225, 240, 300, 315, 330, 100, 200, 290]);
  const qd = deg < 90 ? 1 : deg < 180 ? 2 : deg < 270 ? 3 : 4;
  const fn = pick(['sin', 'cos', 'tg']);
  const sign = { sin: qd <= 2, cos: qd === 1 || qd === 4, tg: qd === 1 || qd === 3 }[fn];
  return one(big(`${fn} ${deg}°`) + unitCircle(deg), choice('Jaki znak ma ta wartość?', sign ? 'Dodatni (+)' : 'Ujemny (−)', [sign ? 'Ujemny (−)' : 'Dodatni (+)', 'Równy zero', 'Nie istnieje'],
    `Kąt ${deg}° leży w ${['I', 'II', 'III', 'IV'][qd - 1]} ćwiartce. sin to wysokość punktu (różowa), cos to przesunięcie w poziomie (niebieskie). Wierszyk: „W pierwszej wszystkie są dodatnie, w drugiej tylko sinus, w trzeciej tangens i cotangens, a w czwartej cosinus”.`));
}
function reduceQ() {
  const base = pick([30, 45, 60]), k = pick([180 - base, 180 + base, 360 - base]);
  const fn = pick(['sin', 'cos']);
  const qd = k < 180 ? 2 : k < 270 ? 3 : 4;
  const pos = fn === 'sin' ? qd === 2 : qd === 4;
  const v = SPEC[base][fn], ans = pos ? v : `−${v}`;
  return one(big(`${fn} ${k}° = ?`) + unitCircle(k), choice('Sprowadź do kąta ostrego.', ans, [pos ? `−${v}` : v, SPEC[base][fn === 'sin' ? 'cos' : 'sin'], `−${SPEC[base][fn === 'sin' ? 'cos' : 'sin']}`, '0', '1', '−1'].filter(x => x !== ans),
    `${k}° = ${k < 180 ? `180° − ${base}°` : k < 270 ? `180° + ${base}°` : `360° − ${base}°`}. Wartość jak dla ${base}° (${v}), znak według ćwiartki: <b>${ans}</b>.`));
}

// Radiany
const RAD = [[30, 'π/6'], [45, 'π/4'], [60, 'π/3'], [90, 'π/2'], [120, '2π/3'], [135, '3π/4'], [150, '5π/6'], [180, 'π'], [270, '3π/2'], [360, '2π']];
function radQ() {
  const [d, r] = pick(RAD);
  if (Math.random() < 0.5) return one(big(`${d}° = ?`), choice('Zamień na radiany.', r, shuffle(RAD.filter(x => x[1] !== r)).slice(0, 3).map(x => x[1]),
    `180° = π, więc ${d}° = ${d}/180 · π = <b>${r}</b>.`));
  return one(big(`${r} = ? °`), keypad('Zamień na stopnie.', d, `π = 180°, więc ${r} = <b>${d}°</b>.`));
}

// Wykresy sin i cos
const TICKS = [-360, -270, -180, -90, 90, 180, 270, 360].map(v => ({ v, label: `${v}°`.replace('-', '−') }));
function sinGraphQ() {
  const t = rnd(0, 3);
  const fn = pick(['sin', 'cos']);
  const f = fn === 'sin' ? x => Math.sin(x * Math.PI / 180) : x => Math.cos(x * Math.PI / 180);
  const vis = big(`y = ${fn} x`) + plot({ x: [-400, 400], y: [-2, 2], step: 90, xticks: TICKS, fns: [{ f, color: fn === 'sin' ? C.graph : C.graph2 }] });
  if (t === 0) return one(vis, choice('Jaki jest okres tej funkcji?', '360° (2π)', ['180° (π)', '90° (π/2)', '720° (4π)'], `Wykres powtarza się co <b>360°</b>, czyli co 2π.`));
  if (t === 1) return one(vis, choice('Jaki jest zbiór wartości?', '[−1, 1]', ['(−1, 1)', '[0, 1]', 'wszystkie liczby rzeczywiste'], `Fala nigdy nie wychodzi poza 1 ani poniżej −1: <b>[−1, 1]</b>.`));
  if (t === 2) { const x = pick([0, 90, 180, 270]); const v = Math.round(f(x)); return one(vis, keypad(`Odczytaj: ${fn} ${x}° = ?`, String(v).replace('-', '−'), `Na wykresie dla ${x}° wartość to <b>${String(v).replace('-', '−')}</b>.`, true)); }
  const A = pick([2, 3]);
  return one(big(`y = ${A} · ${fn} x`) + plot({ x: [-400, 400], y: [-4, 4], step: 90, xticks: TICKS, fns: [{ f: x => A * f(x) }] }), choice('Jaki jest zbiór wartości?', `[−${A}, ${A}]`, ['[−1, 1]', `[0, ${A}]`, `[−${A + 1}, ${A + 1}]`], `Liczba ${A} przed ${fn} rozciąga falę ${A} razy w pionie: <b>[−${A}, ${A}]</b>.`));
}

// Tangens
function tanQ() {
  const t = rnd(0, 4);
  const vis = plot({ x: [-280, 280], y: [-4, 4], step: 90, xticks: TICKS.filter(x => Math.abs(x.v) <= 270), fns: [{ f: x => Math.tan(x * Math.PI / 180) }], vlines: [{ x: -270 }, { x: -90 }, { x: 90 }, { x: 270 }] });
  if (t === 0) return one(big('y = tg x') + vis, choice('Jaki jest okres tangensa?', '180° (π)', ['360° (2π)', '90° (π/2)', 'nie ma okresu'], 'Tangens powtarza się co <b>180°</b> (π), dwa razy częściej niż sinus.'));
  if (t === 1) return one(big('y = tg x') + vis, choice('Dla jakiego kąta tangens NIE istnieje?', '90°', ['0°', '45°', '180°'], 'tg x = sin x / cos x, a cos 90° = 0, więc dzielimy przez zero. Tam są <b>asymptoty</b> (czerwone linie).'));
  if (t === 2) { const ang = pick([45, 135, 225, 315]); const v = ang === 45 || ang === 225 ? '1' : '−1'; return one(big(`tg ${ang}° = ?`), choice('Policz.', v, [v === '1' ? '−1' : '1', '0', '√3'], `tg 45° = 1. ${ang}° leży w ${ang < 90 ? 'I' : ang < 180 ? 'II' : ang < 270 ? 'III' : 'IV'} ćwiartce, gdzie tangens jest ${v === '1' ? 'dodatni' : 'ujemny'}: <b>${v}</b>.`)); }
  if (t === 3) { const ang = pick([30, 45, 60]); const ctg = { 30: '√3', 45: '1', 60: '√3/3' }[ang]; return one(big(`ctg ${ang}° = ?`), choice('Cotangens to odwrotność tangensa.', ctg, shuffle(VALS.filter(v => v !== ctg)).slice(0, 3),
    `ctg α = 1 / tg α = cos α / sin α. tg ${ang}° = ${SPEC[ang].tg}, więc ctg ${ang}° = <b>${ctg}</b>.`)); }
  return one(big('y = tg x') + vis, choice('Jaki jest zbiór wartości tangensa?', 'wszystkie liczby rzeczywiste', ['[−1, 1]', '[0, +∞)', '(−1, 1)'], 'W pobliżu asymptot tangens ucieka do +∞ i −∞, więc przyjmuje <b>wszystkie</b> wartości.'));
}

// Funkcje cyklometryczne (arcusy)
const ARC = [
  ['arcsin', '1/2', '30°', 'π/6'], ['arcsin', '√2/2', '45°', 'π/4'], ['arcsin', '√3/2', '60°', 'π/3'], ['arcsin', '1', '90°', 'π/2'], ['arcsin', '0', '0°', '0'], ['arcsin', '−1/2', '−30°', '−π/6'],
  ['arccos', '1/2', '60°', 'π/3'], ['arccos', '0', '90°', 'π/2'], ['arccos', '1', '0°', '0'], ['arccos', '√2/2', '45°', 'π/4'], ['arccos', '−1', '180°', 'π'],
  ['arctg', '1', '45°', 'π/4'], ['arctg', '√3', '60°', 'π/3'], ['arctg', '0', '0°', '0'], ['arctg', '−1', '−45°', '−π/4'],
];
function arcQ() {
  const t = rnd(0, 3);
  if (t <= 1) {
    const [f, v, d, r] = pick(ARC);
    const base = { arcsin: 'sin', arccos: 'cos', arctg: 'tg' }[f];
    if (t === 0) return one(big(`${f}(${v}) = ?`), choice('Podaj kąt w stopniach.', d, shuffle(['0°', '30°', '45°', '60°', '90°', '180°', '−30°', '−45°'].filter(x => x !== d)).slice(0, 3),
      `${f} pyta: jaki kąt ma ${base} równy ${v}? ${base} ${d} = ${v}, więc <b>${d}</b>.`));
    return one(big(`${f}(${v}) = ?`), choice('Podaj kąt w radianach.', r, shuffle(['0', 'π/6', 'π/4', 'π/3', 'π/2', 'π', '−π/6', '−π/4'].filter(x => x !== r)).slice(0, 3),
      `${base} ${d} = ${v}, a ${d} = <b>${r}</b>.`));
  }
  if (t === 2) { const f = pick(['arcsin', 'arccos']); const v = pick(['2', '−3', '1,5']); return one(big(`${f}(${v}) = ?`), choice('Uważaj na dziedzinę!', 'nie istnieje', ['90°', '180°', '0°'], `sin i cos przyjmują tylko wartości od −1 do 1. Liczba ${v} jest poza tym zakresem, więc ${f} ${v} <b>nie istnieje</b>.`)); }
  const f = pick(['arcsin', 'arccos', 'arctg']);
  const ans = { arcsin: '[−π/2, π/2]', arccos: '[0, π]', arctg: '(−π/2, π/2)' }[f];
  return one(big(`y = ${f} x`), choice('Jaki jest zbiór wartości (zakres kątów)?', ans, ['[−π/2, π/2]', '[0, π]', '(−π/2, π/2)', '[0, 2π]'].filter(x => x !== ans),
    'Żeby odpowiedź była jedna, każdy arcus zwraca kąt z ustalonego przedziału: arcsin z [−π/2, π/2], arccos z [0, π], arctg z (−π/2, π/2).'));
}

const mix = (...fs) => s => pick(fs)(s);
export const GEN5 = {
  'tryg.troj1': mix(sideNameQ, ratioQ, ratioQ),
  'tryg.troj2': mix(ratioQ, sideCalcQ),
  'tryg.spec1': specialQ,
  'tryg.spec2': mix(specialQ, specialAngleQ),
  'tryg.tozs1': identityQ,
  'tryg.tozs2': mix(identityQ, specialQ),
  'tryg.kolo1': quadrantQ,
  'tryg.kolo2': mix(reduceQ, quadrantQ),
  'tryg.rad1': radQ,
  'tryg.rad2': radQ,
  'tryg.wyk1': sinGraphQ,
  'tryg.wyk2': sinGraphQ,
  'tryg.tg1': tanQ,
  'tryg.tg2': tanQ,
  'tryg.arc1': arcQ,
  'tryg.arc2': arcQ,
  'tryg.boss': mix(ratioQ, specialQ, identityQ, quadrantQ, reduceQ, radQ, sinGraphQ, tanQ, arcQ),
};
