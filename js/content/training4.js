// Treningi: Miasto Funkcji. Zasada: obrazek + 1–2 zdania + przykład krok po kroku.
import { $, $$, bitSay } from '../ui.js';
import { fmt, signed } from '../visuals.js';
import { sfx } from '../sound.js';
import { plot, slider, bindSliders, C, fmtN } from '../plot.js';

const card = html => `<div class="card stack">${html}</div>`;
const bq = (html, size = 26) => `<div class="bigq" style="font-size:${size}px">${fmt(html)}</div>`;
const rule = (k, html) => `<div class="rule"><div class="k">${k}</div><div>${html}</div></div>`;
// Kolorowe przypomnienie pojęć na początku lekcji
const KOL = { 'miejsce zerowe': C.zero, 'wierzchołek': C.vertex, 'przecięcie z osią y': C.yint, 'asymptota': C.asym, 'wykres': C.graph, 'dziedzina': C.zero, 'zbiór wartości': C.zero, 'delta': C.vertex };
const terms = list => `<div class="terms">Pojęcia w tej lekcji: ${list.map(t => `<span style="--c:${KOL[t] || 'var(--cyan)'}">${t}</span>`).join('')}</div>`;
// Kroki do przeklikania
function steps(el, id, list) {
  let k = 0;
  const draw = () => {
    $(`#${id}`, el).innerHTML = list.slice(0, k + 1).map((s, i) => `<div class="fstep2 ${i === k ? 'now' : ''}">${s}</div>`).join('');
    $(`#${id}b`, el).style.display = k < list.length - 1 ? '' : 'none';
  };
  $(`#${id}b`, el).onclick = () => { sfx.tap(); k++; draw(); };
  $(`#${id}r`, el).onclick = () => { sfx.tap(); k = 0; draw(); };
  draw();
}
const stepBox = id => `<div class="card"><div id="${id}"></div><div class="row" style="justify-content:center"><button class="btn cyan" id="${id}b">Następny krok</button><button class="btn alt" id="${id}r">Od nowa</button></div></div>`;
const sq = (a, b, c) => { let s = a === 1 ? 'x^2' : a === -1 ? '−x^2' : `${fmtN(a)}x^2`; if (b) s += ` ${b > 0 ? '+' : '−'} ${Math.abs(b) === 1 ? '' : fmtN(Math.abs(b))}x`; if (c) s += ` ${c > 0 ? '+' : '−'} ${fmtN(Math.abs(c))}`; return s; };

