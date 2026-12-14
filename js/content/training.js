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
    { html: `<h2>NWD i NWW</h2><p class="mute"><b>NWD</b>: największy wspólny dzielnik. NWD(12, 18) = 6, bo 6 dzieli obie liczby.<br><b>NWW</b>: najmniejsza wspólna wielokrotność, czyli pierwszy moment, gdy dwa rytmy się spotkają.</p>
        <div class="card">${rhythm(4, 6, 26)}<p class="mute" style="text-align:center;margin:6px 0 0">Co 4 i co 6: spotkanie w 12 i 24. NWW(4, 6) = <b style="color:var(--lime)">12</b>.</p></div>` },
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
    { html: `<h2>Ułamki dziesiętne</h2><p class="mute">To ułamki o mianowniku 10, 100, 1000 zapisane z przecinkiem.</p>
        <div class="stack">${[['1/2', '0,5'], ['1/4', '0,25'], ['3/4', '0,75'], ['1/5', '0,2'], ['1/10', '0,1']].map(([a, b]) => `<div class="rule"><div class="k">${fmt(a)}</div><div class="bigq" style="font-size:24px;margin:0">= ${b}</div></div>`).join('')}</div>
        ${bitSay('Dodając ułamki dziesiętne pisemnie, ustaw przecinek pod przecinkiem.')}` },
    { html: `<h2>Działania na ułamkach</h2><div class="stack">
        <div class="rule"><div class="k">+</div><div>Ten sam mianownik: dodaj liczniki. ${fmt('2/7 + 3/7 = 5/7')}</div></div>
        <div class="rule"><div class="k">≠</div><div>Różne mianowniki: najpierw wspólny. ${fmt('1/2 + 1/4 = 2/4 + 1/4 = 3/4')}</div></div>
        <div class="rule"><div class="k">z</div><div>${fmt('3/4')} z 20: 20 : 4 = 5, potem 5 × 3 = 15</div></div></div>` },
  ],
};
