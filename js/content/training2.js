// Treningi: Archiwum Pojęć i Wieże Potęg.
import { $, $$, bitSay } from '../ui.js';
import { fmt, numberLine, signed } from '../visuals.js';
import { sfx } from '../sound.js';

const rule = (k, html) => `<div class="rule"><div class="k">${k}</div><div>${html}</div></div>`;
const card = html => `<div class="card stack">${html}</div>`;
const bq = (html, size = 26) => `<div class="bigq" style="font-size:${size}px">${fmt(html)}</div>`;

// Kwadrat z kratek: pokazuje a² jako pole
function squareGrid(a, color = 'var(--cyan)') {
  const c = Math.min(22, 200 / a);
  let r = '';
  for (let y = 0; y < a; y++) for (let x = 0; x < a; x++) r += `<rect x="${x * c + 2}" y="${y * c + 2}" width="${c - 2}" height="${c - 2}" rx="2" fill="${color}"/>`;
  return `<svg class="vis" viewBox="0 0 ${a * c + 4} ${a * c + 4}" style="max-width:${a * c + 4}px" role="img" aria-label="Kwadrat ${a} na ${a}">${r}</svg>`;
}

// Zagnieżdżone zbiory liczb
function setsDiagram(hl = -1) {
  const L = [['ℝ rzeczywiste', '#ffb02e'], ['ℚ wymierne', '#b6ff3b'], ['ℤ całkowite', '#33f0ff'], ['ℕ naturalne', '#ff3df2']];
  const boxes = L.map(([n, c], i) => `<rect x="${6 + i * 22}" y="${6 + i * 26}" width="${328 - i * 44}" height="${238 - i * 52}" rx="16" fill="${c}${i === hl ? '33' : '0d'}" stroke="${c}" stroke-width="${i === hl ? 3 : 1.5}"/>
    <text x="${18 + i * 22}" y="${26 + i * 26}" fill="${c}" font-size="13" font-weight="700">${n}</text>`).join('');
  return `<svg class="vis" viewBox="0 0 340 250" role="img" aria-label="Zbiory liczb jeden w drugim">${boxes}
    <text x="170" y="138" fill="#ff3df2" font-size="15" text-anchor="middle">0   1   7   100</text>
    <text x="170" y="184" fill="#33f0ff" font-size="14" text-anchor="middle">−3   −1   −50</text>
    <text x="170" y="210" fill="#b6ff3b" font-size="14" text-anchor="middle">½   0,25   −2,5</text>
    <text x="170" y="237" fill="#ffb02e" font-size="14" text-anchor="middle">√2   π   −√3</text></svg>`;
}

// Przedział na osi
function intervalSVG(a, b, l, r) {
  const lo = -6, hi = 6, W = 340, pad = 16, s = (W - 2 * pad) / (hi - lo), X = v => pad + (v - lo) * s;
  let t = '';
  for (let v = lo; v <= hi; v++) t += `<line x1="${X(v)}" x2="${X(v)}" y1="40" y2="50" stroke="var(--mute)"/><text x="${X(v)}" y="66" font-size="11" text-anchor="middle" fill="var(--mute)">${signed(v)}</text>`;
  return `<svg class="vis" viewBox="0 0 ${W} 74" role="img" aria-label="Przedział">
    <line x1="4" x2="${W - 4}" y1="45" y2="45" stroke="var(--mute)" stroke-width="2"/>${t}
    <line x1="${X(a)}" x2="${X(b)}" y1="45" y2="45" stroke="var(--pink)" stroke-width="6"/>
    <circle cx="${X(a)}" cy="45" r="7" fill="${l ? 'var(--pink)' : 'var(--bg)'}" stroke="var(--pink)" stroke-width="3"/>
    <circle cx="${X(b)}" cy="45" r="7" fill="${r ? 'var(--pink)' : 'var(--bg)'}" stroke="var(--pink)" stroke-width="3"/></svg>`;
}

