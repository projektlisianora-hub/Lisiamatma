// Treningi: Labirynt Równań.
import { $, $$, bitSay } from '../ui.js';
import { fmt, signed } from '../visuals.js';
import { sfx } from '../sound.js';

const rule = (k, html) => `<div class="rule"><div class="k">${k}</div><div>${html}</div></div>`;
const card = html => `<div class="card stack">${html}</div>`;
const bq = (html, size = 26) => `<div class="bigq" style="font-size:${size}px">${fmt(html)}</div>`;

// Waga: lewa strona (x-pudełka i odważniki) = prawa strona
function scaleSVG(nx, l, r, label) {
  const box = (x, y, t, c) => `<rect x="${x}" y="${y}" width="26" height="26" rx="5" fill="${c}" stroke="#12051d" stroke-width="2"/><text x="${x + 13}" y="${y + 18}" font-size="13" font-weight="700" text-anchor="middle" fill="#12051d">${t}</text>`;
  const pile = (cx, items) => items.map((it, i) => box(cx - 50 + (i % 4) * 27, 82 - Math.floor(i / 4) * 27, it[0], it[1])).join('');
  const left = [...Array(nx).fill(['x', '#ff3df2']), ...Array(l).fill(['1', '#33f0ff'])];
  const right = Array(r).fill(['1', '#33f0ff']);
  return `<svg class="vis" viewBox="0 0 340 150" role="img" aria-label="Waga: ${label}">
    <path d="M170 40 L170 140 M130 140 H210" stroke="var(--mute)" stroke-width="4"/><path d="M40 40 H300" stroke="var(--ink)" stroke-width="4"/><circle cx="170" cy="40" r="6" fill="var(--amber)"/>
    <path d="M40 40 L20 110 H120 L100 40 M240 40 L220 110 H320 L300 40" fill="none" stroke="var(--line)" stroke-width="2"/>
    ${pile(70, left.slice(0, 12))}${pile(270, right.slice(0, 12))}${right.length > 12 ? `<text x="270" y="30" text-anchor="middle" fill="var(--mute)" font-size="12">(${right.length} jedynek)</text>` : ''}</svg>`;
}

// Kwadrat (a+b)^2 podzielony na 4 pola
function squareSum(a, b) {
  const S = 220, A = S * a / (a + b);
  return `<svg class="vis" viewBox="0 0 ${S + 40} ${S + 40}" style="max-width:280px" role="img" aria-label="Kwadrat sumy">
    <rect x="30" y="10" width="${A}" height="${A}" fill="#ff3df244" stroke="var(--pink)" stroke-width="2"/>
    <rect x="${30 + A}" y="10" width="${S - A}" height="${A}" fill="#ffb02e44" stroke="var(--amber)" stroke-width="2"/>
    <rect x="30" y="${10 + A}" width="${A}" height="${S - A}" fill="#ffb02e44" stroke="var(--amber)" stroke-width="2"/>
    <rect x="${30 + A}" y="${10 + A}" width="${S - A}" height="${S - A}" fill="#33f0ff44" stroke="var(--cyan)" stroke-width="2"/>
    <text x="${30 + A / 2}" y="${10 + A / 2 + 6}" text-anchor="middle" fill="var(--ink)" font-weight="700">a²</text>
    <text x="${30 + A + (S - A) / 2}" y="${10 + A / 2 + 6}" text-anchor="middle" fill="var(--ink)" font-weight="700">ab</text>
    <text x="${30 + A / 2}" y="${10 + A + (S - A) / 2 + 6}" text-anchor="middle" fill="var(--ink)" font-weight="700">ab</text>
    <text x="${30 + A + (S - A) / 2}" y="${10 + A + (S - A) / 2 + 6}" text-anchor="middle" fill="var(--ink)" font-weight="700">b²</text>
    <text x="${30 + A / 2}" y="${S + 30}" text-anchor="middle" fill="var(--pink)">a</text><text x="${30 + A + (S - A) / 2}" y="${S + 30}" text-anchor="middle" fill="var(--cyan)">b</text>
    <text x="16" y="${10 + A / 2}" text-anchor="middle" fill="var(--pink)">a</text><text x="16" y="${10 + A + (S - A) / 2}" text-anchor="middle" fill="var(--cyan)">b</text></svg>`;
}

