// Treningi: Obserwatorium Kątów (trygonometria). Obrazek + krótki tekst + przykład krok po kroku.
import { $, $$, bitSay } from '../ui.js';
import { fmt } from '../visuals.js';
import { sfx } from '../sound.js';
import { plot, slider, bindSliders, C } from '../plot.js';
import { triSVG, unitCircle } from '../engine/tasks5.js';

const card = html => `<div class="card stack">${html}</div>`;
const bq = (html, size = 26) => `<div class="bigq" style="font-size:${size}px">${fmt(html)}</div>`;
const rule = (k, html) => `<div class="rule"><div class="k">${k}</div><div>${html}</div></div>`;
const r2 = v => (Math.abs(v) < 0.005 ? '0' : v.toFixed(2).replace('.', ',').replace('-', '−'));
const deg = d => d * Math.PI / 180;
const TICKS = [-360, -270, -180, -90, 90, 180, 270, 360].map(v => ({ v, label: `${v}°`.replace('-', '−') }));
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

export const TRAININGS5 = {
  trojkat: [
    { html: `${bitSay('Trygonometria zaczyna się od <b>trójkąta prostokątnego</b>. Najpierw nazwy boków, patrząc z perspektywy kąta α. Kliknij bok.')}
        <div class="row" style="justify-content:center" id="tb"><button class="btn alt" data-s="a">przeciwległa</button><button class="btn alt" data-s="b">przyległa</button><button class="btn alt" data-s="c">przeciwprostokątna</button></div>
        <div class="card" id="tv"></div>`,
      init(el) {
        const T = { a: 'Przyprostokątna <b>przeciwległa</b>: leży naprzeciw kąta α.', b: 'Przyprostokątna <b>przyległa</b>: leży przy kącie α (tworzy go).', c: '<b>Przeciwprostokątna</b>: naprzeciw kąta prostego, zawsze najdłuższa.' };
        const show = s => { $('#tv', el).innerHTML = triSVG(3, 4, 5, { hl: { [s]: '#ff3df2' }, labels: false }) + `<p style="text-align:center;margin:0">${T[s]}</p>`; };
        $$('#tb button', el).forEach(b => b.onclick = () => { sfx.tap(); show(b.dataset.s); });
        show('c');
      } },
    { html: `<h2>Trzy funkcje = trzy ułamki</h2>${card(triSVG(3, 4, 5) + `<div class="stack">
        ${rule('sin', `${fmt('sin α = przeciwległa / przeciwprostokątna = 3/5')}`)}${rule('cos', `${fmt('cos α = przyległa / przeciwprostokątna = 4/5')}`)}${rule('tg', `${fmt('tg α = przeciwległa / przyległa = 3/4')}`)}</div>`)}
        ${bitSay('Wymyślone przez lisa: „<b>S</b>inus <b>Z</b>a <b>P</b>rzeciwległą” to nie wierszyk, ale pomaga: sin i tg mają w liczniku przeciwległą.')}` },
    { html: `<h2>Liczenie boku</h2>${stepBox('tc')}`,
      init(el) { steps(el, 'tc', [triSVG(3, 4, 5, { la: '?', lb: '', lc: 10 }) + '<p style="text-align:center;margin:0">Przeciwprostokątna = 10, sin α = 3/5. Ile wynosi „?”</p>',
        bq('sin α = ? / 10'), bq('3/5 = ? / 10'), bq('? = 3/5 · 10 = 6')]); } },
  ],
  specjalne: [
    { html: `${bitSay('Trzy kąty pojawiają się wszędzie: <b>30°, 45°, 60°</b>. Ich wartości biorą się z dwóch figur.')}
        <div class="grid2">${card('<b>Połówka kwadratu</b><br><span class="mute">boki 1, 1, przekątna √2 → kąt 45°</span>' + `<svg class="vis" viewBox="0 0 160 130"><polygon points="20,110 130,110 130,10" fill="#33f0ff22" stroke="var(--cyan)" stroke-width="2"/><text x="75" y="126" fill="var(--ink)" text-anchor="middle">1</text><text x="140" y="64" fill="var(--ink)">1</text><text x="60" y="52" fill="var(--pink)">√2</text><text x="36" y="104" fill="var(--amber)">45°</text></svg>`)}
        ${card('<b>Połówka trójkąta równobocznego</b><br><span class="mute">boki 1, √3, 2 → kąty 30° i 60°</span>' + `<svg class="vis" viewBox="0 0 160 130"><polygon points="20,110 140,110 140,40" fill="#ff3df222" stroke="var(--pink)" stroke-width="2"/><text x="80" y="126" fill="var(--ink)" text-anchor="middle">√3</text><text x="146" y="80" fill="var(--ink)">1</text><text x="70" y="66" fill="var(--pink)">2</text><text x="36" y="104" fill="var(--amber)">30°</text><text x="118" y="56" fill="var(--amber)">60°</text></svg>`)}</div>` },
    { html: `<h2>Tabelka do zapamiętania</h2><div class="card"><table class="ttab"><tr><th></th><th>30°</th><th>45°</th><th>60°</th></tr>
        <tr><th>sin</th><td>${fmt('1/2')}</td><td>${fmt('√2/2')}</td><td>${fmt('√3/2')}</td></tr>
        <tr><th>cos</th><td>${fmt('√3/2')}</td><td>${fmt('√2/2')}</td><td>${fmt('1/2')}</td></tr>
        <tr><th>tg</th><td>${fmt('√3/3')}</td><td>1</td><td>√3</td></tr></table></div>
        ${bitSay('Sztuczka: sin rośnie: √1/2, √2/2, √3/2 (pod pierwiastkiem 1, 2, 3). Cos to te same wartości od tyłu.')}` },
  ],
  tozsamosci: [
    { html: `${bitSay('Dwa wzory, które łączą wszystkie funkcje jednego kąta. Z jednej wartości wyliczysz resztę.')}
        <div class="card stack">${bq('sin^2α + cos^2α = 1', 28)}${bq('tg α = sin α / cos α', 24)}</div>
        <div class="card">${slider('ia', 'α', 5, 85, 5, 30)}<div id="io"></div></div>`,
      init(el) { bindSliders(el, ['ia'], v => {
        const s = Math.sin(deg(v.ia)), c = Math.cos(deg(v.ia));
        $('#io', el).innerHTML = `${unitCircle(v.ia, { quads: false })}<p style="text-align:center;margin:0"><span style="color:var(--pink)">sin = ${r2(s)}</span> · <span style="color:var(--cyan)">cos = ${r2(c)}</span><br>sin² + cos² = ${r2(s * s)} + ${r2(c * c)} = <b style="color:var(--lime)">1</b></p>`;
      }); } },
    { html: `<h2>Przykład krok po kroku</h2>${stepBox('ix')}`,
      init(el) { steps(el, 'ix', [bq('sin α = 3/5, α ostry. cos α = ?'), bq('cos^2α = 1 − sin^2α'), bq('cos^2α = 1 − 9/25 = 16/25'), bq('cos α = 4/5') + '<p class="mute" style="text-align:center;margin:0">Dodatni, bo kąt ostry.</p>', bq('tg α = (3/5) : (4/5) = 3/4')]); } },
  ],
  kolo: [
    { html: `${bitSay('Co z kątami większymi niż 90°? Używamy <b>koła o promieniu 1</b>. Punkt na kole ma współrzędne (cos α, sin α). Kręć suwakiem.')}
        <div class="card">${slider('ka', 'α', 0, 360, 15, 135)}<div id="ko"></div></div>`,
      init(el) { bindSliders(el, ['ka'], v => {
        const a = v.ka, s = Math.sin(deg(a)), c = Math.cos(deg(a));
        const q = a === 0 || a === 90 || a === 180 || a === 270 || a === 360 ? 'na osi' : a < 90 ? 'I' : a < 180 ? 'II' : a < 270 ? 'III' : 'IV';
        $('#ko', el).innerHTML = `${unitCircle(a)}<p style="text-align:center;margin:0">Ćwiartka: <b>${q}</b> · <span style="color:var(--pink)">sin = ${r2(s)}</span> (wysokość) · <span style="color:var(--cyan)">cos = ${r2(c)}</span> (poziomo)</p>`;
      }); } },
    { html: `<h2>Znaki w ćwiartkach</h2>${card(`<svg class="vis" viewBox="0 0 240 200" style="max-width:280px"><line x1="10" x2="230" y1="100" y2="100" stroke="var(--mute)"/><line x1="120" x2="120" y1="10" y2="190" stroke="var(--mute)"/>
        <text x="175" y="55" fill="var(--lime)" text-anchor="middle" font-weight="700">I: wszystkie +</text><text x="65" y="55" fill="var(--pink)" text-anchor="middle" font-weight="700">II: sin +</text>
        <text x="65" y="150" fill="var(--amber)" text-anchor="middle" font-weight="700">III: tg, ctg +</text><text x="175" y="150" fill="var(--cyan)" text-anchor="middle" font-weight="700">IV: cos +</text></svg>`)}
        ${bitSay('Wierszyk: „W pierwszej wszystkie są dodatnie, w drugiej tylko sinus, w trzeciej tangens i cotangens, a w czwartej cosinus”.')}` },
    { html: `<h2>Wzory redukcyjne</h2>${stepBox('kr')}`,
      init(el) { steps(el, 'kr', [bq('sin 150° = ?'), '<b>1.</b> 150° = 180° − 30°: wartość jak dla <b>30°</b>.' + unitCircle(150), '<b>2.</b> 150° leży w II ćwiartce, gdzie sinus jest <b>dodatni</b>.', bq('sin 150° = sin 30° = 1/2')]); } },
  ],
  radiany: [
    { html: `${bitSay('Radian to kąt, przy którym łuk koła ma długość równą promieniowi. Całe koło to 2π radianów, więc <b>180° = π</b>.')}
        <div class="card">${slider('rd', 'kąt', 0, 360, 15, 90)}<div id="ro"></div></div>`,
      init(el) { bindSliders(el, ['rd'], v => {
        const d = v.rd, g = (a, b) => (b ? g(b, a % b) : a), k = g(d, 180), n = d / k, m = 180 / k;
        const r = d === 0 ? '0' : m === 1 ? `${n === 1 ? '' : n}π` : `${n === 1 ? '' : n}π/${m}`;
        $('#ro', el).innerHTML = `${unitCircle(d, { quads: false })}${bq(`${d}° = ${d}/180 · π = ${r}`, 22)}`;
      }); } },
    { html: `<h2>Przeliczanie</h2><div class="stack">${rule('° → rad', 'pomnóż przez π/180: 60° = 60/180 · π = π/3')}${rule('rad → °', 'wstaw 180° w miejsce π: 3π/4 = 3 · 180° / 4 = 135°')}</div>
        <div class="card"><table class="ttab"><tr><th>°</th><td>30</td><td>45</td><td>60</td><td>90</td><td>180</td><td>360</td></tr><tr><th>rad</th><td>${fmt('π/6')}</td><td>${fmt('π/4')}</td><td>${fmt('π/3')}</td><td>${fmt('π/2')}</td><td>π</td><td>2π</td></tr></table></div>` },
  ],
  sinwyk: [
    { html: `${bitSay('Kręć punktem po kole: jego wysokość (sinus) rysuje <b>falę</b>. Tak powstaje wykres y = sin x.')}
        <div class="card">${slider('sw', 'x', 0, 360, 15, 90)}<div id="so"></div></div>`,
      init(el) { bindSliders(el, ['sw'], v => {
        const x = v.sw, y = Math.sin(deg(x));
        $('#so', el).innerHTML = `<div>${unitCircle(x, { quads: false })}${plot({ x: [-20, 380], y: [-1.5, 1.5], step: 90, xticks: TICKS.filter(t => t.v > 0), fns: [{ f: z => Math.sin(deg(z)), from: 0, to: x }], pts: [{ x, y, color: C.vertex, label: `sin ${x}° = ${r2(y)}` }] })}</div>`;
      }); } },
    { html: `<h2>Sinus i cosinus</h2>${card(plot({ x: [-400, 400], y: [-1.6, 1.6], step: 90, xticks: TICKS, fns: [{ f: x => Math.sin(deg(x)) }, { f: x => Math.cos(deg(x)), color: C.graph2 }] }) + '<p style="text-align:center;margin:0"><span style="color:var(--cyan)">━ sin x</span> &nbsp; <span style="color:var(--pink)">━ cos x</span></p>')}
        <div class="stack">${rule('↔', 'Okres: 360° (2π). Fala powtarza się w nieskończoność.')}${rule('↕', 'Zbiór wartości: [−1, 1].')}${rule('→', 'Cosinus to sinus przesunięty o 90° w lewo.')}</div>` },
    { html: `<h2>Rozciąganie fali</h2><p class="mute">y = A · sin x: liczba A rozciąga falę w pionie.</p><div class="card">${slider('sa', 'A', 1, 3, 0.5, 2)}<div id="sp"></div></div>`,
      init(el) { bindSliders(el, ['sa'], v => { $('#sp', el).innerHTML = plot({ x: [-400, 400], y: [-3.5, 3.5], step: 90, xticks: TICKS, fns: [{ f: x => Math.sin(deg(x)), color: '#ffffff55', dash: true }, { f: x => v.sa * Math.sin(deg(x)) }] }) + `<p style="text-align:center;margin:0">Zbiór wartości: [−${String(v.sa).replace('.', ',')}, ${String(v.sa).replace('.', ',')}]</p>`; }); } },
  ],
  tangens: [
    { html: `${bitSay('Tangens to sin / cos. Gdy cos = 0 (przy 90°, 270°…), dzielimy przez zero i tangens <b>nie istnieje</b>. Tam są asymptoty.')}
        ${card(plot({ x: [-280, 280], y: [-4, 4], step: 90, xticks: TICKS.filter(t => Math.abs(t.v) <= 270), fns: [{ f: x => Math.tan(deg(x)) }], vlines: [{ x: -270 }, { x: -90 }, { x: 90 }, { x: 270 }] }))}
        <div class="stack">${rule('↔', 'Okres: 180° (π), dwa razy krótszy niż sinusa.')}${rule('↕', 'Zbiór wartości: wszystkie liczby rzeczywiste.')}${rule('✗', 'Dziedzina: x ≠ 90° + k · 180°.')}</div>` },
    { html: `<h2>Tangens w życiu i cotangens</h2><div class="stack">
        ${rule('%', 'Znak „nachylenie 10%” na drodze to tg α = 0,1: na 100 m w poziomie droga wznosi się o 10 m.')}
        ${rule('ctg', `Cotangens to odwrotność tangensa: ${fmt('ctg α = 1 / tg α = cos α / sin α')}.`)}</div>
        <div class="card">${slider('ta', 'α', 0, 85, 5, 45)}<div id="to"></div></div>`,
      init(el) { bindSliders(el, ['ta'], v => { const t = Math.tan(deg(v.ta)); $('#to', el).innerHTML = `<svg class="vis" viewBox="0 0 300 130"><polygon points="20,120 280,120 280,${Math.max(5, 120 - 260 * Math.min(t, 0.44))}" fill="#b6ff3b22" stroke="var(--lime)" stroke-width="2"/></svg><p style="text-align:center;margin:0">tg ${v.ta}° = ${r2(t)} → nachylenie <b>${Math.round(t * 100)}%</b></p>`; }); } },
  ],
  arcusy: [
    { html: `${bitSay('Arcus odwraca pytanie. sin 30° = 1/2 pyta „ile wynosi sinus?”, a <b>arcsin(1/2) = 30°</b> pyta „<b>jaki kąt</b> ma sinus 1/2?”.')}
        <div class="card stack">${bq('sin 30° = 1/2 ⟺ arcsin(1/2) = 30°', 22)}${bq('cos 60° = 1/2 ⟺ arccos(1/2) = 60°', 22)}${bq('tg 45° = 1 ⟺ arctg 1 = 45°', 22)}</div>` },
    { html: `<h2>Dlaczego ograniczone przedziały?</h2><p class="mute">Wiele kątów ma ten sam sinus (np. 30° i 150°). Żeby odpowiedź była jedna, każdy arcus zwraca kąt z ustalonego przedziału:</p>
        <div class="stack">${rule('arcsin', `x ∈ [−1, 1] → kąt z ${fmt('[−π/2, π/2]')} (od −90° do 90°)`)}${rule('arccos', 'x ∈ [−1, 1] → kąt z [0, π] (od 0° do 180°)')}${rule('arctg', `x dowolne → kąt z ${fmt('(−π/2, π/2)')}`)}</div>
        ${bitSay('arcsin 2 nie istnieje: żaden kąt nie ma sinusa równego 2!', 'warn')}` },
    { html: `<h2>Przykład krok po kroku</h2>${stepBox('ax')}`,
      init(el) { steps(el, 'ax', [bq('arccos(−1/2) = ?'), '<b>1.</b> Szukam kąta z przedziału [0°, 180°], którego cosinus to −1/2.', '<b>2.</b> Wiem, że cos 60° = 1/2. Minus → kąt w II ćwiartce: 180° − 60°.', bq('arccos(−1/2) = 120° = 2π/3') + unitCircle(120)]); } },
  ],
};
