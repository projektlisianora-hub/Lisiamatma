// Treningi (wyjaśnienia z interakcją) dla lekcji krainy Neon City.
import { $, $$, bitSay } from '../ui.js';
import { fmt, dotArray, placeValue, numberLine, fracBar, fracPie, areaModel, rhythm, spaced, signed } from '../visuals.js';
import { addTask, subTask, mulTask, divTask } from '../engine/column.js';
import { sfx } from '../sound.js';

// Działanie pisemne pokazywane krok po kroku
function colDemo(el, make) {
  let t = make(), k = 0;
  const draw = () => {
    const s = t.steps[k];
    el.innerHTML = `<div class="demo">${t.visual(k)}
      <p class="dnote">${s ? fmt(s.hint) : 'Gotowe! Tak samo zrobisz to w walce.'}</p>
      <div class="row" style="justify-content:center">${s
        ? `<button class="btn cyan" data-a="n">Wpisz cyfrę</button>`
        : `<button class="btn alt" data-a="r">Nowy przykład</button>`}</div></div>`;
    $$('button', el).forEach(b => b.onclick = () => { sfx.tap(); if (b.dataset.a === 'r') { t = make(); k = 0; } else k++; draw(); });
  };
  draw();
}

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

export const TRAININGS = {
  // ------------------------------------------------------------
  liczby: [
    { html: `${bitSay('Liczby w Neon City to kody. Każda cyfra ma swoje <b>miejsce</b>, a miejsce decyduje, ile jest warta.')}
        <div class="card"><p class="mute" style="margin:0 0 8px">Kliknij cyfrę, by zobaczyć jej wartość.</p><div id="pv"></div><div id="pvo" class="bigq" style="font-size:22px"></div></div>`,
      init(el) {
        const n = 4572;
        const draw = (hl) => {
          $('#pv', el).innerHTML = placeValue(n, hl);
          $$('.pv', el).forEach((c, i, all) => c.onclick = () => {
            const pos = all.length - 1 - i, d = +String(n)[i];
            sfx.tap(); draw(pos);
            $('#pvo', el).innerHTML = `${d} na miejscu ${['jedności', 'dziesiątek', 'setek', 'tysięcy'][pos]} = <b style="color:var(--pink)">${spaced(d * 10 ** pos)}</b>`;
          });
        };
        draw(-1);
      } },
    { html: `<h2>Rozkład liczby</h2><p class="mute">Każdą liczbę można rozebrać na części. Zero trzyma puste miejsce!</p>
        <div class="card stack"><div class="bigq">4572 = 4000 + 500 + 70 + 2</div><div class="bigq">4072 = 4000 + 70 + 2</div></div>
        ${bitSay('Bez zera 4072 zmieniłoby się w 472. Zero to strażnik miejsca.')}` },
    { html: `<h2>Zaokrąglanie</h2><p class="mute">Patrzysz na cyfrę <b>zaraz za</b> miejscem, do którego zaokrąglasz: 0–4 w dół, 5–9 w górę.</p>
        <div class="card"><div class="bigq">4572</div><div class="row" style="justify-content:center" id="rb">
        <button class="btn alt" data-p="1">do dziesiątek</button><button class="btn alt" data-p="2">do setek</button><button class="btn alt" data-p="3">do tysięcy</button></div><div id="ro" class="bigq" style="font-size:22px"></div></div>`,
      init(el) {
        $$('#rb button', el).forEach(b => b.onclick = () => {
          const p = +b.dataset.p, u = 10 ** p, n = 4572, r = Math.round(n / u) * u, d = String(n)[4 - p];
          sfx.tap();
          $('#ro', el).innerHTML = `Cyfra za miejscem: <b>${d}</b> → ${+d >= 5 ? 'w górę' : 'w dół'} → <b style="color:var(--lime)">${spaced(r)}</b>`;
        });
      } },
  ],
  // ------------------------------------------------------------
  tabliczka: [
    { html: `${bitSay('Mnożenie to <b>prostokąt</b>. 3 × 4 to 3 rzędy po 4 kropki. Pobaw się!')}
        <div class="card"><div class="steppers"><div class="stp"><button data-d="r-" aria-label="mniej rzędów">−</button><b>rzędy</b><button data-d="r+" aria-label="więcej rzędów">+</button></div>
        <div class="stp"><button data-d="c-" aria-label="mniej kolumn">−</button><b>kolumny</b><button data-d="c+" aria-label="więcej kolumn">+</button></div></div><div id="da" style="text-align:center"></div></div>`,
      init(el) {
        let r = 3, c = 4;
        const draw = () => { $('#da', el).innerHTML = `<div class="bigq">${r} × ${c} = <b style="color:var(--lime)">${r * c}</b></div>${dotArray(r, c)}`; };
        $$('[data-d]', el).forEach(b => b.onclick = () => {
          const d = b.dataset.d; sfx.tap();
          if (d === 'r+') r = Math.min(9, r + 1); if (d === 'r-') r = Math.max(1, r - 1);
          if (d === 'c+') c = Math.min(10, c + 1); if (d === 'c-') c = Math.max(1, c - 1);
          draw();
        });
        draw();
      } },
    { html: `<h2>Połowa roboty z głowy</h2><p class="mute">Obróć prostokąt: 3 × 7 to to samo co 7 × 3. Gdy znasz jedno, znasz oba, więc do nauki zostaje o połowę mniej faktów.</p>
        <div class="card" style="text-align:center">${dotArray(3, 7)}${dotArray(7, 3)}</div>` },
    { html: `<h2>Sztuczki łowcy</h2><div class="stack">
        <div class="rule"><div class="k">×2</div><div>Podwój: 7 × 2 = 7 + 7 = 14</div></div>
        <div class="rule"><div class="k">×4</div><div>Podwój dwa razy: 6 → 12 → 24</div></div>
        <div class="rule"><div class="k">×8</div><div>Podwój trzy razy: 7 → 14 → 28 → 56</div></div>
        <div class="rule"><div class="k">×5</div><div>Połowa z razy 10: 8 × 5 = 80 : 2 = 40</div></div>
        <div class="rule"><div class="k">×9</div><div>Razy 10 minus raz: 7 × 9 = 70 − 7 = 63</div></div>
        <div class="rule"><div class="k">×6</div><div>Razy 5 plus raz: 8 × 6 = 40 + 8 = 48</div></div>
        <div class="rule"><div class="k">×7</div><div>Razy 5 plus razy 2: 7 × 7 = 35 + 14 = 49</div></div></div>` },
    { html: `<h2>Tablica mocy</h2><p class="mute">Kliknij pole, by zobaczyć wynik. Świecące przekątne to kwadraty: 1, 4, 9, 16…</p><div id="tt"></div><div id="tto" class="bigq" style="font-size:22px">&nbsp;</div>`,
      init(el) {
        let h = '<div class="tt">';
        for (let r = 0; r <= 10; r++) for (let c = 0; c <= 10; c++) {
          if (!r && !c) h += '<span class="th">×</span>';
          else if (!r || !c) h += `<span class="th">${r || c}</span>`;
          else h += `<button data-r="${r}" data-c="${c}" class="${r === c ? 'sq' : ''}" aria-label="${r} razy ${c}"></button>`;
        }
        $('#tt', el).innerHTML = h + '</div>';
        $$('#tt button', el).forEach(b => b.onclick = () => {
          const r = +b.dataset.r, c = +b.dataset.c; sfx.tap();
          $$('#tt button', el).forEach(x => x.classList.toggle('on', +x.dataset.r === r || +x.dataset.c === c));
          b.textContent = r * c;
          $('#tto', el).innerHTML = `${r} × ${c} = <b style="color:var(--lime)">${r * c}</b>`;
        });
      } },
  ],
  // ------------------------------------------------------------
  reszta: [
    { html: `${bitSay('Nie każde dzielenie wychodzi „równo”. Gdy coś zostaje, to jest <b>reszta</b>. Podziel cukierki na równe grupy i zobacz, ile zostaje.')}
        <div class="card"><div class="steppers"><div class="stp"><button data-d="n-" aria-label="mniej cukierków">−</button><b>cukierki</b><button data-d="n+" aria-label="więcej cukierków">+</button></div>
        <div class="stp"><button data-d="d-" aria-label="mniejsze grupy">−</button><b>w grupie</b><button data-d="d+" aria-label="większe grupy">+</button></div></div>
        <div id="rv"></div></div>`,
      init(el) {
        let n = 17, d = 5;
        const draw = () => {
          const q = Math.floor(n / d), r = n % d;
          $('#rv', el).innerHTML = `<div class="dotgrp">${Array.from({ length: q }, () => `<span class="grp">${'<i></i>'.repeat(d)}</span>`).join('')}${r ? `<span class="grp rest">${'<i></i>'.repeat(r)}</span>` : ''}</div>
            <div class="bigq">${n} : ${d} = ${q}${r ? ` <span style="color:var(--pink)">r. ${r}</span>` : ''}</div>
            <p class="mute" style="text-align:center;margin:0">${q} pełnych grup po ${d}${r ? `, a <b style="color:var(--pink)">${r}</b> zostaje (to za mało na kolejną grupę)` : ', nic nie zostaje'}.</p>`;
        };
        $$('[data-d]', el).forEach(b => b.onclick = () => {
          const k = b.dataset.d; sfx.tap();
          if (k === 'n+') n = Math.min(40, n + 1); if (k === 'n-') n = Math.max(1, n - 1);
          if (k === 'd+') d = Math.min(9, d + 1); if (k === 'd-') d = Math.max(2, d - 1);
          draw();
        });
        draw();
      } },
    { html: `<h2>Zapis i sprawdzenie</h2><div class="card stack"><div class="bigq">17 : 5 = 3 r. 2</div>
        <p class="mute" style="margin:0;text-align:center">Czytamy: „17 podzielić przez 5 to 3, reszty 2”.</p></div>
        <div class="stack"><div class="rule"><div class="k">1</div><div>Szukasz największej liczby z tabliczki dzielnika, która nie przekracza dzielnej: 5 · 3 = 15 (bo 5 · 4 = 20 to za dużo).</div></div>
        <div class="rule"><div class="k">2</div><div>Odejmujesz: 17 − 15 = <b>2</b>. To reszta.</div></div>
        <div class="rule"><div class="k">✓</div><div>Sprawdzenie: 5 · 3 + 2 = 17.</div></div></div>
        ${bitSay('Złota zasada: reszta jest zawsze <b>mniejsza od dzielnika</b>. Jeśli wyszła większa, to znaczy, że zmieściłaby się jeszcze jedna grupa.', 'warn')}` },
    { html: `<h2>Reszta w życiu: w górę czy w dół?</h2><div class="stack">
        <div class="rule"><div class="k">↑</div><div><b>27 osób, auto mieści 4.</b> 27 : 4 = 6 r. 3. Te 3 osoby też muszą jechać, więc potrzeba <b>7 aut</b>.</div></div>
        <div class="rule"><div class="k">↓</div><div><b>40 cukierków, paczki po 6.</b> 40 : 6 = 6 r. 4. Pełnych paczek jest <b>6</b>, a 4 cukierki zostają.</div></div></div>
        ${bitSay('Zawsze zastanów się, o co pyta zadanie: o pełne grupy czy o miejsce dla wszystkich?')}` },
  ],
  // ------------------------------------------------------------
  prawa: [
    { html: `${bitSay('Trzy prawa działań to Twoje <b>kody do liczenia w pamięci</b>. Zawodowcy używają ich cały czas.')}
        <h2>Przemienność</h2><p class="mute">Kolejność składników i czynników nie zmienia wyniku.</p>
        <div class="card stack"><div class="bigq">8 + 5 = 5 + 8</div><div class="bigq">4 × 9 = 9 × 4</div></div>
        ${bitSay('Uwaga: przy odejmowaniu i dzieleniu to NIE działa! 8 − 5 ≠ 5 − 8.', 'warn')}` },
    { html: `<h2>Łączność: szukaj par</h2><p class="mute">Możesz łączyć liczby w dowolne pary. Szukaj takich, które dają 10, 100 albo 1000.</p>
        <div class="card stack"><div class="bigq">25 × 7 × 4 = <span style="color:var(--pink)">(25 × 4)</span> × 7 = 700</div>
        <div class="bigq">37 + 18 + 63 = <span style="color:var(--pink)">(37 + 63)</span> + 18 = 118</div></div>` },
    { html: `<h2>Rozdzielność: rozbij i rządź</h2><p class="mute">Trudne mnożenie rozbijasz na dwa łatwe. Zmieniaj liczby i patrz na prostokąt.</p>
        <div class="card"><div class="row" style="justify-content:center"><button class="btn alt" data-d="a">inna liczba</button><button class="btn alt" data-d="n">inny czynnik</button></div><div id="am"></div></div>`,
      init(el) {
        let a = 7, n = 13;
        const draw = () => {
          const t = Math.floor(n / 10) * 10, u = n - t;
          $('#am', el).innerHTML = `${areaModel(a, t, u)}<div class="bigq" style="font-size:22px">${a} × ${n} = ${a} × ${t} + ${a} × ${u} = ${a * t} + ${a * u} = <b style="color:var(--lime)">${a * n}</b></div>`;
        };
        $$('[data-d]', el).forEach(b => b.onclick = () => { sfx.tap(); if (b.dataset.d === 'a') a = rnd(3, 9); else n = rnd(11, 39); if (n % 10 === 0) n++; draw(); });
        draw();
      } },
  ],
  // ------------------------------------------------------------
  pisemne: [
    { html: `${bitSay('Gdy liczby są za duże na liczenie w pamięci, piszemy je <b>w słupku</b>: cyfra pod cyfrą, jedności pod jednościami. Liczymy od prawej.')}
        <h2>Dodawanie</h2><div id="c1"></div>`, init(el) { colDemo($('#c1', el), () => addTask(rnd(300, 899), rnd(150, 799))); } },
    { html: `<h2>Odejmowanie z pożyczaniem</h2><p class="mute">Gdy górna cyfra jest za mała, pożyczasz 10 od sąsiada z lewej (sąsiad traci 1).</p><div id="c2"></div>`,
      init(el) { colDemo($('#c2', el), () => subTask(rnd(500, 999), rnd(120, 480))); } },
    { html: `<h2>Mnożenie przez jedną cyfrę</h2><p class="mute">Mnożysz każdą cyfrę od prawej i dodajesz to, co przeniesione.</p><div id="c3"></div>`,
      init(el) { colDemo($('#c3', el), () => mulTask(rnd(120, 899), rnd(3, 9))); } },
    { html: `<h2>Dzielenie pisemne</h2><p class="mute">Bierzesz tyle cyfr od lewej, by dzielnik się zmieścił. Pytasz: ile razy? Reszta idzie dalej z kolejną cyfrą.</p><div id="c4"></div>`,
      init(el) { colDemo($('#c4', el), () => { const d = rnd(3, 7); return divTask(d * rnd(110, 299), d); }); } },
  ],
  // ------------------------------------------------------------
  podzielnosc: [
    { html: `${bitSay('Cechy podzielności to <b>skanery</b>: od razu wiesz, czy liczba się dzieli, bez dzielenia.')}
        <div class="stack">
        <div class="rule"><div class="k">2</div><div>ostatnia cyfra parzysta: 0, 2, 4, 6, 8</div></div>
        <div class="rule"><div class="k">5</div><div>na końcu 0 lub 5</div></div>
        <div class="rule"><div class="k">10</div><div>na końcu 0</div></div>
        <div class="rule"><div class="k">3</div><div>suma cyfr dzieli się przez 3 (471: 4+7+1 = 12 ✓)</div></div>
        <div class="rule"><div class="k">9</div><div>suma cyfr dzieli się przez 9</div></div>
        <div class="rule"><div class="k">4</div><div>dwie ostatnie cyfry tworzą liczbę podzielną przez 4</div></div></div>` },
    { html: `<h2>Liczby pierwsze: sito</h2><p class="mute">Liczba pierwsza dzieli się tylko przez 1 i przez siebie. Skreślaj wielokrotności. To, co zostanie, to liczby pierwsze.</p>
        <div class="row" style="justify-content:center" id="sv">${[2, 3, 5, 7].map(p => `<button class="btn alt" data-p="${p}">skreśl ×${p}</button>`).join('')}</div><div id="sg"></div>`,
      init(el) {
        const out = new Set([1]);
        const draw = () => {
          $('#sg', el).innerHTML = `<div class="sieve">${Array.from({ length: 50 }, (_, i) => i + 1).map(n => `<span class="${out.has(n) ? 'x' : ''}">${n}</span>`).join('')}</div>`;
        };
        $$('#sv button', el).forEach(b => b.onclick = () => {
          const p = +b.dataset.p; sfx.tap(); for (let n = 2 * p; n <= 50; n += p) out.add(n); b.disabled = true; draw();
        });
        draw();
      } },
    { html: `<h2>NWD: dzielimy na równe paczki</h2>
        ${bitSay('Masz <b>12 cukierków</b> i <b>18 żelków</b>. Chcesz zrobić jak najwięcej <b>takich samych paczek</b>, bez resztek. Ile paczek?')}
        <div class="card"><div id="nwd"></div><div class="row" style="justify-content:center"><button class="btn alt" id="nwdn">Inny przykład</button></div></div>`,
      init(el) {
        const pairs = [[12, 18], [8, 12], [15, 25], [16, 24], [9, 21], [20, 30]];
        let k = 0;
        const divs = n => Array.from({ length: n }, (_, i) => i + 1).filter(d => n % d === 0);
        const draw = () => {
          const [a, b] = pairs[k], da = divs(a), db = divs(b), common = da.filter(d => db.includes(d)), g = Math.max(...common);
          const list = (n, ds) => `<div class="lst"><b>${n}</b> dzieli się przez: ${ds.map(d => `<span class="${d === g ? 'top' : common.includes(d) ? 'com' : ''}">${d}</span>`).join('')}</div>`;
          $('#nwd', el).innerHTML = `${list(a, da)}${list(b, db)}
            <p class="mute" style="margin:8px 0 0">Wspólne dzielniki są podświetlone. Największy z nich to <b style="color:var(--lime)">NWD(${a}, ${b}) = ${g}</b>.</p>
            <p class="mute" style="margin:4px 0 0">Czyli ${g} paczek: w każdej ${a / g} i ${b / g}.</p>`;
        };
        $('#nwdn', el).onclick = () => { sfx.tap(); k = (k + 1) % pairs.length; draw(); };
        draw();
      } },
    { html: `<h2>NWW: kiedy się spotkają?</h2>
        ${bitSay('Autobus odjeżdża <b>co 4 minuty</b>, tramwaj <b>co 6 minut</b>. Właśnie odjechały razem. Za ile minut znów odjadą razem?')}
        <div class="card"><div id="nww"></div><div class="row" style="justify-content:center"><button class="btn alt" id="nwwn">Inny przykład</button></div></div>`,
      init(el) {
        const pairs = [[4, 6], [3, 5], [6, 8], [4, 10], [6, 9], [5, 10]];
        let k = 0;
        const draw = () => {
          const [a, b] = pairs[k], L = a * b / ((x, y) => { while (y) [x, y] = [y, x % y]; return x; })(a, b);
          const mul = n => Array.from({ length: L / n + 1 }, (_, i) => n * (i + 1));
          const list = (n) => `<div class="lst"><b>co ${n}:</b> ${mul(n).map(v => `<span class="${v === L ? 'top' : ''}">${v}</span>`).join('')}</div>`;
          $('#nww', el).innerHTML = `${list(a)}${list(b)}${rhythm(a, b, Math.min(40, L + Math.min(a, b)))}
            <p class="mute" style="margin:6px 0 0">Wypisz kolejne wielokrotności obu liczb. Pierwsza wspólna to <b style="color:var(--lime)">NWW(${a}, ${b}) = ${L}</b>.</p>`;
        };
        $('#nwwn', el).onclick = () => { sfx.tap(); k = (k + 1) % pairs.length; draw(); };
        draw();
      } },
    { html: `<h2>Jak nie pomylić?</h2><div class="stack">
        <div class="rule"><div class="k">NWD</div><div><b>D jak dzielimy.</b> Szukasz największej liczby, przez którą <b>obie</b> się dzielą. Wynik jest <b>mniejszy</b> lub równy obu liczbom.</div></div>
        <div class="rule"><div class="k">NWW</div><div><b>W jak wielokrotność.</b> Szukasz najmniejszej liczby, do której <b>obie</b> „doskakują”. Wynik jest <b>większy</b> lub równy obu liczbom.</div></div></div>
        ${bitSay('Szybki test: NWD(6, 9) = 3, bo 3 dzieli 6 i 9. NWW(6, 9) = 18, bo 18 to pierwsza liczba z obu list.')}` },
  ],
  // ------------------------------------------------------------
  ujemne: [
    { html: `${bitSay('Poniżej zera też są liczby! Jak temperatura zimą: −5° to 5 stopni <b>poniżej</b> zera.')}
        <div class="card"><div id="nl"></div><div class="row" style="justify-content:center">
        <button class="btn alt" data-m="-3">− 3</button><button class="btn alt" data-m="-1">− 1</button><button class="btn alt" data-m="1">+ 1</button><button class="btn alt" data-m="3">+ 3</button></div>
        <div id="nlo" class="bigq" style="font-size:22px"></div></div>`,
      init(el) {
        let x = 2;
        const draw = (from) => { $('#nl', el).innerHTML = numberLine(-10, 10, from ?? x, from == null ? null : x); $('#nlo', el).innerHTML = `Jesteś w <b style="color:var(--cyan)">${signed(x)}</b>`; };
        $$('[data-m]', el).forEach(b => b.onclick = () => { const f = x; x = Math.max(-10, Math.min(10, x + +b.dataset.m)); sfx.tap(); draw(f); });
        draw();
      } },
    { html: `<h2>Dodawanie i odejmowanie</h2><div class="stack">
        <div class="rule"><div class="k">+</div><div>dodajesz → idziesz w <b>prawo</b>: −3 + 5 = 2</div></div>
        <div class="rule"><div class="k">−</div><div>odejmujesz → idziesz w <b>lewo</b>: 2 − 6 = −4</div></div>
        <div class="rule"><div class="k">−(−)</div><div>odjąć minus = dodać: 3 − (−4) = 3 + 4 = 7</div></div></div>
        ${numberLine(-6, 6, -3, 2)}` },
    { html: `<h2>Mnożenie i dzielenie: znaki</h2><div class="stack">
        <div class="rule"><div class="k">+ +</div><div>wynik <b>dodatni</b>: 3 × 4 = 12</div></div>
        <div class="rule"><div class="k">− −</div><div>wynik <b>dodatni</b>: (−3) × (−4) = 12</div></div>
        <div class="rule"><div class="k">+ −</div><div>wynik <b>ujemny</b>: 3 × (−4) = −12</div></div></div>
        ${bitSay('Krótko: takie same znaki dają plus, różne znaki dają minus.')}` },
  ],
  // ------------------------------------------------------------
  ulamki: [
    { html: `${bitSay('Ułamek to <b>kawałek całości</b>. Dół (mianownik): na ile równych części dzielisz. Góra (licznik): ile części bierzesz.')}
        <div class="card"><div id="fb" style="text-align:center"></div><div class="steppers"><div class="stp"><button data-f="k-" aria-label="mniej zamalowanych">−</button><b>zamalowane</b><button data-f="k+" aria-label="więcej zamalowanych">+</button></div>
        <div class="stp"><button data-f="n-" aria-label="mniej części">−</button><b>części</b><button data-f="n+" aria-label="więcej części">+</button></div></div></div>`,
      init(el) {
        let k = 3, n = 8;
        const draw = () => { $('#fb', el).innerHTML = `<div class="bigq">${fmt(`${k}/${n}`)}</div>${fracBar(k, n)}${fracPie(k, n)}`; };
        $$('[data-f]', el).forEach(b => b.onclick = () => {
          const f = b.dataset.f; sfx.tap();
          if (f === 'k+') k = Math.min(n, k + 1); if (f === 'k-') k = Math.max(0, k - 1);
          if (f === 'n+') n = Math.min(12, n + 1); if (f === 'n-') { n = Math.max(1, n - 1); k = Math.min(k, n); }
          draw();
        });
        draw();
      } },
    { html: `<h2>Te same kawałki, inne nazwy</h2><p class="mute">Zobacz: zamalowana jest zawsze połowa. Rozszerzanie i skracanie to mnożenie lub dzielenie licznika i mianownika <b>przez to samo</b>.</p>
        <div class="card stack" style="text-align:center"><div class="bigq">${fmt('1/2 = 2/4 = 4/8')}</div>${fracBar(1, 2)}${fracBar(2, 4, 'var(--cyan)')}${fracBar(4, 8, 'var(--lime)')}</div>
        ${bitSay(`Skracanie: ${fmt('6/8')} → dzielisz oba przez 2 → ${fmt('3/4')}.`)}` },
    { html: `<h2>Wspólny mianownik: po co?</h2>
        ${bitSay('Ile to ½ + ⅓? Nie da się dodać połówki do trzeciej części tak po prostu: <b>kawałki mają różne rozmiary</b>. Najpierw trzeba je pokroić na takie same.')}
        <div class="card" style="text-align:center"><div id="cm"></div><button class="btn cyan" id="cmb">Pokrój na takie same kawałki</button></div>`,
      init(el) {
        let cut = false;
        const draw = () => {
          $('#cm', el).innerHTML = cut
            ? `<div class="bigq">${fmt('3/6 + 2/6 = 5/6')}</div>${fracBar(3, 6)}${fracBar(2, 6, 'var(--cyan)')}<p class="mute">Teraz oba paski mają <b>6 równych części</b>. Dodajemy kawałki: 3 + 2 = 5 szóstych.</p>`
            : `<div class="bigq">${fmt('1/2 + 1/3 = ?')}</div>${fracBar(1, 2)}${fracBar(1, 3, 'var(--cyan)')}<p class="mute">Różowy kawałek jest większy od niebieskiego. Nie da się ich po prostu policzyć razem.</p>`;
          $('#cmb', el).textContent = cut ? 'Pokaż jeszcze raz' : 'Pokrój na takie same kawałki';
        };
        $('#cmb', el).onclick = () => { sfx.tap(); cut = !cut; draw(); };
        draw();
      } },
    { html: `<h2>Wspólny mianownik w 3 krokach</h2><p class="mute">Klikaj „Następny krok”. Na tych samych krokach opiera się walka z Mianowcem.</p>
        <div class="card"><div id="cs"></div><div class="row" style="justify-content:center"><button class="btn cyan" id="csn">Następny krok</button><button class="btn alt" id="csr">Inny przykład</button></div></div>`,
      init(el) {
        const ex = [[1, 4, 1, 6], [2, 3, 1, 4], [1, 6, 3, 8], [3, 4, 2, 5], [5, 6, 1, 9]];
        let e = 0, k = 0;
        const g = (x, y) => { while (y) [x, y] = [y, x % y]; return x; };
        const draw = () => {
          const [a, b, c, d] = ex[e], L = b * d / g(b, d), m1 = L / b, m2 = L / d;
          const mb = Array.from({ length: L / b }, (_, i) => b * (i + 1)), md = Array.from({ length: L / d }, (_, i) => d * (i + 1));
          const parts = [
            `<div class="bigq">${fmt(`${a}/${b} + ${c}/${d}`)}</div>`,
            `<p><b>Krok 1. Wspólny mianownik.</b> Wypisz wielokrotności obu mianowników i znajdź pierwszą wspólną:</p>
             <div class="lst"><b>${b}:</b> ${mb.map(v => `<span class="${v === L ? 'top' : ''}">${v}</span>`).join('')}</div>
             <div class="lst"><b>${d}:</b> ${md.map(v => `<span class="${v === L ? 'top' : ''}">${v}</span>`).join('')}</div>`,
            `<p><b>Krok 2. Przez ile mnożę?</b> ${L} : ${b} = <b>${m1}</b> oraz ${L} : ${d} = <b>${m2}</b>. Licznik mnożę przez <b>to samo</b> co mianownik:</p>
             <div class="bigq" style="font-size:24px">${fmt(`${a}/${b} = ${a * m1}/${L}`)} &nbsp; ${fmt(`${c}/${d} = ${c * m2}/${L}`)}</div>`,
            `<p><b>Krok 3. Licz na licznikach.</b> Mianownik zostaje bez zmian:</p>
             <div class="bigq" style="font-size:26px">${fmt(`${a * m1}/${L} + ${c * m2}/${L} = ${a * m1 + c * m2}/${L}`)}</div>`,
          ];
          $('#cs', el).innerHTML = parts.slice(0, k + 1).join('');
          $('#csn', el).style.display = k < 3 ? '' : 'none';
        };
        $('#csn', el).onclick = () => { sfx.tap(); k = Math.min(3, k + 1); draw(); };
        $('#csr', el).onclick = () => { sfx.tap(); e = (e + 1) % ex.length; k = 0; draw(); };
        draw();
      } },
    { html: `<h2>Odejmowanie ułamków</h2><p class="mute">Dokładnie tak samo jak dodawanie: wspólny mianownik, a potem odejmujesz liczniki.</p>
        <div class="card stack">
          <div class="bigq" style="font-size:26px">${fmt('3/4 − 1/3')}</div>
          <p style="margin:0">Wspólny mianownik: 4: 4, 8, <b>12</b> · 3: 3, 6, 9, <b>12</b></p>
          <div class="bigq" style="font-size:26px">${fmt('9/12 − 4/12 = 5/12')}</div>
          ${fracBar(9, 12)}${fracBar(4, 12, 'var(--cyan)')}
        </div>
        ${bitSay('Najczęstszy błąd: odejmowanie mianowników. 3/4 − 1/3 to <b>nie</b> 2/1! Mianownik to tylko „rozmiar kawałka”.', 'warn')}` },
    { html: `<h2>Mnożenie ułamków</h2><p class="mute">Tu jest najprościej: <b>licznik × licznik</b> i <b>mianownik × mianownik</b>. Wspólny mianownik nie jest potrzebny.</p>
        <div class="card stack"><div class="bigq" style="font-size:26px">${fmt('1/2 × 3/4 = 3/8')}</div>
        ${fracBar(3, 4)}${fracBar(3, 8, 'var(--cyan)')}
        <p class="mute" style="margin:0">„Połowa z trzech czwartych”: weź 3 kawałki z 4, a potem połowę z nich. Wychodzą 3 kawałki z 8.</p></div>` },
    { html: `<h2>Dzielenie ułamków</h2><p class="mute">Pytanie: <b>ile razy</b> jeden mieści się w drugim? Ile ćwiartek pizzy jest w 2 pizzach? Osiem!</p>
        <div class="card stack"><div class="bigq" style="font-size:26px">2 : ${fmt('1/4')} = 2 × ${fmt('4/1')} = 8</div>${fracBar(4, 4)}${fracBar(4, 4, 'var(--cyan)')}</div>
        <div class="rule"><div class="k">⇅</div><div><b>Sposób:</b> odwróć drugi ułamek „do góry nogami” i pomnóż. ${fmt('3/4 : 1/2 = 3/4 × 2/1 = 6/4')}</div></div>` },
    { html: `<h2>Na dziesiętny, sposób 1: rozszerz</h2><p class="mute">Rozszerz ułamek do mianownika <b>10, 100 lub 1000</b>. Ile zer w mianowniku, tyle cyfr po przecinku. Wybierz ułamek:</p>
        <div class="row" style="justify-content:center" id="dsel">${['1/2', '3/4', '2/5', '7/20', '3/8'].map(f => `<button class="btn alt" data-f="${f}">${fmt(f)}</button>`).join('')}</div>
        <div class="card" id="dout" style="margin-top:10px"></div>`,
      init(el) {
        const show = f => {
          const [a, b] = f.split('/').map(Number), D = [10, 100, 1000].find(x => x % b === 0), m = D / b;
          $('#dout', el).innerHTML = `<div class="bigq" style="font-size:26px">${fmt(`${a}/${b} = ${a * m}/${D}`)} = <span style="color:var(--lime)">${String(a / b).replace('.', ',')}</span></div>
            <p class="mute" style="margin:0">${D} : ${b} = ${m}, więc licznik i mianownik mnożę przez ${m}. Mianownik ${D} → ${String(D).length - 1} ${D === 10 ? 'cyfra' : 'cyfry'} po przecinku.</p>`;
        };
        $$('#dsel button', el).forEach(b => b.onclick = () => { sfx.tap(); show(b.dataset.f); });
        show('3/4');
      } },
    { html: `<h2>Na dziesiętny, sposób 2: podziel</h2><p class="mute">Kreska ułamkowa to znak dzielenia! ${fmt('3/8')} to po prostu 3 : 8.</p>
        <div class="card stack"><div class="bigq" style="font-size:24px">3 : 8 = 0,375</div>
        <p class="mute" style="margin:0">3 nie dzieli się przez 8, więc piszesz <b>0,</b> i dopisujesz zero: 30 : 8 = 3 (reszta 6) → 60 : 8 = 7 (reszta 4) → 40 : 8 = 5. Wynik: <b>0,375</b>.</p></div>
        ${bitSay('Sposób 1 jest szybszy, gdy mianownik to 2, 4, 5, 8, 10, 20, 25 lub 50. Sposób 2 działa zawsze, np. ⅓ = 0,333…')}` },
    { html: `<h2>Ściąga łowcy ułamków</h2><div class="stack">
        <div class="rule"><div class="k">+ −</div><div>Najpierw <b>wspólny mianownik</b>, potem działanie na licznikach. ${fmt('1/2 + 1/4 = 2/4 + 1/4 = 3/4')}</div></div>
        <div class="rule"><div class="k">×</div><div>Licznik × licznik, mianownik × mianownik. ${fmt('2/3 × 1/5 = 2/15')}</div></div>
        <div class="rule"><div class="k">:</div><div>Odwróć drugi i pomnóż. ${fmt('1/2 : 1/4 = 1/2 × 4/1 = 4/2 = 2')}</div></div>
        <div class="rule"><div class="k">z</div><div>${fmt('3/4')} z 20: 20 : 4 = 5, potem 5 × 3 = 15</div></div>
        <div class="rule"><div class="k">0,</div><div>Rozszerz do 10/100/1000 albo podziel licznik przez mianownik.</div></div></div>` },
  ],
};