// Karty słownika: [nazwa, definicja, wykres]
const GLOSS = [
  ['Funkcja', 'Przepis, który każdemu x przypisuje <b>dokładnie jedno</b> y.', { fns: [{ f: x => 0.5 * x + 1 }] }],
  ['Argument (x)', 'Liczba, którą wrzucasz do funkcji. Na wykresie: oś pozioma.', { fns: [{ f: x => 0.5 * x + 1 }], pts: [{ x: 2, y: 0, color: C.yint, label: 'x = 2', dy: 18 }] }],
  ['Wartość (y)', 'Liczba, którą funkcja zwraca. f(2) = 2 czytamy: „wartość dla argumentu 2 to 2”.', { fns: [{ f: x => 0.5 * x + 1 }], pts: [{ x: 2, y: 2, color: C.yint, label: 'f(2) = 2' }] }],
  ['Dziedzina', 'Wszystkie x, które wolno wstawić. Na osi x zaznaczona na zielono.', { fns: [{ f: x => Math.sqrt(x + 2), from: -2 }], xbar: { from: -2, to: 5 } }],
  ['Zbiór wartości', 'Wszystkie y, jakie funkcja daje. Na osi y zaznaczony na zielono.', { fns: [{ f: x => x * x - 2 }], ybar: { from: -2, to: 5 } }],
  ['Miejsce zerowe', 'x, dla którego y = 0. Tam wykres przecina oś x.', { fns: [{ f: x => x - 2 }], pts: [{ x: 2, y: 0, color: C.zero, label: 'x = 2', dy: 18 }] }],
  ['Przecięcie z osią y', 'Punkt (0, f(0)). Tam wykres przecina oś y.', { fns: [{ f: x => -0.5 * x + 3 }], pts: [{ x: 0, y: 3, color: C.yint, label: '(0, 3)' }] }],
  ['Rośnie / maleje', 'Rośnie: im dalej w prawo, tym wyżej. Maleje: tym niżej. Stała: poziomo.', { fns: [{ f: x => 0.8 * x }, { f: x => -0.8 * x, color: C.graph2 }] }],
  ['Współczynnik kierunkowy (a)', 'W y = ax + b: o ile rośnie y, gdy x rośnie o 1. Mówi, jak stromo.', { fns: [{ f: x => 2 * x - 1 }], pts: [{ x: 1, y: 1, r: 4, color: C.yint }, { x: 2, y: 3, r: 4, color: C.yint, label: '+2' }] }],
  ['Wyraz wolny (b)', 'W y = ax + b: miejsce przecięcia z osią y.', { fns: [{ f: x => x + 2 }], pts: [{ x: 0, y: 2, color: C.yint, label: 'b = 2' }] }],
  ['Parabola', 'Wykres funkcji kwadratowej. Kształt litery U (lub odwróconej).', { fns: [{ f: x => x * x / 2 - 2 }] }],
  ['Wierzchołek', 'Najniższy (lub najwyższy) punkt paraboli.', { fns: [{ f: x => (x - 1) ** 2 - 2 }], pts: [{ x: 1, y: -2, color: C.vertex, label: 'W' }] }],
  ['Ramiona', 'Dwie „gałęzie” paraboli. W górę, gdy a > 0; w dół, gdy a < 0.', { fns: [{ f: x => x * x / 2 - 2 }, { f: x => -x * x / 2 + 3, color: C.graph2 }] }],
  ['Delta (Δ)', 'Liczba Δ = b² − 4ac. Mówi, ile miejsc zerowych ma parabola.', { fns: [{ f: x => x * x - 1 }], pts: [{ x: -1, y: 0, color: C.zero }, { x: 1, y: 0, color: C.zero }] }],
  ['Asymptota', 'Prosta, do której wykres się zbliża, ale jej nie dotyka. Czerwona, przerywana.', { fns: [{ f: x => 1 / (x - 1) + 1 }], vlines: [{ x: 1 }], hlines: [{ y: 1 }] }],
  ['Okres', 'Co ile wykres się powtarza (np. sinus co 360°).', { x: [-400, 400], y: [-2, 2], step: 90, xticks: [-360, -180, 180, 360].map(v => ({ v, label: `${v}°`.replace('-', '−') })), fns: [{ f: x => Math.sin(x * Math.PI / 180) }] }],
];