// Siatka 10×10 do procentów
const grid100 = p => `<div class="g100">${Array.from({ length: 100 }, (_, i) => `<i class="${i < p ? 'on' : ''}"></i>`).join('')}</div>`;


// ---- Układy równań: kolorowe wyrazy, kroki i wykres ----
const X = (t, c = '') => `<span class="tok tx ${c}">${t}</span>`;
const Y = (t, c = '') => `<span class="tok ty ${c}">${t}</span>`;
const N = (t, c = '') => `<span class="tok tn ${c}">${t}</span>`;
const op = t => `<span class="tok top">${t}</span>`;
const blk = (t, c = '') => `<span class="tok blk ${c}">${t}</span>`;
const row = (toks, c = '') => `<div class="erow ${c}">${toks.join('')}</div>`;
function stepper(el, id, steps) {
  let k = 0;
  const draw = () => {
    // równania wyjściowe zostają na górze, żeby nie zgubić kontekstu
    const head = k > 0 ? `<div class="ehead">${steps[0][1].join('')}</div>` : '';
    $(`#${id}`, el).innerHTML = head + steps[k][1].join('');
    $(`#${id}n`, el).innerHTML = steps[k][0];
    $(`#${id}b`, el).style.display = k < steps.length - 1 ? '' : 'none';
  };
  $(`#${id}b`, el).onclick = () => { sfx.tap(); k++; draw(); };
  $(`#${id}r`, el).onclick = () => { sfx.tap(); k = 0; draw(); };
  draw();
}
function linesPlot() {
  const S = 24, X0 = 30, Y0 = 270, P = (x, y) => [X0 + x * S, Y0 - y * S];
  let g = '';
  for (let i = 0; i <= 11; i++) { const [x1] = P(i, 0), [, y1] = P(0, i);
    g += `<line x1="${x1}" x2="${x1}" y1="${Y0}" y2="${Y0 - 11 * S}" stroke="#ffffff12"/><line x1="${X0}" x2="${X0 + 11 * S}" y1="${y1}" y2="${y1}" stroke="#ffffff12"/>`;
    if (i % 2 === 0) g += `<text x="${x1}" y="${Y0 + 16}" font-size="11" fill="var(--mute)" text-anchor="middle">${i}</text><text x="${X0 - 8}" y="${y1 + 4}" font-size="11" fill="var(--mute)" text-anchor="end">${i}</text>`; }
  const L = (x1, y1, x2, y2, c) => { const [a, b] = P(x1, y1), [c2, d] = P(x2, y2); return `<line x1="${a}" y1="${b}" x2="${c2}" y2="${d}" stroke="${c}" stroke-width="3"/>`; };
  const [px, py] = P(7, 3);
  return `<svg class="vis" viewBox="0 0 310 290" style="max-width:340px" role="img" aria-label="Dwie proste przecinające się w punkcie (7, 3)">${g}
    <line x1="${X0}" x2="${X0 + 11 * S}" y1="${Y0}" y2="${Y0}" stroke="var(--mute)" stroke-width="2"/><line x1="${X0}" x2="${X0}" y1="${Y0}" y2="${Y0 - 11 * S}" stroke="var(--mute)" stroke-width="2"/>
    <text x="${X0 + 11 * S}" y="${Y0 - 6}" fill="var(--mute)" font-size="12">x</text><text x="${X0 + 6}" y="${Y0 - 11 * S + 10}" fill="var(--mute)" font-size="12">y</text>
    ${L(0, 10, 10, 0, 'var(--pink)')}${L(4, 0, 11, 7, 'var(--cyan)')}
    <circle cx="${px}" cy="${py}" r="8" fill="var(--lime)" style="filter:drop-shadow(0 0 6px var(--lime))"/><text x="${px + 12}" y="${py + 4}" fill="var(--lime)" font-weight="700">(7, 3)</text></svg>`;
}