export const TRAININGS2 = {
  // ================= ARCHIWUM =================
  nazwy: [
    { html: `${bitSay('W Archiwum każda liczba w działaniu ma <b>swoje imię</b>. Kliknij działanie i zobacz etykiety.')}
        <div class="row" style="justify-content:center" id="ops">${['+', '−', '×', ':'].map(o => `<button class="btn alt" data-o="${o}">${o}</button>`).join('')}</div>
        <div class="card" id="opo"></div>`,
      init(el) {
        const D = { '+': [8, 5, 13, 'składnik', 'składnik', 'suma'], '−': [13, 5, 8, 'odjemna', 'odjemnik', 'różnica'], '×': [6, 4, 24, 'czynnik', 'czynnik', 'iloczyn'], ':': [24, 6, 4, 'dzielna', 'dzielnik', 'iloraz'] };
        const show = o => {
          const [a, b, c, n1, n2, n3] = D[o];
          $('#opo', el).innerHTML = `<div class="lbl"><div><b>${a}</b><span>${n1}</span></div><div><b>${o}</b><span>&nbsp;</span></div><div><b>${b}</b><span>${n2}</span></div><div><b>=</b><span>&nbsp;</span></div><div><b class="res">${c}</b><span>${n3}</span></div></div>`;
        };
        $$('#ops button', el).forEach(b => b.onclick = () => { sfx.tap(); show(b.dataset.o); });
        show('+');
      } },
    { html: `<h2>Słowa zamiast znaków</h2><p class="mute">W zadaniach tekstowych działania są ukryte w słowach:</p><div class="stack">
        ${rule('+', '<b>suma</b>, „o … więcej”, „razem”')}${rule('−', '<b>różnica</b>, „o … mniej”, „ile zostało”')}${rule('×', '<b>iloczyn</b>, „… razy więcej”, „podwojony”')}${rule(':', '<b>iloraz</b>, „… razy mniej”, „połowa”, „podziel”')}</div>
        ${bitSay('Uwaga na pułapkę: „o 3 więcej” to +3, a „3 razy więcej” to ×3!', 'warn')}` },
    { html: `<h2>Cyfra, liczba, ułamek</h2><div class="stack">
        ${rule('0–9', '<b>Cyfry</b> to tylko 10 znaków. <b>Liczby</b> z nich budujemy: 507 to liczba z 3 cyfr.')}
        ${rule(fmt('3/4'), '<b>Licznik</b> (góra) = ile części bierzesz. <b>Mianownik</b> (dół) = na ile części dzielisz. <b>Kreska ułamkowa</b> = dzielenie.')}
        ${rule('2·', '<b>Parzysta</b> dzieli się przez 2, <b>nieparzysta</b> nie.')}</div>` },
  ],
  zbiory: [
    { html: `${bitSay('Liczby mieszkają w <b>pudełkach w pudełkach</b>. Każde mniejsze mieści się w większym. Kliknij zbiór.')}
        <div class="row" style="justify-content:center" id="sb">${['ℕ', 'ℤ', 'ℚ', 'ℝ'].map((n, i) => `<button class="btn alt" data-i="${3 - i}">${n}</button>`).join('')}</div>
        <div class="card" id="sd"></div><p class="mute" id="st" style="text-align:center"></p>`,
      init(el) {
        const T = ['<b>ℝ rzeczywiste</b>: wszystkie liczby z osi liczbowej, także √2 i π.', '<b>ℚ wymierne</b>: te, które da się zapisać jako ułamek a/b (także 0,25 i −3).', '<b>ℤ całkowite</b>: naturalne i ich minusy: …, −2, −1, 0, 1, 2…', '<b>ℕ naturalne</b>: 0, 1, 2, 3… (liczby do liczenia).'];
        const show = i => { $('#sd', el).innerHTML = setsDiagram(i); $('#st', el).innerHTML = T[i]; };
        $$('#sb button', el).forEach(b => b.onclick = () => { sfx.tap(); show(+b.dataset.i); });
        show(3);
      } },
    { html: `<h2>Wymierne i niewymierne</h2><div class="stack">
        ${rule('ℚ', '<b>Wymierna</b>: da się zapisać jako ułamek. Jej rozwinięcie dziesiętne kończy się (0,25) albo powtarza (0,333… = 0,(3)).')}
        ${rule('√2', '<b>Niewymierna</b>: nie da się. Cyfry po przecinku ciągną się w nieskończoność bez powtórzeń: √2 = 1,41421356…, π = 3,14159265…')}</div>
        ${bitSay('Pułapka: √9 = 3 i √16 = 4 to liczby naturalne! Niewymierne są tylko pierwiastki, które „nie wychodzą”.', 'warn')}` },
  ],
  symbole: [
    { html: `<h2>Słownik symboli</h2><div class="stack">
        ${rule('∈', '„należy do”: 5 ∈ ℕ')}${rule('∉', '„nie należy do”: −2 ∉ ℕ')}${rule('⊂', '„zawiera się w”: ℕ ⊂ ℤ')}
        ${rule('≤ ≥', '„mniejsze lub równe”, „większe lub równe”')}${rule('∞', '„nieskończoność”: nie liczba, tylko „bez końca”')}</div>` },
    { html: `<h2>Przedziały</h2><p class="mute">Przedział to kawałek osi liczbowej. Zmieniaj końce i patrz, jak zmienia się zapis.</p>
        <div class="card"><div id="iv"></div><div class="bigq" id="ivt"></div>
        <div class="row" style="justify-content:center"><button class="btn alt" id="ivl">lewy koniec</button><button class="btn alt" id="ivr">prawy koniec</button></div></div>
        ${bitSay('Kropka pełna i nawias <b>[ ]</b>: koniec należy. Kropka pusta i nawias <b>( )</b>: nie należy.')}`,
      init(el) {
        let l = true, r = false;
        const draw = () => { $('#iv', el).innerHTML = intervalSVG(-2, 3, l, r); $('#ivt', el).textContent = `${l ? '[' : '('}−2, 3${r ? ']' : ')'}`; };
        $('#ivl', el).onclick = () => { sfx.tap(); l = !l; draw(); };
        $('#ivr', el).onclick = () => { sfx.tap(); r = !r; draw(); };
        draw();
      } },
    { html: `<h2>Nierówność → przedział</h2><div class="stack">
        ${rule('x ≥ 2', '[2, +∞): od 2 (włącznie) w prawo bez końca')}${rule('x < 2', '(−∞, 2): wszystko na lewo od 2, bez dwójki')}
        ${rule('−1 < x ≤ 4', '(−1, 4]')}</div>${bitSay('Przy ∞ zawsze nawias okrągły, bo do nieskończoności nie da się dojść.')}` },
  ],
  modul: [
    { html: `${bitSay('<b>Wartość bezwzględna</b> |x| to odległość liczby od zera. Odległość nie może być ujemna!')}
        <div class="card"><div id="ab"></div><div class="row" style="justify-content:center"><button class="btn alt" data-v="-6">−6</button><button class="btn alt" data-v="-3">−3</button><button class="btn alt" data-v="4">4</button></div><div class="bigq" id="abt"></div></div>`,
      init(el) {
        const show = v => { $('#ab', el).innerHTML = numberLine(-8, 8, 0, v); $('#abt', el).innerHTML = `|${signed(v)}| = ${Math.abs(v)}`; };
        $$('[data-v]', el).forEach(b => b.onclick = () => { sfx.tap(); show(+b.dataset.v); });
        show(-6);
      } },
    { html: `<h2>Odległość dwóch liczb</h2><p class="mute">|a − b| to odległość między a i b na osi.</p>
        ${card(`${bq('|2 − 7| = |−5| = 5')}${numberLine(0, 9, 2, 7)}`)}
        ${rule('|x − 3| = 2', 'Liczby oddalone o 2 od 3: <b>x = 1</b> lub <b>x = 5</b>. Zawsze dwie, po obu stronach!')}` },
  ],
  // ================= WIEŻE POTĘG =================
  potegi: [
    { html: `${bitSay('Potęga to skrót: zamiast pisać 3 · 3 · 3 · 3, piszesz 3^4. Podstawa mówi, CO mnożysz, wykładnik: ILE razy.')}
        <div class="card" style="text-align:center"><div id="pw"></div><div class="row" style="justify-content:center"><button class="btn alt" data-d="-">−</button><button class="btn alt" data-d="+">+</button></div></div>`,
      init(el) {
        let a = 3;
        const draw = () => { $('#pw', el).innerHTML = `${bq(`${a}^2 = ${a} · ${a} = ${a * a}`)}${squareGrid(a)}<p class="mute">Kwadrat liczby to pole kwadratu o boku ${a}.</p>`; };
        $$('[data-d]', el).forEach(b => b.onclick = () => { sfx.tap(); a = Math.max(1, Math.min(9, a + (b.dataset.d === '+' ? 1 : -1))); draw(); });
        draw();
      } },
    { html: `<h2>Potęgi dziesiątki</h2>${card(`${bq('10^1 = 10')}${bq('10^3 = 1000')}${bq('10^6 = 1 000 000 (milion)')}`)}
        ${bitSay('Wykładnik przy 10 mówi, ile zer dopisać. Dlatego 10^9 to miliard.')}` },
    { html: `<h2>Minus: z nawiasem czy bez?</h2><div class="stack">
        ${rule('(−2)^4', 'Potęgujesz całe −2: (−2)(−2)(−2)(−2) = <b>16</b>. Parzysta liczba minusów daje plus.')}
        ${rule('(−2)^3', 'Trzy minusy: wynik <b>−8</b>.')}
        ${rule('−2^4', 'Bez nawiasu potęgujesz tylko 2, a minus zostaje: −(16) = <b>−16</b>.')}</div>
        ${bitSay('To ulubiona pułapka na sprawdzianach. Patrz zawsze, czy minus jest w nawiasie!', 'warn')}` },
  ],
  dzpot: [
    { html: `<h2>Mnożenie potęg</h2>${card(`${bq('2^3 · 2^2 = (2·2·2)·(2·2) = 2^5')}<p class="mute" style="margin:0">Policz dwójki: 3 + 2 = 5. Przy mnożeniu potęg o tej samej podstawie <b>dodajesz wykładniki</b>.</p>`)}` },
    { html: `<h2>Dzielenie i potęga potęgi</h2><div class="stack">
        ${rule(':', `${fmt('5^7 : 5^3 = 5^4')}: <b>odejmujesz</b> wykładniki (skracasz trzy piątki).`)}
        ${rule('( )ⁿ', `${fmt('(3^2)^4 = 3^8')}: <b>mnożysz</b> wykładniki (cztery razy po dwie trójki).`)}
        ${rule('(ab)ⁿ', `${fmt('(2·x)^3 = 2^3·x^3')}: potęgujesz <b>każdy</b> czynnik.`)}</div>
        ${bitSay('Te prawa działają tylko dla tej samej podstawy. 2^3 · 3^2 tak nie uprościsz!', 'warn')}` },
  ],
  notacja: [
    { html: `<h2>Najpierw: co to jest odwrotność?</h2>
        ${bitSay('<b>Odwrotność</b> liczby to taka liczba, która pomnożona przez nią daje <b>1</b>. Wybierz liczbę i sprawdź.')}
        <div class="row" style="justify-content:center" id="rcp">${['2', '5', '10', '1/4', '2/3', '3/5'].map(x => `<button class="btn alt" data-x="${x}">${fmt(x)}</button>`).join('')}</div>
        <div class="card" id="rco"></div>
        ${bitSay('Uwaga: odwrotność to NIE liczba przeciwna! Przeciwna do 2 to −2, a odwrotna to ½.', 'warn')}`,
      init(el) {
        const show = x => {
          const [p, q] = x.includes('/') ? x.split('/') : [x, '1'];
          const inv = p === '1' ? q : q === '1' ? `1/${p}` : `${q}/${p}`;
          $('#rco', el).innerHTML = `<div class="bigq" style="font-size:24px">${fmt(`${x} · ${inv} = 1`)}</div>
            <p class="mute" style="margin:0;text-align:center">Odwrotność ${fmt(x)} to <b style="color:var(--lime)">${fmt(inv)}</b>: licznik i mianownik zamieniają się miejscami${q === '1' ? ` (${p} to ${fmt(`${p}/1`)})` : ''}.</p>`;
        };
        $$('#rcp button', el).forEach(b => b.onclick = () => { sfx.tap(); show(b.dataset.x); });
        show('2');
      } },
    { html: `<h2>Schodki w dół</h2><p class="mute">Klikaj „krok w dół”. Każdy krok to dzielenie przez 2, a wykładnik maleje o 1.</p>
        <div class="card"><div id="stp" class="stairs"></div><div class="row" style="justify-content:center"><button class="btn cyan" id="stn">Krok w dół (: 2)</button><button class="btn alt" id="str">Od nowa</button></div></div>`,
      init(el) {
        let e = 3;
        const val = k => (k >= 0 ? String(2 ** k) : `1/${2 ** -k}`);
        const draw = () => {
          const rows = [];
          for (let k = 3; k >= e; k--) rows.push(`<div class="${k === e ? 'now' : ''}">${fmt(`2^${signed(k)} = ${val(k)}`)}${k < 0 ? `<span class="mute"> = ${fmt(`(1/2)^${-k}`)}</span>` : ''}</div>`);
          $('#stp', el).innerHTML = rows.join('');
          $('#stn', el).style.display = e > -3 ? '' : 'none';
        };
        $('#stn', el).onclick = () => { sfx.tap(); e--; draw(); };
        $('#str', el).onclick = () => { sfx.tap(); e = 3; draw(); };
        draw();
      } },
    { html: `<h2>Zasada ujemnego wykładnika</h2>
        ${card(`${bq('a^−n = (1/a)^n = 1/a^n')}<p class="mute" style="margin:0;text-align:center">Minus w wykładniku mówi: <b>odwróć liczbę</b>, a potem potęguj normalnie.</p>`)}
        <div class="stack">${rule('2^−3', `odwróć 2 → ${fmt('1/2')}, potem do potęgi 3: ${fmt('(1/2)^3 = 1/8')}`)}
        ${rule('(2/3)^−2', `odwróć ${fmt('2/3')} → ${fmt('3/2')}, potem do kwadratu: ${fmt('9/4')}`)}
        ${rule('a^0', 'każda liczba (różna od 0) do potęgi 0 to <b>1</b>: to stopień schodków między a^1 i a^−1')}</div>
        ${bitSay('Najczęstsze błędy: 2^−3 to NIE −8 i NIE −6. Wynik jest dodatni i mały: 1/8.', 'warn')}` },
    { html: `<h2>Notacja wykładnicza</h2><p class="mute">Bardzo duże i bardzo małe liczby zapisujemy jako <b>(liczba od 1 do 10) · 10^n</b>. Przesuwaj przecinek:</p>
        <div class="card"><div class="bigq" id="sci"></div><div class="row" style="justify-content:center"><button class="btn alt" data-d="-1">← w lewo</button><button class="btn alt" data-d="1">w prawo →</button></div></div>
        ${bitSay('Masa Ziemi: 5 970 000 000 000 000 000 000 000 kg = 5,97 · 10^24 kg. Dużo krócej!')}`,
      init(el) {
        let e = 6;
        const draw = () => {
          const v = 3.2 * 10 ** e;
          const s = e >= 0 ? String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : v.toFixed(-e + 1).replace('.', ',');
          $('#sci', el).innerHTML = `${s}<br>= ${fmt(`3,2 · 10^${signed(e)}`)}`;
        };
        $$('[data-d]', el).forEach(b => b.onclick = () => { sfx.tap(); e = Math.max(-5, Math.min(9, e + +b.dataset.d)); draw(); });
        draw();
      } },
  ],
  pierw: [
    { html: `${bitSay('Pierwiastek to potęgowanie od tyłu. √49 pyta: jaka liczba do kwadratu daje 49? Odpowiedź: 7.')}
        <div class="card" style="text-align:center">${squareGrid(7, 'var(--lime)')}<p class="mute">Pole 49 kratek → bok = √49 = <b>7</b></p></div>` },
    { html: `<h2>Kwadraty do zapamiętania</h2><div class="sieve">${Array.from({ length: 20 }, (_, i) => `<span>${i + 1}²=${(i + 1) ** 2}</span>`).join('')}</div>
        ${rule('∛', `Pierwiastek sześcienny: ∛27 = 3, bo ${fmt('3^3 = 27')}. Z liczby ujemnej też się da: ∛(−8) = −2.`)}` },
    { html: `<h2>Szacowanie</h2>${card(`${bq('√50 = ?')}<p style="margin:0">7² = 49, 8² = 64. Skoro 49 < 50 < 64, to √50 leży między <b>7 i 8</b>, bardzo blisko 7.</p>`)}
        ${bitSay('Pierwiastek z liczby, która nie jest kwadratem, jest niewymierny. Ale zawsze możesz go oszacować!')}` },
  ],
  dzpierw: [
    { html: `<h2>Mnożenie pierwiastków</h2>${card(`${bq('√2 · √8 = √16 = 4')}${bq('√a · √b = √(a·b)')}`)}${bitSay('Uwaga: √9 + √16 = 3 + 4 = 7, a √25 = 5. Dodawania tak NIE połączysz!', 'warn')}` },
    { html: `<h2>Wyłączanie czynnika: po co i jak</h2>
        ${bitSay('Pierwiastek z iloczynu można rozbić: √(a · b) = √a · √b. Jeśli jedna część to <b>kwadrat</b>, jej pierwiastek „wychodzi” przed znak.')}
        <div class="sqlist">${[4, 9, 16, 25, 36, 49, 64, 81, 100].map(x => `<span>${x}</span>`).join('')}</div>
        <p class="mute" style="text-align:center;margin:4px 0 0">Kwadraty, których szukasz. Warto je znać na pamięć.</p>` },
    { html: `<h2>Krok po kroku</h2><p class="mute">Klikaj „Następny krok”. Tak samo grasz z Wyłącznikiem.</p>
        <div class="card"><div id="ex"></div><div class="row" style="justify-content:center"><button class="btn cyan" id="exn">Następny krok</button><button class="btn alt" id="exr">Inny przykład</button></div></div>`,
      init(el) {
        const ex = [[72, 36, 2], [50, 25, 2], [48, 16, 3], [200, 100, 2], [45, 9, 5], [98, 49, 2]];
        let e = 0, k = 0;
        const draw = () => {
          const [n, q, r] = ex[e], s = Math.sqrt(q);
          const parts = [
            `<div class="bigq">√${n} = ?</div>`,
            `<p><b>1.</b> Szukasz <b>największego</b> kwadratu, który dzieli ${n}. Sprawdzasz od największych: ${n} : ${q} = ${r}. Jest!</p>`,
            `<p><b>2.</b> Rozbijasz: <b>√${n} = √${q} · √${r}</b></p>`,
            `<p><b>3.</b> Liczysz to, co wychodzi: √${q} = ${s}.</p><div class="bigq" style="color:var(--lime)">√${n} = ${s}√${r}</div>`,
          ];
          $('#ex', el).innerHTML = parts.slice(0, k + 1).join('');
          $('#exn', el).style.display = k < 3 ? '' : 'none';
        };
        $('#exn', el).onclick = () => { sfx.tap(); k++; draw(); };
        $('#exr', el).onclick = () => { sfx.tap(); e = (e + 1) % ex.length; k = 0; draw(); };
        draw();
      } },
    { html: `<h2>Druga metoda: pary uciekają</h2><p class="mute">Rozłóż liczbę na czynniki pierwsze. Każda <b>para</b> takich samych liczb wychodzi spod pierwiastka jako jedna liczba. Samotne zostają w środku.</p>
        ${card(`<div class="bigq" style="font-size:24px">√72 = √(<span class="pair">2·2</span> · 2 · <span class="pair">3·3</span>)</div>
        <div class="bigq" style="font-size:24px">= 2 · 3 · √2 = <span style="color:var(--lime)">6√2</span></div>`)}` },
    { html: `<h2>Pułapki i w drugą stronę</h2><div class="stack">
        ${rule('✗', '√50 ≠ 25√2. Przed znak wychodzi <b>pierwiastek</b> z kwadratu (√25 = 5), a nie sam kwadrat.')}
        ${rule('½', '√72 = 2√18 jest prawdą, ale to nie koniec: w 18 siedzi jeszcze 9. Dlatego szukaj od razu <b>największego</b> kwadratu.')}
        ${rule('↩', 'W drugą stronę (wprowadzanie pod pierwiastek): 3√2 = √(9·2) = √18. Liczbę przed znakiem podnosisz do kwadratu.')}</div>
        ${bitSay('Wprowadzanie pomaga porównywać: 3√2 = √18, a 2√3 = √12. Więc 3√2 jest większe!')}` },
    { html: `<h2>Usuwanie niewymierności z mianownika</h2><p class="mute">Nie zostawiamy pierwiastka na dole ułamka. Mnożysz licznik i mianownik przez ten pierwiastek:</p>
        ${card(`<div class="bigq" style="font-size:24px">3 / √2 = (3 · √2) / (√2 · √2) = 3√2 / 2</div>`)}${bitSay('Działa, bo √2 · √2 = 2, czyli zwykła liczba.')}` },
  ],
  wymierny: [
    { html: `<h2>Pierwiastek to potęga</h2>${card(`${bq('√x = x^(1/2)')}${bq('∛x = x^(1/3)')}`)}
        <p class="mute">Sprawdź: ${fmt('(x^(1/2))^2 = x^1 = x')}, czyli dokładnie to, co robi pierwiastek.</p>` },
    { html: `<h2>Ułamek w wykładniku</h2>${rule('m/n', '<b>Mianownik</b> n mówi, jaki pierwiastek. <b>Licznik</b> m mówi, jaka potęga.')}
        ${card(`${bq('8^(2/3) = (∛8)^2 = 2^2 = 4')}${bq('27^(1/3) = ∛27 = 3')}`)}${bitSay('Najpierw pierwiastek, potem potęga. Wtedy liczby są małe i łatwe.')}` },
  ],
  log: [
    { html: `${bitSay('Logarytm to pytanie o wykładnik. log₂ 8 pyta: <b>do jakiej potęgi</b> podnieść 2, żeby dostać 8?')}
        <div class="card"><div id="lg"></div><div class="row" style="justify-content:center"><button class="btn alt" id="lgn">Pomnóż jeszcze raz przez 2</button><button class="btn alt" id="lgr">Od nowa</button></div></div>`,
      init(el) {
        let k = 1;
        const draw = () => { $('#lg', el).innerHTML = `<div class="bigq" style="font-size:22px">${Array(k).fill('2').join(' · ')} = ${2 ** k}</div><div class="bigq">log₂ ${2 ** k} = <span style="color:var(--lime)">${k}</span></div><p class="mute" style="text-align:center;margin:0">Logarytm liczy, ile razy mnożysz przez podstawę.</p>`; };
        $('#lgn', el).onclick = () => { sfx.tap(); k = Math.min(10, k + 1); draw(); };
        $('#lgr', el).onclick = () => { sfx.tap(); k = 1; draw(); };
        draw();
      } },
    { html: `<h2>Ważne przypadki</h2><div class="stack">
        ${rule('log 1', 'log<sub>a</sub> 1 = 0, bo każda liczba do potęgi 0 daje 1.')}
        ${rule('log a', 'log<sub>a</sub> a = 1.')}
        ${rule('1/…', `log₂ ${fmt('1/8')} = −3, bo ${fmt('2^−3 = 1/8')}.`)}
        ${rule('log', 'Sam „log” (bez podstawy) to log₁₀: log 1000 = 3.')}</div>` },
    { html: `<h2>Własności logarytmów</h2><div class="stack">
        ${rule('+', 'log(a) + log(b) = log(a · b): log₂ 4 + log₂ 8 = log₂ 32 = 5')}
        ${rule('−', 'log(a) − log(b) = log(a : b)')}
        ${rule('ⁿ', `log(a^n) = n · log(a): log₂ ${fmt('8^2')} = 2 · 3 = 6`)}</div>
        ${bitSay('Dlatego trzęsienie o 2 stopnie silniejsze w skali Richtera jest około 100 razy silniejsze. Skala logarytmiczna!')}` },
  ],
};
