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
    { html: `<h2>Czym dokładnie jest dziedzina?</h2>
        <div class="card defcard"><b>Dziedzina funkcji (D)</b> to zbiór <b>wszystkich argumentów x</b>, dla których wzór funkcji ma sens, czyli da się policzyć f(x).
        <p class="mute" style="margin:6px 0 0">Krótko: wszystkie iksy, które wolno wstawić do wzoru. Uwaga: dziedzina dotyczy <b>x</b> (oś pozioma). Igreki to zbiór wartości, czyli inne pojęcie.</p></div>
        ${stepBox('dd')}`,
      init(el) {
        const f = x => Math.sqrt(x + 3), drops = [-3, -2, -1, 0, 1, 2, 3, 4, 5].map(x => ({ x, color: '#b6ff3b66' }));
        const P = o => plot({ x: [-6, 6], y: [-2, 4], fns: [{ f, from: -3 }], ...o });
        steps(el, 'dd', [
          `Wykres funkcji ${fmt('f(x) = √(x + 3)')}:` + P({}),
          'Z każdego punktu wykresu prowadzimy pionową kreskę w dół, do osi x:' + P({ vlines: drops.map(d => ({ x: d.x, color: d.color })) }),
          'Wszystkie te kreski trafiają w osi x w jeden zielony pas. <b>Ten pas to dziedzina:</b>' + P({ xbar: { from: -3, to: 6 } }) + bq('D = [−3, +∞)', 22),
          'Na lewo od −3 na osi nie ma cienia, bo tam <b>nie ma wykresu</b>. Dla x &lt; −3 pod pierwiastkiem byłaby liczba ujemna, np. f(−4) = √(−1), a tego nie da się policzyć.',
        ]);
      } },
    { html: `<h2>Trzy funkcje, trzy dziedziny</h2><p class="mute">Zielony pas na osi x to zawsze dziedzina.</p>
        <div class="stack">
          <div class="card">${plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => 0.5 * x + 1 }], xbar: { from: -10, to: 10 } })}${bq('f(x) = ½x + 1 → D = ℝ', 18)}<p class="mute" style="margin:0;text-align:center">Prosta: każdy x jest dozwolony, cała oś.</p></div>
          <div class="card">${plot({ x: [-5, 5], y: [-4, 5], fns: [{ f: x => 1 / (x - 1) + 1 }], vlines: [{ x: 1 }], xbars: [{ from: -10, to: 1, openR: true }, { from: 1, to: 10, openL: true }] })}${bq('f(x) = 1/(x − 1) + 1 → D = ℝ ∖ {1}', 18)}<p class="mute" style="margin:0;text-align:center">Hiperbola: cała oś oprócz jednej „dziury” w x = 1.</p></div>
          <div class="card">${plot({ x: [-5, 5], y: [-2, 4], fns: [{ f: x => Math.sqrt(x + 3), from: -3 }], xbar: { from: -3, to: 10 } })}${bq('f(x) = √(x + 3) → D = [−3, +∞)', 18)}<p class="mute" style="margin:0;text-align:center">Pierwiastek: dziedzina zaczyna się w punkcie −3.</p></div>
        </div>` },
    { html: `<h2>Dziedzina: dozwolone wejścia</h2>
        ${bitSay('Dziedzina to <b>lista liczb, które wolno wrzucić</b> do funkcji. Jak automat, który przyjmuje tylko monety: wrzucisz guzik, to się zatnie. Wybierz x i sprawdź maszynę f(x) = 6 / (x − 2).')}
        <div class="card">${slider('dx', 'x', -4, 6, 1, 0)}<div id="dm"></div></div>`,
      init(el) { bindSliders(el, ['dx'], v => {
        const x = v.dx, bad = x === 2;
        let line = '';
        for (let t = -4; t <= 6; t++) line += `<span class="nl ${t === 2 ? 'no' : 'ok'} ${t === x ? 'cur' : ''}">${signed(t)}</span>`;
        $('#dm', el).innerHTML = `<div class="machine"><span class="in">x = ${signed(x)}</span><span class="box">6 / (x − 2)</span>${bad ? '<span class="err">BŁĄD: dzielenie przez zero!</span>' : `<span class="out">y = ${fmtN(6 / (x - 2))}</span>`}</div>
          <div class="nlrow">${line}</div><p class="mute" style="text-align:center;margin:4px 0 0">Zielone: wolno wstawić. <b style="color:var(--red)">Czerwone: zakazane</b>. Dziedzina: wszystkie liczby oprócz 2, czyli ℝ ∖ {2}.</p>`;
      }); } },
    { html: `<h2>Zakaz 1: nie dziel przez zero</h2><p class="mute">Gdy x jest w <b>mianowniku</b>, wyrzucasz liczby, dla których mianownik = 0.</p>${stepBox('dz1')}`,
      init(el) { steps(el, 'dz1', [bq('f(x) = 3 / (x + 1)'), 'Mianownik nie może być zerem:' + bq('x + 1 ≠ 0'), bq('x ≠ −1'),
        '<b>Dziedzina: ℝ ∖ {−1}</b> (wszystko oprócz −1). Na wykresie w tym miejscu jest przerwa i asymptota:' + plot({ x: [-6, 5], y: [-5, 5], fns: [{ f: x => 3 / (x + 1) }], vlines: [{ x: -1 }] })]); } },
    { html: `<h2>Zakaz 2: pod pierwiastkiem nie może być minus</h2><p class="mute">Pierwiastek z liczby ujemnej nie istnieje (w liczbach rzeczywistych). Wyrażenie pod √ musi być ≥ 0.</p>${stepBox('dz2')}`,
      init(el) { steps(el, 'dz2', [bq('f(x) = √(x − 2)'), 'Pod pierwiastkiem ≥ 0:' + bq('x − 2 ≥ 0'), bq('x ≥ 2'),
        '<b>Dziedzina: [2, +∞)</b>. Wykres zaczyna się dokładnie w x = 2:' + plot({ x: [-2, 8], y: [-2, 4], fns: [{ f: x => Math.sqrt(x - 2), from: 2 }], xbar: { from: 2, to: 8 } })]); } },
    { html: `<h2>Zakaz 3: logarytm tylko z liczb dodatnich</h2><p class="mute">To, co logarytmujesz, musi być <b>&gt; 0</b> (zero też odpada).</p>${stepBox('dz3')}`,
      init(el) { steps(el, 'dz3', [bq('f(x) = log₂(x + 1)'), 'Liczba logarytmowana > 0:' + bq('x + 1 > 0'), bq('x > −1'),
        '<b>Dziedzina: (−1, +∞)</b>. Nawias okrągły, bo −1 nie należy:' + plot({ x: [-3, 7], y: [-3, 4], fns: [{ f: x => Math.log2(x + 1), from: -0.97 }], vlines: [{ x: -1 }], xbar: { from: -1, to: 7, openL: true } })]); } },
    { html: `<h2>Dziedzina z wykresu: cień na oś x</h2><p class="mute">Wyobraź sobie, że świecisz latarką z góry. <b>Cień wykresu</b> na osi x to dziedzina.</p>
        <div class="card"><div id="sh"></div><div class="row" style="justify-content:center"><button class="btn cyan" id="shb">Zaświeć latarkę</button></div></div>
        ${bitSay('Pełna kropka na końcu: koniec należy (nawias kwadratowy). Pusta kropka: nie należy (nawias okrągły).')}`,
      init(el) {
        let on = false;
        const f = x => (x < 1 ? 0.8 * x + 2 : -x + 3.8);
        const draw = () => { $('#sh', el).innerHTML = plot({ x: [-5, 6], y: [-3, 5], fns: [{ f, from: -3, to: 4 }], pts: [{ x: -3, y: f(-3), color: C.graph, r: 5 }, { x: 4, y: f(4), color: C.graph, r: 5 }], ...(on ? { xbar: { from: -3, to: 4 } } : {}) }) + (on ? bq('D = [−3, 4]', 22) : ''); $('#shb', el).textContent = on ? 'Zgaś' : 'Zaświeć latarkę'; };
        $('#shb', el).onclick = () => { sfx.tap(); on = !on; draw(); };
        draw();
      } },
    { html: `<h2>Jak wyznaczyć dziedzinę: 4 kroki</h2><div class="stack">
        ${rule('1', '<b>Skanuj wzór</b> i szukaj niebezpiecznych miejsc: ułamek z x w mianowniku, pierwiastek, logarytm.')}
        ${rule('2', '<b>Zapisz warunek</b> dla każdego: mianownik ≠ 0, pod pierwiastkiem ≥ 0, pod logarytmem &gt; 0.')}
        ${rule('3', '<b>Rozwiąż</b> każdy warunek jak równanie lub nierówność.')}
        ${rule('4', '<b>Połącz</b> warunki (muszą być spełnione wszystkie naraz) i zapisz D.')}</div>
        ${bitSay('Brak niebezpiecznych miejsc? Wtedy D = ℝ, czyli wszystkie liczby rzeczywiste.')}` },
    { html: `<h2>Skaner wzoru</h2><p class="mute">Wybierz wzór i klikaj kroki. Niebezpieczne miejsca podświetlą się na czerwono.</p>
        <div class="row" style="justify-content:center" id="scs"><button class="btn alt" data-i="0">${fmt('√(x + 3) / (x − 1)')}</button><button class="btn alt" data-i="1">${fmt('5 / (x + 2)')}</button><button class="btn alt" data-i="2">log₂(x − 4)</button><button class="btn alt" data-i="3">${fmt('2x^2 − 5')}</button></div>
        <div class="card"><div id="sc"></div><div class="row" style="justify-content:center"><button class="btn cyan" id="scb">Następny krok</button><button class="btn alt" id="scr">Od nowa</button></div></div>`,
      init(el) {
        const D = (t, c = '') => `<span class="dang ${c}">${t}</span>`;
        const EX = [
          { f: `f(x) = ${D('√(x + 3)')} / ${D('(x − 1)')}`, warn: 'Dwa niebezpieczne miejsca: <b>pierwiastek</b> i <b>mianownik</b>.',
            cond: ['x + 3 ≥ 0 (pod pierwiastkiem)', 'x − 1 ≠ 0 (mianownik)'], sol: ['x ≥ −3', 'x ≠ 1'], D: 'D = [−3, 1) ∪ (1, +∞)',
            plotO: { x: [-5, 5], y: [-4, 5], fns: [{ f: x => Math.sqrt(x + 3) / (x - 1), from: -3 }], vlines: [{ x: 1 }], xbars: [{ from: -3, to: 1, openR: true }, { from: 1, to: 10, openL: true }] },
            join: 'Oba warunki naraz: od −3 w prawo, ale z „dziurą” w 1.' },
          { f: `f(x) = 5 / ${D('(x + 2)')}`, warn: 'Jedno niebezpieczne miejsce: <b>mianownik</b>.', cond: ['x + 2 ≠ 0'], sol: ['x ≠ −2'], D: 'D = ℝ ∖ {−2}',
            plotO: { x: [-6, 4], y: [-5, 5], fns: [{ f: x => 5 / (x + 2) }], vlines: [{ x: -2 }], xbars: [{ from: -10, to: -2, openR: true }, { from: -2, to: 10, openL: true }] }, join: 'Cała oś oprócz −2.' },
          { f: `f(x) = log₂${D('(x − 4)')}`, warn: 'Jedno niebezpieczne miejsce: <b>logarytm</b>.', cond: ['x − 4 &gt; 0'], sol: ['x &gt; 4'], D: 'D = (4, +∞)',
            plotO: { x: [-2, 10], y: [-3, 4], fns: [{ f: x => Math.log2(x - 4), from: 4.02 }], vlines: [{ x: 4 }], xbar: { from: 4, to: 12, openL: true } }, join: 'Od 4 w prawo, bez czwórki (bo &gt;, a nie ≥).' },
          { f: 'f(x) = 2x² − 5', warn: 'Brak ułamka z x w mianowniku, pierwiastka i logarytmu. <b>Nic nie jest niebezpieczne!</b>', cond: [], sol: [], D: 'D = ℝ',
            plotO: { x: [-4, 4], y: [-6, 6], fns: [{ f: x => 2 * x * x - 5 }], xbar: { from: -10, to: 10 } }, join: 'Każdą liczbę wolno wstawić.' },
        ];
        const run = i => {
          const e = EX[i];
          steps(el, 'sc', [
            `<div class="bigq" style="font-size:24px">${e.f.replace(/<span class="dang ">/g, '<span class="dang off">')}</div>`,
            `<b>1. Skanuj:</b> <div class="bigq" style="font-size:24px">${e.f}</div>${e.warn}`,
            `<b>2. Warunki:</b> ${e.cond.length ? e.cond.map(c => `<div class="eqline" style="font-size:20px">${c}</div>`).join('') : 'brak warunków'}`,
            `<b>3. Rozwiązania:</b> ${e.sol.length ? e.sol.map(c => `<div class="eqline" style="font-size:20px;color:var(--ink)">${c}</div>`).join('') : '—'}`,
            `<b>4. Łączę:</b> ${e.join}${plot(e.plotO)}${bq(e.D, 22)}`,
          ]);
        };
        $$('#scs button', el).forEach(b => b.onclick = () => { sfx.tap(); run(+b.dataset.i); });
        run(0);
      } },
    { html: `<h2>Ściąga: dziedzina</h2><div class="stack">
        ${rule('÷', 'Mianownik ≠ 0 → wyrzuć liczby zerujące mianownik.')}${rule('√', 'Pod pierwiastkiem ≥ 0.')}${rule('log', 'Pod logarytmem > 0.')}
        ${rule('ℝ', 'Brak ułamków z x w mianowniku, pierwiastków i logarytmów? Dziedzina to <b>wszystkie liczby rzeczywiste</b>.')}
        ${rule('◐', 'Z wykresu: cień wykresu na oś x.')}</div>` },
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
    { html: `<h2>Wierzchołek leży pośrodku</h2><p class="mute">Parabola jest <b>symetryczna</b>, jak odbicie w lustrze. Wierzchołek stoi na osi symetrii, dokładnie w połowie między miejscami zerowymi.</p>${stepBox('sy')}`,
      init(el) { const f = x => x * x - 2 * x - 3; steps(el, 'sy', [
        bq('f(x) = x^2 − 2x − 3') + plot({ x: [-3, 5], y: [-5, 6], fns: [{ f }] }),
        'Miejsca zerowe: −1 i 3.' + plot({ x: [-3, 5], y: [-5, 6], fns: [{ f }], pts: [{ x: -1, y: 0, color: C.zero, label: '−1', dy: 18 }, { x: 3, y: 0, color: C.zero, label: '3', dy: 18 }] }),
        'Punkty na tej samej wysokości leżą w lustrzanym odbiciu. Oś symetrii (przerywana) przechodzi przez środek:' + plot({ x: [-3, 5], y: [-5, 6], fns: [{ f }], vlines: [{ x: 1, color: C.vertex }], pts: [{ x: -1, y: 0, color: C.zero }, { x: 3, y: 0, color: C.zero }, { x: 0, y: -3, color: C.yint, r: 5 }, { x: 2, y: -3, color: C.yint, r: 5 }] }),
        'Środek między −1 i 3:' + bq('p = (−1 + 3) / 2 = 1') + 'To pierwsza współrzędna wierzchołka.',
        'Druga współrzędna to wysokość w tym miejscu:' + bq('q = f(1) = 1 − 2 − 3 = −4') + plot({ x: [-3, 5], y: [-5, 6], fns: [{ f }], vlines: [{ x: 1, color: C.vertex }], pts: [{ x: 1, y: -4, color: C.vertex, label: 'W(1, −4)', glow: true }] }),
      ]); } },
    { html: `<h2>Wzór na p (działa zawsze)</h2><div class="card stack">${bq('p = −b / 2a', 32)}<p class="mute" style="margin:0;text-align:center">To ten sam środek między miejscami zerowymi, zapisany samymi współczynnikami. Działa nawet wtedy, gdy parabola nie ma miejsc zerowych.</p></div>
        <div class="stack">${rule('1', 'Wypisz a i b <b>ze znakami</b>.')}${rule('2', 'Zmień znak b i podziel przez 2a.')}</div>
        ${bitSay('Pułapka: przy b = −6 liczysz −b = −(−6) = 6. Minus przed b zmienia jego znak!', 'warn')}` },
    { html: `<h2>q: dwa sposoby</h2><div class="stack">
        ${rule('1', '<b>Wstaw p do wzoru funkcji:</b> q = f(p). Najprostszy i najczęściej używany.')}
        ${rule('2', `<b>Wzór z deltą:</b> ${fmt('q = −Δ / 4a')}, gdzie Δ = b² − 4ac.`)}</div>
        <p class="mute">Wybierz przykład i klikaj kroki:</p>
        <div class="row" style="justify-content:center" id="vxs"><button class="btn alt" data-i="0">x² − 4x + 1</button><button class="btn alt" data-i="1">−x² + 6x − 5</button><button class="btn alt" data-i="2">2x² − 8</button></div>
        <div class="card"><div id="vx"></div><div class="row" style="justify-content:center"><button class="btn cyan" id="vxb">Następny krok</button><button class="btn alt" id="vxr">Od nowa</button></div></div>`,
      init(el) {
        const EX = [[1, -4, 1], [-1, 6, -5], [2, 0, -8]];
        const run = i => {
          const [a, b, c] = EX[i], p = -b / (2 * a), q = a * p * p + b * p + c, D = b * b - 4 * a * c;
          const pp = `<span style="color:var(--pink)">${signed(p)}</span>`, par = v => (v < 0 ? `(${signed(v)})` : String(v));
          steps(el, 'vx', [
            bq(`f(x) = ${sq(a, b, c)}`),
            `<b>1.</b> Współczynniki: <b>a = ${signed(a)}</b>, <b>b = ${signed(b)}</b>, c = ${signed(c)}${b === 0 ? ' (brak x, więc b = 0)' : ''}`,
            `<b>2.</b> ${fmt(`p = −b / 2a = ${b === 0 ? '0' : `−(${signed(b)})`} / (2 · ${par(a)}) = ${signed(-b)} / ${signed(2 * a)} = `)}${pp}`,
            `<b>3a.</b> Wstawiam ${pp} w miejsce <b>każdego</b> x: q = ${a === 1 ? '' : a === -1 ? '−' : a}${'<span style="color:var(--pink)">(' + signed(p) + ')</span>'}² ${b ? `${b > 0 ? '+' : '−'} ${Math.abs(b)} · <span style="color:var(--pink)">(${signed(p)})</span>` : ''} ${c >= 0 ? '+' : '−'} ${Math.abs(c)} = <b style="color:var(--pink)">${signed(q)}</b>`,
            `<b>3b.</b> Sprawdzenie deltą: Δ = ${par(b)}² − 4 · ${par(a)} · ${par(c)} = ${signed(D)}, ${fmt(`q = −Δ / 4a = ${signed(-D)} / ${signed(4 * a)} = `)}<b style="color:var(--pink)">${signed(q)}</b> ✓`,
            `<b>Wierzchołek W(${signed(p)}, ${signed(q)})</b>` + plot({ x: [p - 5, p + 5], y: [Math.min(-5, q - 2), Math.max(5, q + 2)], step: 1, fns: [{ f: x => a * x * x + b * x + c }], pts: [{ x: p, y: q, color: C.vertex, label: `W(${signed(p)}, ${signed(q)})`, glow: true }] }),
          ]);
        };
        $$('#vxs button', el).forEach(bt => bt.onclick = () => { sfx.tap(); run(+bt.dataset.i); });
        run(0);
      } },
    { html: `<h2>Sprawdź sam: suwaki a, b, c</h2><div class="card">${slider('ga', 'a', -2, 2, 0.5, 1)}${slider('gb', 'b', -6, 6, 1, -2)}${slider('gc', 'c', -4, 4, 1, -3)}<div id="gv"></div></div>`,
      init(el) { bindSliders(el, ['ga', 'gb', 'gc'], v => {
        const { ga: a, gb: b, gc: c } = v;
        if (!a) { $('#gv', el).innerHTML = '<p class="mute">a = 0: to nie jest parabola, tylko prosta.</p>'; return; }
        const p = -b / (2 * a), q = a * p * p + b * p + c;
        $('#gv', el).innerHTML = `<div class="bigq" style="font-size:22px">${fmt(`f(x) = ${sq(a, b, c)}`)}</div>
          <div class="dstat">p = −(${fmtN(b)}) / (2 · ${fmtN(a)}) = <b style="color:var(--pink)">${fmtN(p)}</b> · q = f(${fmtN(p)}) = <b style="color:var(--pink)">${fmtN(q)}</b></div>
          ${plot({ x: [-6, 6], y: [-6, 6], fns: [{ f: x => a * x * x + b * x + c }], pts: Math.abs(p) <= 6 && Math.abs(q) <= 6 ? [{ x: p, y: q, color: C.vertex, label: 'W' }] : [] })}`;
      }); } },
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
    { html: `${terms(['miejsce zerowe', 'wykres'])}
        ${bitSay('Najpierw sedno: co znaczy „parabola jest <b>nad osią</b>”? To znaczy, że jej <b>wartości są dodatnie</b>: y > 0. Przesuwaj x i obserwuj kolor punktu.')}
        <div class="card">${slider('nx', 'x', -3, 5, 0.5, 4)}<div id="nv"></div></div>`,
      init(el) { bindSliders(el, ['nx'], v => {
        const f = z => z * z - 2 * z - 3, x = v.nx, y = f(x);
        const where = y > 0 ? ['nad osią', 'var(--lime)', 'f(x) > 0'] : y < 0 ? ['pod osią', 'var(--red)', 'f(x) < 0'] : ['na osi', 'var(--amber)', 'f(x) = 0'];
        $('#nv', el).innerHTML = `${plot({ x: [-3, 5], y: [-5, 6], fns: [{ f }], vlines: [{ x, color: '#ffffff55' }], pts: [{ x, y, color: y > 0 ? C.zero : y < 0 ? C.asym : C.yint, r: 8, glow: true, label: `y = ${fmtN(y)}` }] })}
          <p style="text-align:center;margin:0;font-size:18px">Dla x = ${fmtN(x)}: <b style="color:${where[1]}">${where[2]}</b>, punkt jest <b style="color:${where[1]}">${where[0]}</b>.</p>`;
      }); } },
    { html: `<h2>Odpowiedzią są iksy, nie igreki!</h2><p class="mute">Nierówność x² − 2x − 3 > 0 pyta: <b>dla jakich x</b> parabola jest nad osią? Zaznacz zielone kawałki paraboli i rzuć ich <b>cień na oś x</b>.</p>
        <div class="card"><div id="na"></div><div class="row" style="justify-content:center"><button class="btn cyan" id="nab">Pokaż cień</button></div></div>`,
      init(el) {
        const f = z => z * z - 2 * z - 3; let on = false;
        const draw = () => {
          $('#na', el).innerHTML = plot({ x: [-4, 6], y: [-5, 6], fns: [{ f, to: -1 }, { f, from: -1, to: 3, color: '#ffffff44' }, { f, from: 3 }].map((o, i) => ({ ...o, color: i === 1 ? '#ffffff44' : C.zero })),
            pts: [{ x: -1, y: 0, color: C.yint, label: '−1', dy: 18 }, { x: 3, y: 0, color: C.yint, label: '3', dy: 18 }],
            ...(on ? { xbars: [{ from: -10, to: -1, openR: true }, { from: 3, to: 10, openL: true }] } : {}) })
            + (on ? `<div class="bigq" style="font-size:22px">x ∈ (−∞, −1) ∪ (3, +∞)</div><p class="mute" style="text-align:center;margin:0">Dwa kawałki osi x, bo parabola jest nad osią po lewej i po prawej stronie.</p>` : '<p class="mute" style="text-align:center;margin:0">Zielone: części paraboli nad osią (y > 0).</p>');
          $('#nab', el).textContent = on ? 'Ukryj cień' : 'Pokaż cień';
        };
        $('#nab', el).onclick = () => { sfx.tap(); on = !on; draw(); };
        draw();
      } },
    { html: `<h2>Cała metoda krok po kroku</h2>${bitSay('Nierówność kwadratową rozwiązujesz <b>rysunkiem</b>: znajdź miejsca zerowe, naszkicuj parabolę i patrz, gdzie jest nad osią, a gdzie pod.')}${stepBox('nq')}`,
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
    { html: `${terms(['asymptota', 'dziedzina', 'zbiór wartości', 'wykres'])}<h2>Od 1/x do hiperboli</h2><p class="mute">Zobacz, co robi f(x) = 1/x, gdy x rośnie i gdy zbliża się do zera.</p>${stepBox('hx')}`,
      init(el) {
        const T = (xs) => `<table class="ttab"><tr><th>x</th>${xs.map(x => `<td>${fmtN(x)}</td>`).join('')}</tr><tr><th>1/x</th>${xs.map(x => `<td>${fmtN(1 / x)}</td>`).join('')}</tr></table>`;
        const P = o => plot({ x: [-6, 6], y: [-6, 6], fns: [{ f: x => 1 / x }], ...o });
        steps(el, 'hx', [
          '<b>Daleko od zera:</b> x rośnie, a 1/x maleje do zera, ale nigdy nim nie jest.' + T([1, 2, 4, 10, 100]),
          '<b>Blisko zera:</b> x maleje do 0, a 1/x ucieka w górę.' + T([1, 0.5, 0.1, 0.01]),
          'A x = 0? 1/0 nie istnieje. Wykres rozpada się na <b>dwie gałęzie</b>:' + P({}),
          'Dwie „ściany”, do których wykres się zbliża, ale ich nie dotyka, to <b style="color:var(--red)">asymptoty</b>: pionowa x = 0 i pozioma y = 0.' + P({ vlines: [{ x: 0 }], hlines: [{ y: 0 }] }),
        ]);
      } },
    { html: `<h2>Współczynnik a: gdzie leżą gałęzie</h2><div class="grid2">
        <div class="card">${plot({ x: [-5, 5], y: [-5, 5], fns: [{ f: x => 2 / x }], vlines: [{ x: 0 }], hlines: [{ y: 0 }] })}${bq('a > 0', 18)}<p class="mute" style="margin:0">prawa góra i lewy dół, każda gałąź <b>maleje</b></p></div>
        <div class="card">${plot({ x: [-5, 5], y: [-5, 5], fns: [{ f: x => -2 / x }], vlines: [{ x: 0 }], hlines: [{ y: 0 }] })}${bq('a < 0', 18)}<p class="mute" style="margin:0">lewa góra i prawy dół, każda gałąź <b>rośnie</b></p></div></div>
        ${bitSay('Im większe |a|, tym gałęzie dalej od środka. Punkt (1, a) zawsze leży na wykresie a/x, bo a/1 = a.')}` },
    { html: `<h2>Przesunięcie: p i q</h2>${bitSay('f(x) = a / (x − p) + q to hiperbola a/x przesunięta o p w bok i o q w górę. <b>Asymptoty jadą razem z nią.</b>')}
        <div class="card">${slider('wa', 'a', -3, 3, 1, 2)}${slider('wp', 'p', -3, 3, 1, 1)}${slider('wq', 'q', -3, 3, 1, 1)}<div id="wp2"></div></div>`,
      init(el) { bindSliders(el, ['wa', 'wp', 'wq'], v => {
        const { wa: a, wp: p, wq: q } = v;
        $('#wp2', el).innerHTML = `<div class="bigq" style="font-size:22px">f(x) = ${a} / (x ${p >= 0 ? '−' : '+'} ${Math.abs(p)}) ${q >= 0 ? '+' : '−'} ${Math.abs(q)}</div>
          ${a ? plot({ x: [-6, 6], y: [-5, 5], fns: [{ f: x => a / (x - p) + q }], vlines: [{ x: p }], hlines: [{ y: q }], pts: [{ x: p + 1, y: q + a, color: C.yint, label: `(${fmtN(p + 1)}, ${fmtN(q + a)})` }] }) : '<p class="mute">a = 0: to już nie hiperbola.</p>'}
          <p class="mute" style="text-align:center;margin:0">Asymptoty: <b style="color:var(--red)">x = ${signed(p)}</b> i <b style="color:var(--red)">y = ${signed(q)}</b>. Żółty punkt: krok w prawo od asymptoty pionowej daje (p + 1, q + a).</p>`;
      }); } },
    { html: `<h2>Wszystko z jednego wykresu</h2>${bq('f(x) = 2 / (x − 1) + 1', 22)}
        ${card(plot({ x: [-5, 6], y: [-5, 6], fns: [{ f: x => 2 / (x - 1) + 1 }], vlines: [{ x: 1 }], hlines: [{ y: 1 }], xbars: [{ from: -10, to: 1, openR: true }, { from: 1, to: 10, openL: true }] }))}
        <div class="stack">${rule('D', 'Dziedzina: ℝ ∖ {1} (zielony pas z dziurą pod asymptotą pionową)')}${rule('ZW', 'Zbiór wartości: ℝ ∖ {1} (wykres nigdy nie ma wysokości y = 1)')}${rule('↘', 'Maleje w (−∞, 1) i <b>osobno</b> w (1, +∞)')}</div>
        ${bitSay('Pułapka! Nie pisz „maleje w całej dziedzinie”. f(0) = −1, a f(2) = 3: większy x dał większą wartość. Malenie działa tylko w każdym kawałku osobno.', 'warn')}` },
    { html: `<h2>Dziedzina funkcji wymiernej</h2>${stepBox('wd')}`,
      init(el) { steps(el, 'wd', [bq('f(x) = (x + 1) / (x − 4)'), '<b>1.</b> Mianownik nie może być zerem:' + bq('x − 4 ≠ 0'), bq('x ≠ 4'), '<b>Dziedzina:</b> wszystkie liczby rzeczywiste oprócz 4, czyli ℝ ∖ {4}.']); } },
    { html: `<h2>Wzór z wykresu</h2>${stepBox('wz')}`,
      init(el) {
        const P = o => plot({ x: [-4, 7], y: [-5, 4], fns: [{ f: x => 2 / (x - 2) - 1 }], ...o });
        steps(el, 'wz', [
          'Masz wykres i szukasz wzoru f(x) = a / (x − p) + q.' + P({ pts: [{ x: 3, y: 1, color: C.yint, label: '(3, 1)' }] }),
          '<b>1.</b> Odczytaj asymptoty: x = 2 i y = −1. Czyli p = 2, q = −1.' + P({ vlines: [{ x: 2 }], hlines: [{ y: -1 }], pts: [{ x: 3, y: 1, color: C.yint, label: '(3, 1)' }] }) + bq('f(x) = a / (x − 2) − 1', 20),
          '<b>2.</b> Wstaw punkt (3, 1):' + bq('1 = a / (3 − 2) − 1', 20) + bq('1 = a − 1', 20),
          '<b>3.</b> a = 2. Gotowe:' + bq('f(x) = 2 / (x − 2) − 1', 22),
        ]);
      } },
    { html: `<h2>Równanie z hiperbolą</h2>${stepBox('wr')}`,
      init(el) { steps(el, 'wr', [
        bq('6 / (x − 2) + 1 = 4'),
        '<b>1.</b> Przenieś 1 na prawo. Zostaje sam ułamek:' + bq('6 / (x − 2) = 3'),
        '<b>2.</b> 6 podzielone przez coś daje 3. To „coś” to 6 : 3 = 2:' + bq('x − 2 = 2'),
        '<b>3.</b> Wynik:' + bq('x = 4') + 'Sprawdź dziedzinę: x ≠ 2, więc 4 pasuje. Sprawdzenie: 6/2 + 1 = 4 ✓',
      ]); } },
    { html: `<h2>Poziom wyżej: (bx + c) / (x − p)</h2><p class="mute">Tak wygląda wiele zadań maturalnych. Trzeba to sprowadzić do postaci a / (x − p) + q.</p>${stepBox('wk')}`,
      init(el) { steps(el, 'wk', [
        bq('f(x) = (2x + 1) / (x − 3)', 22),
        '<b>1.</b> W liczniku „zrób” mianownik pomnożony przez 2:' + bq('2x + 1 = 2(x − 3) + 7', 20) + '<span class="mute">bo 2(x − 3) = 2x − 6, a do 2x + 1 brakuje 7.</span>',
        '<b>2.</b> Rozbij ułamek na dwa:' + bq('2(x − 3) / (x − 3) + 7 / (x − 3)', 18) + bq('= 2 + 7 / (x − 3)', 20),
        '<b>3.</b> Postać kanoniczna: a = 7, p = 3, q = 2. Asymptoty: x = 3 i y = 2.' + plot({ x: [-4, 10], y: [-6, 10], fns: [{ f: x => 7 / (x - 3) + 2 }], vlines: [{ x: 3 }], hlines: [{ y: 2 }] }),
      ]); } },
    { html: `<h2>Ściąga</h2><div class="stack">
        ${rule('x = p', 'asymptota pionowa: mianownik = 0')}${rule('y = q', 'asymptota pozioma')}${rule('a', 'a > 0: gałęzie prawa-góra i lewa-dół; a < 0: odwrotnie')}${rule('D, ZW', 'D = ℝ ∖ {p}, ZW = ℝ ∖ {q}')}${rule('=', 'równanie: przenieś q, policz mianownik, wylicz x, sprawdź x ≠ p')}</div>` },
  ],
  wykladnicza: [
    { html: `${terms(['wykres', 'przecięcie z osią y', 'asymptota', 'zbiór wartości'])}<h2>Dodawanie kontra mnożenie</h2>
        <div class="card"><table class="ttab"><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td><td>5</td><td>10</td></tr><tr><th>2x</th><td>0</td><td>2</td><td>4</td><td>6</td><td>10</td><td>20</td></tr><tr><th style="color:var(--pink)">2ˣ</th><td>1</td><td>2</td><td>4</td><td>8</td><td>32</td><td>1024</td></tr></table>
        ${plot({ x: [-1, 6], y: [-1, 20], fns: [{ f: x => 2 * x, color: '#ffffff88' }, { f: x => 2 ** x, color: C.graph2 }] })}</div>
        ${bitSay('2x dodaje 2 za każdym krokiem. 2ˣ <b>mnoży przez 2</b> za każdym krokiem. Na początku idą łeb w łeb, ale przy x = 10 jest już 20 kontra 1024. To jest wzrost wykładniczy.')}` },
    { html: `<h2>Dlaczego zawsze (0, 1)?</h2>${stepBox('e1')}`,
      init(el) {
        const xs = [-3, -2, -1, 0, 1, 2, 3], P = o => plot({ x: [-4, 4], y: [-1, 9], fns: [{ f: x => 2 ** x }], ...o });
        steps(el, 'e1', [
          'Idziesz w lewo, czyli <b>dzielisz przez 2</b>:' + `<table class="ttab"><tr><th>x</th>${xs.map(x => `<td>${x}</td>`).join('').replace(/-/g, '−')}</tr><tr><th>2ˣ</th>${['1/8', '1/4', '1/2', '1', '2', '4', '8'].map(v => `<td>${fmt(v)}</td>`).join('')}</tr></table>`,
          'Przy x = 0 zostaje <b>1</b>, bo a⁰ = 1 dla każdej podstawy. Dlatego każdy wykres aˣ przechodzi przez (0, 1).' + P({ pts: [{ x: 0, y: 1, color: C.yint, label: '(0, 1)' }] }),
          'W lewo dzielisz przez 2 bez końca: 1/8, 1/16, 1/32… Wartości są coraz bliżej zera, ale <b>nigdy nim nie są</b>. Oś x (y = 0) to <b style="color:var(--red)">asymptota</b>.' + P({ hlines: [{ y: 0 }], pts: [{ x: 0, y: 1, color: C.yint }] }),
          'Wniosek: 2ˣ jest zawsze dodatnie. Zbiór wartości: <b>(0, +∞)</b>.' + P({ hlines: [{ y: 0 }], ybar: { from: 0, to: 20, openL: true } }),
        ]);
      } },
    { html: `<h2>Podstawa a: rośnie czy maleje?</h2>${bitSay('Przesuń suwak. Gdy a > 1, wykres rośnie. Gdy 0 < a < 1, maleje. Punkt (1, a) zdradza podstawę.')}
        <div class="card">${slider('ea', 'a', 0.25, 3, 0.25, 2)}<div id="ep"></div></div>`,
      init(el) { bindSliders(el, ['ea'], v => {
        const a = v.ea;
        $('#ep', el).innerHTML = `${plot({ x: [-4, 4], y: [-1, 8], fns: [{ f: x => a ** x }], hlines: [{ y: 0 }], pts: [{ x: 0, y: 1, color: C.yint, label: '(0, 1)' }, { x: 1, y: a, color: C.vertex, label: `(1, ${fmtN(a)})` }] })}
          <p class="mute" style="text-align:center;margin:0">${a > 1 ? 'a > 1: <b>rośnie</b> (odsetki, wirale, bakterie)' : a < 1 ? '0 < a < 1: <b>maleje</b> (rozpad leku, stygnięcie herbaty)' : 'a = 1: 1ˣ = 1, funkcja stała. Nie liczy się jako wykładnicza.'}</p>`;
      }); } },
    { html: `<h2>2ˣ i (1/2)ˣ to lustrzane odbicia</h2>${card(plot({ x: [-4, 4], y: [-1, 9], fns: [{ f: x => 2 ** x }, { f: x => 0.5 ** x, color: C.graph2 }], vlines: [{ x: 0, color: '#ffffff44' }], pts: [{ x: 0, y: 1, color: C.yint, label: '(0, 1)' }] }) + '<p style="margin:0;text-align:center"><span style="color:var(--cyan)">━ 2ˣ</span> &nbsp; <span style="color:var(--pink)">━ (1/2)ˣ</span></p>')}
        ${bitSay('(1/2)ˣ = 2^(−x). Dlatego wykres to 2ˣ odbite względem osi y. Rośnie zamienia się w maleje.')}` },
    { html: `<h2>Przesunięcia</h2>${bitSay('f(x) = 2^(x − p) + q: p przesuwa w bok, q w górę. Asymptota y = q jedzie razem z q.')}
        <div class="card">${slider('xp', 'p', -3, 3, 1, 0)}${slider('xq', 'q', -3, 3, 1, 0)}<div id="xpl"></div></div>`,
      init(el) { bindSliders(el, ['xp', 'xq'], v => {
        const { xp: p, xq: q } = v;
        $('#xpl', el).innerHTML = `<div class="bigq" style="font-size:22px">${fmt(`f(x) = 2^(x ${p >= 0 ? '−' : '+'} ${Math.abs(p)}) ${q >= 0 ? '+' : '−'} ${Math.abs(q)}`)}</div>
          ${plot({ x: [-5, 5], y: [-4, 8], fns: [{ f: x => 2 ** (x - p) + q }], hlines: [{ y: q }], pts: [{ x: p, y: 1 + q, color: C.yint, label: `(${fmtN(p)}, ${fmtN(1 + q)})` }] })}
          <p class="mute" style="text-align:center;margin:0">Asymptota: <b style="color:var(--red)">y = ${signed(q)}</b>. Zbiór wartości: (${signed(q)}, +∞). Punkt (0, 1) przeszedł do (${signed(p)}, ${signed(1 + q)}).</p>`;
      }); } },
    { html: `<h2>Równania wykładnicze</h2><p class="mute">Klucz: <b>wspólna podstawa</b>. Gdy podstawy są równe, porównujesz wykładniki.</p>
        <div class="row" style="justify-content:center" id="eqs"><button class="btn alt" data-i="0">${fmt('2^(x+1) = 32')}</button><button class="btn alt" data-i="1">${fmt('3^x = 1/9')}</button><button class="btn alt" data-i="2">${fmt('4^x = 8')}</button></div>${stepBox('er')}`,
      init(el) {
        const EX = [
          [bq('2^(x + 1) = 32'), '<b>1.</b> 32 jako potęga dwójki:' + bq('32 = 2^5'), '<b>2.</b> Te same podstawy, więc wykładniki są równe:' + bq('x + 1 = 5'), bq('x = 4') + 'Sprawdzenie: 2⁵ = 32 ✓'],
          [bq('3^x = 1/9'), '<b>1.</b> 9 = 3², a odwrotność to wykładnik ujemny:' + bq('1/9 = 3^(−2)'), '<b>2.</b> Porównaj wykładniki:' + bq('x = −2')],
          [bq('4^x = 8'), '<b>1.</b> 8 nie jest potęgą czwórki. Ale obie są potęgami dwójki:' + bq('4 = 2^2, 8 = 2^3'), '<b>2.</b> Zamień:' + bq('(2^2)^x = 2^3') + bq('2^(2x) = 2^3'), '<b>3.</b> Porównaj wykładniki:' + bq('2x = 3') + bq('x = 3/2') + 'Wynik nie musi być całkowity!'],
        ];
        $$('#eqs button', el).forEach(b => b.onclick = () => { sfx.tap(); steps(el, 'er', EX[+b.dataset.i]); });
        steps(el, 'er', EX[0]);
      } },
    { html: `<h2>Nierówności: uwaga na podstawę</h2><div class="stack">
        <div class="card">${bq('2^x > 8', 20)}${plot({ x: [-2, 6], y: [-1, 18], fns: [{ f: x => 2 ** x }], hlines: [{ y: 8, color: C.yint }], xbar: { from: 3, to: 10, openL: true } })}<p class="mute" style="margin:0;text-align:center">8 = 2³. Podstawa 2 > 1: funkcja rośnie, znak <b>zostaje</b>: x > 3.</p></div>
        <div class="card">${bq('(1/2)^x > 4', 20)}${plot({ x: [-6, 2], y: [-1, 18], fns: [{ f: x => 0.5 ** x }], hlines: [{ y: 4, color: C.yint }], xbar: { from: -10, to: -2, openR: true } })}<p class="mute" style="margin:0;text-align:center">4 = (1/2)⁻². Podstawa 1/2 &lt; 1: funkcja maleje, znak się <b>odwraca</b>: x &lt; −2.</p></div></div>` },
    { html: `<h2>Wzrost i zanik w życiu</h2><div class="stack">
        ${rule('↗', '<b>Lokata 10%:</b> 1000 zł → 1100 → 1210 → 1331. Wzór: K · 1,1ⁿ. Co roku mnożysz przez 1,1, więc odsetki liczą się też od odsetek.')}
        ${rule('↘', '<b>Lek:</b> 800 mg, co 3 h ubywa połowa: 800 → 400 → 200 → 100. Wzór: 800 · (1/2)^(t/3).')}
        ${rule('×2', '<b>Bakterie:</b> 100 · 2ᵗ. Po 10 godzinach: 100 · 1024 = 102 400.')}</div>
        ${bitSay('Wzrost o stały <b>procent</b> to zawsze funkcja wykładnicza. Wzrost o stałą <b>liczbę</b> to liniowa.')}` },
    { html: `<h2>Ściąga</h2><div class="stack">
        ${rule('(0, 1)', 'każde aˣ przechodzi przez (0, 1); f(1) = a')}${rule('a > 1', 'rośnie; 0 < a < 1: maleje')}${rule('y = 0', 'asymptota; zbiór wartości (0, +∞)')}${rule('=', 'wspólna podstawa → porównaj wykładniki')}${rule('< 1', 'w nierówności z podstawą &lt; 1 odwróć znak')}</div>` },
  ],
  logarytmiczna: [
    { html: `${terms(['wykres', 'miejsce zerowe', 'asymptota', 'dziedzina'])}<h2>Logarytm to pytanie o wykładnik</h2>
        ${bq('log₂ 8 = ?', 24)}<p class="mute" style="text-align:center">Pytanie brzmi: <b>do jakiej potęgi</b> podnieść 2, żeby dostać 8? Odpowiedź: 3, bo 2³ = 8.</p>
        <div class="card"><table class="ttab"><tr><th>x</th>${['1/4', '1/2', '1', '2', '4', '8', '16'].map(v => `<td>${fmt(v)}</td>`).join('')}</tr><tr><th style="color:var(--pink)">log₂ x</th>${[-2, -1, 0, 1, 2, 3, 4].map(v => `<td>${String(v).replace('-', '−')}</td>`).join('')}</tr></table></div>
        ${bitSay('Gdy x się podwaja, log₂ x rośnie tylko o 1. Dlatego logarytm rośnie bardzo powoli: log₂ 1024 = 10.')}` },
    { html: `<h2>Lustro: 2ˣ i log₂ x</h2>${stepBox('lm')}`,
      init(el) {
        const base = { x: [-3, 7], y: [-3, 7] }, ex = { f: x => 2 ** x }, id = { f: x => x, color: '#ffffff44', dash: true };
        const P1 = [[0, 1], [1, 2], [2, 4]], P2 = P1.map(([a, b]) => [b, a]);
        steps(el, 'lm', [
          'Wykres 2ˣ i jego punkty (0, 1), (1, 2), (2, 4):' + plot({ ...base, fns: [ex], pts: P1.map(([x, y]) => ({ x, y, color: C.yint })) }),
          'Zamień x z y w każdym punkcie: (1, 0), (2, 1), (4, 2). To odbicie względem prostej y = x:' + plot({ ...base, fns: [ex, id], pts: [...P1.map(([x, y]) => ({ x, y, color: C.yint })), ...P2.map(([x, y]) => ({ x, y, color: C.zero }))] }),
          'Połącz nowe punkty: to wykres <b style="color:var(--pink)">log₂ x</b>. Logarytm to funkcja odwrotna do potęgi.' + plot({ ...base, fns: [ex, id, { f: x => Math.log2(x), from: 0.03, color: C.graph2 }], pts: P2.map(([x, y]) => ({ x, y, color: C.zero })) }),
        ]);
      } },
    { html: `<h2>Własności log₂ x</h2>${card(plot({ x: [-2, 9], y: [-4, 4], fns: [{ f: x => Math.log2(x), from: 0.02 }], vlines: [{ x: 0 }], xbar: { from: 0, to: 12, openL: true }, pts: [{ x: 1, y: 0, color: C.zero, label: '(1, 0)', dy: 18 }, { x: 2, y: 1, color: C.yint, label: '(2, 1)' }] }))}
        <div class="stack">${rule('(1, 0)', 'miejsce zerowe x = 1, bo a⁰ = 1')}${rule('x > 0', 'dziedzina (0, +∞): logarytmujesz tylko liczby dodatnie')}${rule('x = 0', 'asymptota pionowa: przy x → 0 wykres spada w dół bez końca')}${rule('ℝ', 'zbiór wartości: wszystkie liczby (rośnie bez końca, choć powoli)')}</div>` },
    { html: `<h2>Podstawa a</h2>${bitSay('a > 1: logarytm rośnie. 0 < a < 1: maleje. Punkt (a, 1) zawsze leży na wykresie, bo logₐ a = 1.')}
        <div class="card">${slider('la', 'a', 0.25, 4, 0.25, 2)}<div id="lpl"></div></div>`,
      init(el) { bindSliders(el, ['la'], v => {
        const a = v.la;
        $('#lpl', el).innerHTML = a === 1 ? '<p class="mute" style="text-align:center">a = 1 jest zakazane: 1 do każdej potęgi to 1, więc pytanie „do jakiej potęgi?” nie ma sensu.</p>'
          : `${plot({ x: [-1, 7], y: [-4, 4], fns: [{ f: x => Math.log(x) / Math.log(a), from: 0.02 }], vlines: [{ x: 0 }], pts: [{ x: 1, y: 0, color: C.zero, label: '(1, 0)', dy: 18 }, { x: a, y: 1, color: C.vertex, label: `(${fmtN(a)}, 1)` }] })}
          <p class="mute" style="text-align:center;margin:0">${a > 1 ? 'a > 1: <b>rośnie</b>' : '0 < a < 1: <b>maleje</b>'}</p>`;
      }); } },
    { html: `<h2>Przesunięcia i dziedzina</h2>${bitSay('f(x) = log₂(x − p) + q. Przesunięcie w bok przesuwa <b>asymptotę i dziedzinę</b>.')}
        <div class="card">${slider('lp', 'p', -3, 3, 1, 0)}${slider('lq', 'q', -2, 2, 1, 0)}<div id="lpp"></div></div>`,
      init(el) { bindSliders(el, ['lp', 'lq'], v => {
        const { lp: p, lq: q } = v;
        $('#lpp', el).innerHTML = `<div class="bigq" style="font-size:22px">f(x) = log₂(x ${p >= 0 ? '−' : '+'} ${Math.abs(p)}) ${q >= 0 ? '+' : '−'} ${Math.abs(q)}</div>
          ${plot({ x: [-5, 7], y: [-4, 4], fns: [{ f: x => Math.log2(x - p) + q, from: p + 0.02 }], vlines: [{ x: p }], xbar: { from: p, to: 12, openL: true } })}
          <p class="mute" style="text-align:center;margin:0">Asymptota <b style="color:var(--red)">x = ${signed(p)}</b>, dziedzina <b style="color:var(--lime)">(${signed(p)}, +∞)</b>.</p>`;
      }); } },
    { html: `<h2>Dziedzina: argument &gt; 0</h2><div class="stack">
        <div class="card">${bq('f(x) = log(x + 3)', 20)}<p class="mute" style="margin:0;text-align:center">x + 3 > 0 → x > −3 → <b>D = (−3, +∞)</b></p></div>
        <div class="card">${bq('f(x) = log₃(5 − x)', 20)}<p class="mute" style="margin:0;text-align:center">5 − x > 0 → −x > −5 → dzielisz przez −1 i <b>odwracasz znak</b> → x &lt; 5 → <b>D = (−∞, 5)</b></p></div></div>
        ${bitSay('Samo „log” bez podstawy oznacza log₁₀.')}` },
    { html: `<h2>Równania logarytmiczne</h2>
        <div class="row" style="justify-content:center" id="les"><button class="btn alt" data-i="0">log₃(2x − 1) = 2</button><button class="btn alt" data-i="1">log₂x + log₂4 = 5</button></div>${stepBox('lr')}`,
      init(el) {
        const EX = [
          [bq('log₃(2x − 1) = 2'), '<b>1.</b> Z definicji: log₃(…) = 2 znaczy (…) = 3²:' + bq('2x − 1 = 9'), '<b>2.</b> Zwykłe równanie liniowe:' + bq('2x = 10') + bq('x = 5'), '<b>3.</b> Sprawdź dziedzinę: 2 · 5 − 1 = 9 > 0 ✓. Odpowiedź: x = 5.'],
          [bq('log₂x + log₂4 = 5'), '<b>1.</b> Suma logarytmów to logarytm iloczynu:' + bq('log₂(4x) = 5'), '<b>2.</b> Z definicji:' + bq('4x = 2^5 = 32'), '<b>3.</b>' + bq('x = 8') + 'Dziedzina: x > 0 ✓.'],
        ];
        $$('#les button', el).forEach(b => b.onclick = () => { sfx.tap(); steps(el, 'lr', EX[+b.dataset.i]); });
        steps(el, 'lr', EX[0]);
      } },
    { html: `<h2>Nierówności: nie zgub dziedziny</h2><div class="stack">
        <div class="card">${bq('log₂ x < 3', 20)}${plot({ x: [-1, 12], y: [-3, 4], fns: [{ f: x => Math.log2(x), from: 0.03 }], vlines: [{ x: 0 }], hlines: [{ y: 3, color: C.yint }], xbar: { from: 0, to: 8, openL: true, openR: true } })}<p class="mute" style="margin:0;text-align:center">3 = log₂ 8, funkcja rośnie: x &lt; 8. Ale x &gt; 0! Wynik: <b>0 &lt; x &lt; 8</b>.</p></div>
        <div class="card">${bq('log<sub>½</sub> x > 2', 20)}<p class="mute" style="margin:0;text-align:center">2 = log<sub>1/2</sub>(1/4). Podstawa &lt; 1, funkcja maleje, znak się <b>odwraca</b>: x &lt; 1/4. Z dziedziną: <b>0 &lt; x &lt; 1/4</b>.</p></div></div>` },
    { html: `<h2>Ściąga</h2><div class="stack">
        ${rule('logₐ x', 'do jakiej potęgi podnieść a, żeby dostać x')}${rule('(1, 0)', 'każdy logₐ x przechodzi przez (1, 0) i (a, 1)')}${rule('x > 0', 'argument zawsze dodatni; asymptota x = 0')}${rule('=', 'logₐ(…) = k → (…) = aᵏ, potem sprawdź dziedzinę')}${rule('< 1', 'podstawa &lt; 1: w nierówności odwróć znak')}</div>` },
  ],
};