export const TRAININGS4 = {
  slownikf: [
    { html: `${bitSay('Zanim naprawimy wykresy, poznajmy ich <b>język</b>. Przeglądaj karty. Każde pojęcie ma swój kolor, który zostaje taki sam w całej krainie.')}
        <div class="card"><div id="gc"></div><div class="row" style="justify-content:center"><button class="btn alt" id="gp" aria-label="Poprzednia karta">←</button><span class="mute" id="gn"></span><button class="btn cyan" id="gx" aria-label="Następna karta">→</button></div></div>`,
      init(el) {
        let k = 0;
        const draw = () => {
          const [n, d, o] = GLOSS[k];
          $('#gc', el).innerHTML = `<h3 style="margin:0 0 4px">${n}</h3><p style="margin:0">${d}</p>${plot({ x: [-5, 5], y: [-4, 5], ...o })}`;
          $('#gn', el).textContent = `${k + 1} / ${GLOSS.length}`;
        };
        $('#gp', el).onclick = () => { sfx.tap(); k = (k + GLOSS.length - 1) % GLOSS.length; draw(); };
        $('#gx', el).onclick = () => { sfx.tap(); k = (k + 1) % GLOSS.length; draw(); };
        draw();
      } },
    { html: `<h2>Mapa kolorów</h2><div class="stack">
        ${rule(`<span style="color:${C.graph}">━</span>`, 'wykres funkcji')}
        ${rule(`<span style="color:${C.zero}">●</span>`, 'miejsca zerowe, dziedzina, zbiór wartości')}
        ${rule(`<span style="color:${C.vertex}">●</span>`, 'wierzchołek paraboli')}
        ${rule(`<span style="color:${C.yint}">●</span>`, 'przecięcie z osią y i wybrane punkty')}
        ${rule(`<span style="color:${C.asym}">┅</span>`, 'asymptoty')}</div>${bitSay('Zapamiętaj kolory: w każdej lekcji znaczą to samo.')}` },
  ],
  funkcja: [
    { html: `${terms(['wykres', 'dziedzina', 'zbiór wartości', 'miejsce zerowe'])}
        ${bitSay('Funkcja to <b>maszyna</b>: wrzucasz x, wypada y. Każdy x daje <b>dokładnie jedno</b> y.')}
        <div class="card">${slider('fx', 'x', -4, 4, 1, 2)}<div id="fm"></div></div>`,
      init(el) { bindSliders(el, ['fx'], v => {
        const x = v.fx, y = 0.5 * x * x - 1;
        $('#fm', el).innerHTML = `<div class="machine"><span class="in">x = ${signed(x)}</span><span class="box">f(x) = ½x² − 1</span><span class="out">y = ${fmtN(y)}</span></div>
          ${plot({ x: [-5, 5], y: [-2, 8], fns: [{ f: z => 0.5 * z * z - 1 }], pts: [{ x, y, color: C.yint, label: `(${signed(x)}, ${fmtN(y)})` }] })}`;
      }); } },
    { html: `<h2>Czy to funkcja? Test pionowej linii</h2><p class="mute">Prowadzisz pionową linię przez cały wykres. Jeśli <b>gdziekolwiek</b> przetnie go 2 razy, to nie jest funkcja (jeden x miałby dwa y).</p>
        <div class="grid2"><div class="card">${plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => x * x / 2 - 2 }], vlines: [{ x: 1.5, color: C.zero }] })}<b style="color:var(--lime)">Funkcja ✓</b></div>
        <div class="card">${plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => Math.sqrt(9 - x * x), from: -3, to: 3 }, { f: x => -Math.sqrt(9 - x * x), from: -3, to: 3 }], vlines: [{ x: 1.5 }] })}<b style="color:var(--red)">Nie funkcja ✗</b></div></div>` },
    { html: `<h2>Odczytywanie z wykresu</h2>${stepBox('rd')}`,
      init(el) { const f = x => -0.5 * x + 2; steps(el, 'rd', [
        `Ile wynosi <b>f(−2)</b>?${plot({ x: [-5, 5], y: [-4, 5], fns: [{ f }] })}`,
        `Znajdź −2 na osi <b>x</b> i idź pionowo do wykresu.${plot({ x: [-5, 5], y: [-4, 5], fns: [{ f }], vlines: [{ x: -2, color: C.yint }] })}`,
        `Odczytaj wysokość: <b>f(−2) = 3</b>.${plot({ x: [-5, 5], y: [-4, 5], fns: [{ f }], pts: [{ x: -2, y: 3, color: C.yint, label: '(−2, 3)' }] })}`,
        `A miejsce zerowe? Wykres przecina oś x w <b>4</b>, więc f(4) = 0.${plot({ x: [-5, 5], y: [-4, 5], fns: [{ f }], pts: [{ x: 4, y: 0, color: C.zero, label: 'x = 4', dy: 18 }] })}`,
      ]); } },
    { html: `<h2>Dziedzina ze wzoru</h2><div class="stack">
        ${rule('÷0', `Nie wolno dzielić przez zero: ${fmt('f(x) = 1 / (x − 3)')} → x ≠ 3`)}
        ${rule('√', 'Pod pierwiastkiem nie może być liczba ujemna: f(x) = √(x + 2) → x ≥ −2')}
        ${rule('log', 'Logarytm tylko z liczb dodatnich: log(x − 1) → x > 1')}</div>
        ${bitSay('To właśnie dzielenie przez zero zepsuło Wielki Algorytm. Dziedzina chroni przed takimi błędami!')}` },
  ],
  liniowa: [
    { html: `${terms(['wykres', 'przecięcie z osią y', 'miejsce zerowe'])}
        ${bitSay('Funkcja liniowa y = ax + b to <b>prosta</b>. Przesuwaj suwaki i patrz, co robią a i b.')}
        <div class="card">${slider('la', 'a', -3, 3, 0.5, 1)}${slider('lb', 'b', -4, 4, 1, 2)}<div id="lp"></div></div>`,
      init(el) { bindSliders(el, ['la', 'lb'], v => {
        const { la: a, lb: b } = v;
        const pts = [{ x: 0, y: b, color: C.yint, label: `b = ${fmtN(b)}` }];
        if (a) pts.push({ x: -b / a, y: 0, color: C.zero, label: `x₀ = ${fmtN(-b / a)}`, dy: 18 });
        $('#lp', el).innerHTML = `<div class="bigq" style="font-size:24px">y = ${a === 0 ? '' : a === 1 ? 'x' : a === -1 ? '−x' : `${fmtN(a)}x`}${a === 0 ? fmtN(b) : b ? ` ${b > 0 ? '+' : '−'} ${Math.abs(b)}` : ''}</div>${plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => a * x + b }], pts })}
          <p class="mute" style="text-align:center;margin:0">${a > 0 ? 'a > 0: funkcja <b>rośnie</b>' : a < 0 ? 'a < 0: funkcja <b>maleje</b>' : 'a = 0: funkcja <b>stała</b>'}</p>`;
      }); } },
    { html: `<h2>Miejsce zerowe krok po kroku</h2>${stepBox('lz')}`,
      init(el) { steps(el, 'lz', [bq('f(x) = 2x − 6'), 'Miejsce zerowe to x, dla którego f(x) = 0. Piszemy równanie:' + bq('2x − 6 = 0'), bq('2x = 6'), bq('x = 3') + plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => 2 * x - 6 }], pts: [{ x: 3, y: 0, color: C.zero, label: 'x = 3', dy: 18 }] })]); } },
    { html: `<h2>Wzór z wykresu</h2><div class="stack">
        ${rule('1', 'Odczytaj <b>b</b>: gdzie prosta przecina oś y.')}
        ${rule('2', 'Odczytaj <b>a</b>: zrób krok o 1 w prawo i policz, o ile prosta poszła w górę (+) lub w dół (−).')}</div>
        ${card(plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => 2 * x - 1 }], pts: [{ x: 0, y: -1, color: C.yint, label: 'b = −1' }, { x: 1, y: 1, color: C.yint, label: '+2 → a = 2' }] }) + bq('y = 2x − 1'))}` },
  ],
  kwadratowa: [
    { html: `${terms(['wierzchołek', 'miejsce zerowe', 'przecięcie z osią y'])}
        ${bitSay('Postać kanoniczna f(x) = a(x − p)² + q od razu zdradza <b>wierzchołek</b> (p, q). Przesuwaj suwaki!')}
        <div class="card">${slider('qa', 'a', -2, 2, 0.5, 1)}${slider('qp', 'p', -3, 3, 1, 1)}${slider('qq', 'q', -3, 3, 1, -2)}<div id="qp2"></div></div>`,
      init(el) { bindSliders(el, ['qa', 'qp', 'qq'], v => {
        const { qa: a, qp: p, qq: q } = v;
        $('#qp2', el).innerHTML = `<div class="bigq" style="font-size:22px">${fmt(`f(x) = ${fmtN(a)}(x ${p >= 0 ? '−' : '+'} ${Math.abs(p)})^2 ${q >= 0 ? '+' : '−'} ${Math.abs(q)}`)}</div>
          ${plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => a * (x - p) ** 2 + q }], pts: [{ x: p, y: q, color: C.vertex, label: `W(${signed(p)}, ${signed(q)})` }] })}
          <p class="mute" style="text-align:center;margin:0">${a > 0 ? 'a > 0: ramiona <b>w górę</b>' : a < 0 ? 'a < 0: ramiona <b>w dół</b>' : 'a = 0: to już nie parabola, tylko prosta!'}</p>`;
      }); } },
    { html: `<h2>Wierzchołek z postaci ogólnej</h2><p class="mute">Gdy masz f(x) = ax² + bx + c:</p>${stepBox('vw')}`,
      init(el) { steps(el, 'vw', [bq('f(x) = x^2 − 4x + 1'), `a = 1, b = −4, c = 1`, bq('p = −b / 2a = 4 / 2 = 2'), bq('q = f(2) = 4 − 8 + 1 = −3') + plot({ x: [-2, 6], y: [-4, 5], fns: [{ f: x => x * x - 4 * x + 1 }], pts: [{ x: 2, y: -3, color: C.vertex, label: 'W(2, −3)' }] })]); } },
    { html: `<h2>Ściąga paraboli</h2><div class="stack">
        ${rule('a', 'a > 0: ramiona w górę (uśmiech), a < 0: w dół. Im większe |a|, tym węższa parabola.')}
        ${rule('W', 'Wierzchołek: p = −b / 2a, q = f(p). W postaci kanonicznej widać go od razu.')}
        ${rule('c', 'c to przecięcie z osią y: f(0) = c.')}</div>` },
  ],
  delta: [
    { html: `${terms(['delta', 'miejsce zerowe', 'wierzchołek'])}
        ${bitSay('Delta mówi, <b>ile razy parabola przetnie oś x</b>. Przesuwaj c (parabolę w górę i w dół) i patrz na deltę.')}
        <div class="card">${slider('dc', 'c', -4, 4, 0.5, -2)}<div id="dp"></div></div>`,
      init(el) { bindSliders(el, ['dc'], v => {
        const c = v.dc, b = -1, D = b * b - 4 * c;
        const pts = D >= 0 ? (D === 0 ? [{ x: 0.5, y: 0, color: C.zero }] : [{ x: (1 - Math.sqrt(D)) / 2, y: 0, color: C.zero }, { x: (1 + Math.sqrt(D)) / 2, y: 0, color: C.zero }]) : [];
        $('#dp', el).innerHTML = `<div class="bigq" style="font-size:22px">${fmt(`f(x) = x^2 − x ${c >= 0 ? '+' : '−'} ${fmtN(Math.abs(c))}`)}</div>
          <div class="dstat">Δ = (−1)² − 4 · 1 · (${fmtN(c)}) = <b style="color:${D > 0 ? 'var(--lime)' : D === 0 ? 'var(--amber)' : 'var(--red)'}">${fmtN(D)}</b></div>
          ${plot({ x: [-4, 5], y: [-5, 5], fns: [{ f: x => x * x - x + c }], pts })}
          <p style="text-align:center;margin:0">${D > 0 ? '<b style="color:var(--lime)">Δ > 0 → 2 miejsca zerowe</b>' : D === 0 ? '<b style="color:var(--amber)">Δ = 0 → 1 miejsce zerowe (parabola dotyka osi)</b>' : '<b style="color:var(--red)">Δ < 0 → brak miejsc zerowych</b>'}</p>`;
      }); } },
    { html: `<h2>Wzory</h2><div class="card stack">${bq('Δ = b^2 − 4ac', 28)}${bq('x₁ = (−b − √Δ) / 2a', 24)}${bq('x₂ = (−b + √Δ) / 2a', 24)}${bq('Δ = 0: x₀ = −b / 2a', 22)}</div>
        ${bitSay('Najpierw zawsze wypisz a, b, c razem ze znakami. Większość błędów to zgubiony minus!', 'warn')}` },
    { html: `<h2>Przykład krok po kroku</h2>${stepBox('dx')}`,
      init(el) { steps(el, 'dx', [bq('x^2 − 2x − 8 = 0'), '<b>1.</b> Wypisz współczynniki: a = 1, b = −2, c = −8',
        '<b>2.</b> Delta:' + bq('Δ = (−2)^2 − 4 · 1 · (−8) = 4 + 32 = 36'), '<b>3.</b> Δ > 0, więc są dwa rozwiązania. √Δ = 6',
        '<b>4.</b> Rozwiązania:' + bq('x₁ = (2 − 6) / 2 = −2') + bq('x₂ = (2 + 6) / 2 = 4'),
        '<b>5.</b> Sprawdzenie na wykresie:' + plot({ x: [-4, 6], y: [-10, 6], step: 1, fns: [{ f: x => x * x - 2 * x - 8 }], pts: [{ x: -2, y: 0, color: C.zero, label: 'x₁', dy: 18 }, { x: 4, y: 0, color: C.zero, label: 'x₂', dy: 18 }] })]); } },
  ],
  nierkw: [
    { html: `${terms(['miejsce zerowe', 'wykres'])}${bitSay('Nierówność kwadratową rozwiązujesz <b>rysunkiem</b>: znajdź miejsca zerowe, naszkicuj parabolę i patrz, gdzie jest nad osią, a gdzie pod.')}${stepBox('nq')}`,
      init(el) { const f = x => x * x - 2 * x - 3; steps(el, 'nq', [bq('x^2 − 2x − 3 < 0'),
        '<b>1.</b> Miejsca zerowe (delta): x₁ = −1, x₂ = 3' + plot({ x: [-4, 6], y: [-5, 6], fns: [], pts: [{ x: -1, y: 0, color: C.zero, label: '−1', dy: 18 }, { x: 3, y: 0, color: C.zero, label: '3', dy: 18 }] }),
        '<b>2.</b> a = 1 > 0, więc ramiona w górę:' + plot({ x: [-4, 6], y: [-5, 6], fns: [{ f }], pts: [{ x: -1, y: 0, color: C.zero }, { x: 3, y: 0, color: C.zero }] }),
        '<b>3.</b> Znak „< 0” = szukamy, gdzie parabola jest <b>pod</b> osią x:' + plot({ x: [-4, 6], y: [-5, 6], fns: [{ f }], shade: { f, from: -1, to: 3 }, xbar: { from: -1, to: 3, openL: true, openR: true } }) + bq('x ∈ (−1, 3)'),
      ]); } },
    { html: `<h2>Ściąga</h2><div class="stack">
        ${rule('> 0', 'nad osią x')}${rule('< 0', 'pod osią x')}${rule('≥ ≤', 'razem z miejscami zerowymi: nawiasy kwadratowe')}</div>
        <div class="grid2"><div class="card">${plot({ x: [-4, 6], y: [-5, 6], fns: [{ f: x => x * x - 2 * x - 3 }], shade: { f: x => x * x - 2 * x - 3, from: -4, to: -1 } })}<b>a > 0, „> 0”: na zewnątrz</b></div>
        <div class="card">${plot({ x: [-4, 6], y: [-5, 6], fns: [{ f: x => -(x * x) + 2 * x + 3 }], shade: { f: x => -(x * x) + 2 * x + 3, from: -1, to: 3 } })}<b>a < 0, „> 0”: w środku</b></div></div>` },
  ],
  wymierna: [
    { html: `${terms(['asymptota', 'dziedzina', 'wykres'])}${bitSay('Hiperbola f(x) = a / x ma dwie gałęzie i dwie <b>asymptoty</b>. Przesuwaj p i q: przesuwają się razem z asymptotami.')}
        <div class="card">${slider('wa', 'a', -3, 3, 1, 1)}${slider('wp', 'p', -3, 3, 1, 1)}${slider('wq', 'q', -3, 3, 1, 1)}<div id="wp2"></div></div>`,
      init(el) { bindSliders(el, ['wa', 'wp', 'wq'], v => {
        const { wa: a, wp: p, wq: q } = v;
        $('#wp2', el).innerHTML = `<div class="bigq" style="font-size:22px">f(x) = ${a} / (x ${p >= 0 ? '−' : '+'} ${Math.abs(p)}) ${q >= 0 ? '+' : '−'} ${Math.abs(q)}</div>
          ${a ? plot({ x: [-6, 6], y: [-5, 5], fns: [{ f: x => a / (x - p) + q }], vlines: [{ x: p }], hlines: [{ y: q }] }) : '<p class="mute">a = 0: to już nie hiperbola.</p>'}
          <p class="mute" style="text-align:center;margin:0">Asymptoty: <b style="color:var(--red)">x = ${signed(p)}</b> i <b style="color:var(--red)">y = ${signed(q)}</b>. Dziedzina: x ≠ ${signed(p)}.</p>`;
      }); } },
    { html: `<h2>Dziedzina funkcji wymiernej</h2>${stepBox('wd')}`,
      init(el) { steps(el, 'wd', [bq('f(x) = (x + 1) / (x − 4)'), '<b>1.</b> Mianownik nie może być zerem:' + bq('x − 4 ≠ 0'), bq('x ≠ 4'), '<b>Dziedzina:</b> wszystkie liczby rzeczywiste oprócz 4, czyli ℝ ∖ {4}.']); } },
  ],
  wykladnicza: [
    { html: `${terms(['wykres', 'przecięcie z osią y', 'asymptota'])}${bitSay('f(x) = aˣ rośnie lawinowo, gdy a > 1, a maleje, gdy 0 < a < 1. Zawsze przechodzi przez (0, 1).')}
        <div class="card">${slider('ea', 'a', 0.25, 3, 0.25, 2)}<div id="ep"></div></div>`,
      init(el) { bindSliders(el, ['ea'], v => {
        const a = v.ea;
        $('#ep', el).innerHTML = `${plot({ x: [-4, 4], y: [-1, 8], fns: [{ f: x => a ** x }], hlines: [{ y: 0 }], pts: [{ x: 0, y: 1, color: C.yint, label: '(0, 1)' }] })}
          <p class="mute" style="text-align:center;margin:0">${a > 1 ? 'a > 1: <b>rośnie</b> (odsetki, wirusy, obserwujący)' : a < 1 ? '0 < a < 1: <b>maleje</b> (rozpad, stygnięcie herbaty)' : 'a = 1: funkcja stała'}</p>`;
      }); } },
    { html: `<h2>Logarytm: odwrotność potęgi</h2><p class="mute">Wykres log₂ x to wykres 2ˣ odbity względem prostej y = x. Rośnie coraz wolniej, a dziedzina to x > 0.</p>
        ${card(plot({ x: [-3, 6], y: [-3, 6], fns: [{ f: x => 2 ** x }, { f: x => Math.log2(x), from: 0.05, color: C.graph2 }, { f: x => x, color: '#ffffff44', dash: true }], pts: [{ x: 0, y: 1, color: C.yint, label: '(0, 1)', dx: -50 }, { x: 1, y: 0, color: C.zero, label: '(1, 0)', dy: 18 }] }) + '<p style="margin:0;text-align:center"><span style="color:var(--cyan)">━ 2ˣ</span> &nbsp; <span style="color:var(--pink)">━ log₂ x</span></p>')}` },
  ],
};