export const TRAININGS3 = {
  wyrazenia: [
    { html: `${bitSay('Litera w matematyce to <b>pudełko na liczbę</b>. 3x znaczy „3 razy to, co jest w pudełku”. Zmieniaj x i patrz, co się dzieje.')}
        <div class="card"><div class="bigq" id="ev"></div><div class="row" style="justify-content:center"><button class="btn alt" data-d="-1">x − 1</button><button class="btn alt" data-d="1">x + 1</button></div></div>
        ${bitSay('Liczbę ujemną podstawiaj zawsze w nawiasie: 3 · (−2), a nie 3 · −2.', 'warn')}`,
      init(el) {
        let x = 2;
        const draw = () => { $('#ev', el).innerHTML = `x = ${signed(x)}<br>3x − 4 = 3 · ${x < 0 ? `(${signed(x)})` : x} − 4 = <span style="color:var(--lime)">${signed(3 * x - 4)}</span>`; };
        $$('[data-d]', el).forEach(b => b.onclick = () => { sfx.tap(); x = Math.max(-5, Math.min(9, x + +b.dataset.d)); draw(); });
        draw();
      } },
    { html: `<h2>Wyrazy podobne</h2><p class="mute">Dodajesz tylko to, co ma tę samą „etykietę”: x-y z x-ami, liczby z liczbami. Jak jabłka z jabłkami.</p>
        ${card(`${bq('3x + 5 − x + 2')}${bq('= (3x − x) + (5 + 2)')}${bq('= 2x + 7')}`)}` },
    { html: `<h2>Mnożenie przez nawias</h2><p class="mute">Liczba przed nawiasem mnoży <b>każdy</b> wyraz w środku.</p>
        ${card(`${bq('3(2x − 4) = 6x − 12')}${bq('−2(x + 5) = −2x − 10')}`)}${bitSay('Minus przed nawiasem zmienia znaki wszystkich wyrazów w środku!', 'warn')}` },
  ],
  skrocone: [
    { html: `${bitSay('Wzory skróconego mnożenia to <b>skróty klawiszowe</b> matematyki. Zamiast mnożyć nawiasy, od razu piszesz wynik.')}
        <h2>Kwadrat sumy na obrazku</h2>${card(`${squareSum(3, 2)}${bq('(a + b)^2 = a^2 + 2ab + b^2')}`)}
        <p class="mute">Na rysunku widać, że w kwadracie są <b>dwa</b> prostokąty ab. Stąd 2ab!</p>` },
    { html: `<h2>Trzy wzory do zapamiętania</h2><div class="stack">
        ${rule('+', `${fmt('(a + b)^2 = a^2 + 2ab + b^2')}`)}${rule('−', `${fmt('(a − b)^2 = a^2 − 2ab + b^2')}`)}${rule('±', `${fmt('(a − b)(a + b) = a^2 − b^2')}`)}</div>
        ${bitSay('Najczęstszy błąd: (x + 3)^2 = x^2 + 9. Brakuje środka! Poprawnie: x^2 + 6x + 9.', 'warn')}` },
    { html: `<h2>Sztuczka do liczenia w pamięci</h2>${card(`${bq('51^2 = (50 + 1)^2')}${bq('= 2500 + 100 + 1 = 2601')}`)}
        ${card(`${bq('19 · 21 = (20 − 1)(20 + 1)')}${bq('= 400 − 1 = 399')}`)}` },
  ],
  rownania: [
    { html: `${bitSay('Równanie to <b>waga w równowadze</b>. Żeby się nie przechyliła, co zdejmiesz z jednej szali, zdejmij też z drugiej.')}
        <div class="card"><div id="sc"></div><div class="bigq" id="sct" style="font-size:24px"></div><p class="mute" id="scn" style="text-align:center;margin:0"></p>
        <div class="row" style="justify-content:center"><button class="btn cyan" id="scb">Następny krok</button><button class="btn alt" id="scr">Od nowa</button></div></div>`,
      init(el) {
        const S = [[2, 3, 11, '2x + 3 = 11', 'Na lewej szali: dwa pudełka x i 3 jedynki. Na prawej 11 jedynek.'],
          [2, 0, 8, '2x = 8', 'Zdejmujemy 3 jedynki z <b>obu</b> szal (odejmujemy 3 od obu stron).'],
          [1, 0, 4, 'x = 4', 'Dzielimy obie szale na pół: jedno pudełko waży 4.']];
        let k = 0;
        const draw = () => { const [nx, l, r, t, n] = S[k]; $('#sc', el).innerHTML = scaleSVG(nx, l, r, t); $('#sct', el).textContent = t; $('#scn', el).innerHTML = n; $('#scb', el).style.display = k < 2 ? '' : 'none'; };
        $('#scb', el).onclick = () => { sfx.tap(); k++; draw(); };
        $('#scr', el).onclick = () => { sfx.tap(); k = 0; draw(); };
        draw();
      } },
    { html: `<h2>Plan rozwiązywania</h2><div class="stack">
        ${rule('1', 'x-y na jedną stronę, liczby na drugą (dodawanie lub odejmowanie po obu stronach).')}
        ${rule('2', 'Uprość każdą stronę.')}${rule('3', 'Podziel obie strony przez liczbę stojącą przy x.')}${rule('✓', 'Sprawdź: wstaw wynik do równania.')}</div>
        ${card(`${bq('5x − 3 = 2x + 9')}${bq('3x − 3 = 9')}${bq('3x = 12')}${bq('x = 4')}`)}` },
    { html: `<h2>Specjalne przypadki</h2><div class="stack">
        ${rule('∅', '<b>Sprzeczne</b>: 0 = 5. Brak rozwiązań, żadne x nie pasuje.')}
        ${rule('ℝ', '<b>Tożsamościowe</b>: 0 = 0. Każde x jest rozwiązaniem.')}</div>` },
  ],
  nierownosci: [
    { html: `${bitSay('Nierówność rozwiązujesz prawie jak równanie. Wynikiem nie jest jedna liczba, tylko <b>cały przedział</b>.')}
        ${card(`${bq('2x + 1 < 7')}${bq('2x < 6')}${bq('x < 3')}<p class="mute" style="margin:0;text-align:center">Rozwiązanie: x ∈ (−∞, 3)</p>`)}` },
    { html: `<h2>Jedna wielka pułapka</h2><p class="mute">Gdy <b>mnożysz lub dzielisz przez liczbę ujemną</b>, znak nierówności się odwraca.</p>
        ${card(`${bq('−2x < 6')}${bq('x > −3')}`)}
        ${bitSay('Sprawdź na liczbach: 2 < 5, ale po pomnożeniu przez −1: −2 > −5. Strony zamieniają się miejscami!')}` },
  ],
  przeksztalcanie: [
    { html: `${bitSay('Wzór to równanie z literami. Gdy chcesz wyznaczyć jedną literę, traktuj ją jak x i rób to samo co w równaniach.')}
        <div class="card"><div class="bigq">v = s / t</div><div class="row" style="justify-content:center" id="fv">${['s', 't'].map(v => `<button class="btn alt" data-v="${v}">wyznacz ${v}</button>`).join('')}</div><div id="fo"></div></div>`,
      init(el) {
        const T = { s: ['v = s / t', '| · t (pomnóż obie strony przez t)', 'v · t = s', 's = v · t'], t: ['v = s / t', '| · t', 'v · t = s', '| : v (podziel obie strony przez v)', 't = s / v'] };
        $$('#fv button', el).forEach(b => b.onclick = () => { sfx.tap(); $('#fo', el).innerHTML = `<div class="eqs">${T[b.dataset.v].map((l, i, a) => `<div class="eqline ${l.startsWith('|') ? 'op' : ''}" style="${i === a.length - 1 ? 'color:var(--lime)' : ''}">${l}</div>`).join('')}</div>`; });
      } },
    { html: `<h2>Działania odwrotne</h2><div class="stack">
        ${rule('+ ↔ −', 'Coś jest dodane? Odejmij to po obu stronach.')}${rule('× ↔ :', 'Coś jest pomnożone? Podziel przez to obie strony.')}
        ${rule('²  ↔ √', 'Coś jest do kwadratu? Spierwiastkuj obie strony.')}</div>
        ${card(`${bq('P = a · h / 2')}${bq('2P = a · h')}${bq('h = 2P / a')}`)}` },
  ],
  uklady: [
    { html: `${bitSay('Układ równań to <b>dwie zagadki naraz</b>. Szukasz jednej pary liczb (x, y), która pasuje do obu równań. Na rysunku każde równanie to prosta, a rozwiązanie to punkt, w którym się przecinają.')}
        <div class="card">${linesPlot()}<p class="mute" style="text-align:center;margin:4px 0 0"><span style="color:var(--pink)">x + y = 10</span> i <span style="color:var(--cyan)">x − y = 4</span> przecinają się w punkcie <b style="color:var(--lime)">(7, 3)</b>: x = 7, y = 3.</p></div>` },
    { html: `<h2>Metoda przeciwnych współczynników</h2><p class="mute">Klikaj „Następny krok”. Kolory: <span class="tx">x</span>, <span class="ty">y</span>, <span class="tn">liczby</span>.</p>
        <div class="card"><div id="m1"></div><p class="dnote" id="m1n"></p><div class="row" style="justify-content:center"><button class="btn cyan" id="m1b">Następny krok</button><button class="btn alt" id="m1r">Od nowa</button></div></div>`,
      init(el) { stepper(el, 'm1', [
        ['Dwa równania jedno pod drugim.', [row([X('x'), op('+'), Y('y'), op('='), N('10')]), row([X('x'), op('−'), Y('y'), op('='), N('4')])]],
        ['Szukamy wyrazów, które są <b>przeciwne</b>: +y i −y.', [row([X('x'), op('+'), Y('y', 'hot'), op('='), N('10')]), row([X('x'), op('−'), Y('y', 'hot'), op('='), N('4')])]],
        ['Dodajemy równania stronami: lewa do lewej, prawa do prawej. +y i −y się <b>znoszą</b>.', [row([X('x'), op('+'), Y('y', 'gone'), op('='), N('10')]), row([X('x'), op('−'), Y('y', 'gone'), op('='), N('4')], 'plus'), row([X('2x'), op('='), N('14')], 'sum new')]],
        ['Zostało równanie z jedną niewiadomą. Dzielimy przez 2.', [row([X('2x'), op('='), N('14')], 'sum'), row([X('x'), op('='), N('7')], 'new')]],
        ['Wstawiamy x = 7 do dowolnego równania i liczymy y.', [row([N('7'), op('+'), Y('y'), op('='), N('10')]), row([Y('y'), op('='), N('3')], 'new win')]],
      ]); } },
    { html: `<h2>Gdy współczynniki nie są przeciwne</h2><p class="mute">Najpierw mnożymy całe równanie (obie strony!), żeby takie się stały.</p>
        <div class="card"><div id="m2"></div><p class="dnote" id="m2n"></p><div class="row" style="justify-content:center"><button class="btn cyan" id="m2b">Następny krok</button><button class="btn alt" id="m2r">Od nowa</button></div></div>`,
      init(el) { stepper(el, 'm2', [
        ['Tutaj mamy 3y i −y. Nie są przeciwne.', [row([X('2x'), op('+'), Y('3y'), op('='), N('12')]), row([X('x'), op('−'), Y('y'), op('='), N('1')])]],
        ['Mnożymy <b>całe</b> drugie równanie przez 3 (każdy wyraz!).', [row([X('2x'), op('+'), Y('3y'), op('='), N('12')]), row([X('3x'), op('−'), Y('3y', 'hot'), op('='), N('3')], 'new'), `<div class="eqtag">· 3</div>`]],
        ['Teraz 3y i −3y są przeciwne. Dodajemy stronami.', [row([X('2x'), op('+'), Y('3y', 'gone'), op('='), N('12')]), row([X('3x'), op('−'), Y('3y', 'gone'), op('='), N('3')], 'plus'), row([X('5x'), op('='), N('15')], 'sum new')]],
        ['Dzielimy przez 5.', [row([X('x'), op('='), N('3')], 'new')]],
        ['Wstawiamy x = 3 do x − y = 1.', [row([N('3'), op('−'), Y('y'), op('='), N('1')]), row([Y('y'), op('='), N('2')], 'new win')]],
      ]); } },
    { html: `<h2>Metoda podstawiania</h2><p class="mute">Gdy jedno równanie mówi wprost, ile to jest y, wstawiamy ten <b>klocek</b> w miejsce y w drugim.</p>
        <div class="card"><div id="m3"></div><p class="dnote" id="m3n"></p><div class="row" style="justify-content:center"><button class="btn cyan" id="m3b">Następny krok</button><button class="btn alt" id="m3r">Od nowa</button></div></div>`,
      init(el) { stepper(el, 'm3', [
        ['Pierwsze równanie mówi: y to to samo co <b>2x + 1</b>.', [row([Y('y'), op('='), blk('2x + 1')]), row([X('x'), op('+'), Y('y', 'hot'), op('='), N('7')])]],
        ['Klocek wskakuje w miejsce y.', [row([Y('y'), op('='), blk('2x + 1')]), row([X('x'), op('+'), blk('(2x + 1)', 'fly'), op('='), N('7')], 'new')]],
        ['Teraz jest tylko x. Porządkujemy: x + 2x = 3x.', [row([X('3x'), op('+'), N('1'), op('='), N('7')], 'new')]],
        ['Odejmujemy 1 i dzielimy przez 3.', [row([X('3x'), op('='), N('6')]), row([X('x'), op('='), N('2')], 'new')]],
        ['Wracamy do klocka: y = 2 · 2 + 1.', [row([Y('y'), op('='), N('2 · 2 + 1'), op('='), N('5')], 'new win')]],
      ]); } },
    { html: `<h2>Którą metodę wybrać?</h2><div class="stack">
        ${rule('±', '<b>Przeciwne współczynniki</b>: gdy przy x lub y stoją liczby przeciwne (y i −y) albo łatwo je takimi zrobić mnożeniem.')}
        ${rule('→', '<b>Podstawianie</b>: gdy jedno równanie ma już samo y = … albo x = …')}
        ${rule('✓', 'Na koniec zawsze wstaw obie liczby do <b>obu</b> równań i sprawdź.')}</div>` },
  ],
  procenty: [
    { html: `${bitSay('Procent to <b>setna część</b>. 1% to 1 kratka ze 100. Przesuwaj i patrz.')}
        <div class="card"><div id="pg"></div><div class="bigq" id="pt"></div><div class="row" style="justify-content:center">${[10, 25, 50, 75].map(p => `<button class="btn alt" data-p="${p}">${p}%</button>`).join('')}</div></div>`,
      init(el) {
        const show = p => { $('#pg', el).innerHTML = grid100(p); $('#pt', el).innerHTML = fmt(`${p}% = ${p}/100${p === 25 ? ' = 1/4' : p === 50 ? ' = 1/2' : p === 75 ? ' = 3/4' : p === 10 ? ' = 1/10' : ''}`); };
        $$('[data-p]', el).forEach(b => b.onclick = () => { sfx.tap(); show(+b.dataset.p); });
        show(25);
      } },
    { html: `<h2>Trzy typy zadań</h2><div class="stack">
        ${rule('z', '<b>p% z liczby</b>: 20% z 150 = 150 · 20 / 100 = 30')}
        ${rule('?%', '<b>Jakim procentem</b>: 30 z 150 to 30 / 150 = 0,2 = 20%')}
        ${rule('↑↓', '<b>Podwyżka/obniżka</b>: 150 zł + 20% = 150 + 30 = 180 zł')}</div>` },
    { html: `<h2>Punkty procentowe i proporcje</h2><div class="stack">
        ${rule('p.p.', 'Oprocentowanie z 4% na 6% to wzrost o <b>2 punkty procentowe</b>, ale o <b>50%</b> (bo 2 to połowa z 4). Banki i media często to mylą!')}
        ${rule('a:b', '<b>Proporcja prosta</b>: 3 kg za 12 zł → 1 kg za 4 zł → 5 kg za 20 zł.')}
        ${rule('↔', '<b>Proporcja odwrotna</b>: 2 osoby robią coś 6 dni, 3 osoby: 2 · 6 / 3 = 4 dni.')}</div>` },
  ],
};
