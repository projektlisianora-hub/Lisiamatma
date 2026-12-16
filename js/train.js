// Trening: lis gracza pokazuje „słabość potworów”, czyli zasady kolejności działań — krok po kroku.
import * as E from './engine/expr.js';
import { markDone, addXP, stage, foxName } from './state.js';
import { sfx } from './sound.js';
import { $, $$, exprHTML, bitSay } from './ui.js';
import { TRAININGS } from './content/training.js';
import { TRAININGS2 } from './content/training2.js';
import { TRAININGS3 } from './content/training3.js';
import { TRAININGS4 } from './content/training4.js';
import { TRAININGS5 } from './content/training5.js';
import { WHY } from './content/why.js';

// Demo, które liczy wyrażenie krok po kroku po naciśnięciu przycisku.
function demo(el, text, note) {
  let t = E.parse(text), hist = [E.toText(t)], sel = null;
  const draw = (newAt) => {
    const ops = E.validOps(t);
    sel = E.isDone(t) ? null : ops[0];
    el.innerHTML = `<div class="demo">
      ${exprHTML(t, { sel: sel != null ? [sel - 1, sel, sel + 1] : [], newAt })}
      <div class="steps">${hist.map(h => `<div>${h}</div>`).join('')}</div>
      <div class="row" style="justify-content:center;margin-top:10px">
        ${E.isDone(t) ? `<button class="btn alt" data-a="reset">Jeszcze raz</button>` : `<button class="btn cyan" data-a="step">Licz podświetlone</button>`}
      </div>
      ${note && sel != null ? `<p class="mute" style="text-align:center;margin:8px 0 0">${note(t, sel)}</p>` : ''}
    </div>`;
    $$('button', el).forEach(b => b.onclick = () => {
      sfx.tap();
      if (b.dataset.a === 'reset') { t = E.parse(text); hist = [E.toText(t)]; draw(); return; }
      const i = sel;
      const na = t[i - 2]?.t === '(' && t[i + 2]?.t === ')' ? i - 2 : i - 1;
      t = E.applyOp(t, i);
      hist.push('= ' + E.toText(t));
      draw(na);
    });
  };
  draw();
}

const why = (t, i) => {
  const g = t.slice(0, i).filter(x => x.t === '(').length - t.slice(0, i).filter(x => x.t === ')').length;
  if (g > 0) return 'To jest w nawiasie — liczymy to najpierw.';
  if (E.PREC[t[i].v] === 2) return 'Mnożenie/dzielenie: pierwsze z lewej.';
  return 'Zostało dodawanie/odejmowanie: od lewej.';
};

export function training(view, { lesson, next }) {
  const slides = [...(TRAININGS[lesson.id] || TRAININGS2[lesson.id] || TRAININGS3[lesson.id] || TRAININGS4[lesson.id] || TRAININGS5[lesson.id] || [
    {
      html: `${bitSay(`Hej, tu <b>${foxName()}</b>. Potwory z Neon City zastawiają jedną pułapkę: <b>kolejność działań</b>. Sprawdźmy, czy dasz się złapać.`)}
        <div class="card" style="text-align:center"><p class="mute" style="margin:0">Ile to jest?</p>${exprHTML(E.parse('2 + 3 × 4'))}
        <div class="choices"><button data-q="20">20</button><button data-q="14">14</button></div><div id="qa"></div></div>`,
      init(el) {
        $$('[data-q]', el).forEach(b => b.onclick = () => {
          const ok = b.dataset.q === '14';
          (ok ? sfx.hit : sfx.miss)();
          $('#qa', el).innerHTML = `<div style="margin-top:12px">${ok
            ? bitSay('Dokładnie 14! Najpierw <b>3 × 4 = 12</b>, potem <b>2 + 12</b>.', 'good', 'wow')
            : bitSay('Pułapka! Liczenie po kolei daje 20, ale mnożenie ma <b>pierwszeństwo</b>: 3 × 4 = 12, potem 2 + 12 = <b>14</b>.', 'warn', 'sad')}</div>`;
        });
      },
    },
    {
      html: `<h2>Zasada 1: × i : mają pierwszeństwo</h2>
        <p class="mute" style="margin:0">Mnożenie i dzielenie są „silniejsze” niż dodawanie i odejmowanie. Wykonujemy je wcześniej, nawet jeśli stoją dalej.</p>
        <div id="d1"></div>`,
      init(el) { demo($('#d1', el), '5 + 6 × 3 − 8 : 2', why); },
    },
    {
      html: `<h2>Zasada 2: ta sama ranga → od lewej</h2>
        <p class="mute" style="margin:0">Gdy działania są równie silne (× i : albo + i −), liczymy po kolei od lewej do prawej. Tu kryje się sztuczka <b>Lewoskręta</b>.</p>
        <div id="d2"></div>
        ${bitSay('Gdyby liczyć od prawej: 4 × 5 = 20, a 20 : 20 = 1. Źle! Poprawnie wychodzi <b>25</b>.')}`,
      init(el) { demo($('#d2', el), '20 : 4 × 5', why); },
    },
    {
      html: `<h2>Zasada 3: nawiasy przed wszystkim</h2>
        <p class="mute" style="margin:0">Nawias mówi: „mnie policz najpierw”. W środku nawiasu obowiązują te same zasady.</p>
        <div id="d3"></div>`,
      init(el) { demo($('#d3', el), '18 − (2 + 4) × 2 : 3', why); },
    },
    {
      html: `<h2>Ściąga łowcy</h2>
        <div class="stack">
          <div class="rule"><div class="k">( )</div><div><b>Nawiasy</b><br><span class="mute">zawsze na początek, od najbardziej wewnętrznych</span></div></div>
          <div class="rule"><div class="k">× :</div><div><b>Mnożenie i dzielenie</b><br><span class="mute">od lewej do prawej</span></div></div>
          <div class="rule"><div class="k">+ −</div><div><b>Dodawanie i odejmowanie</b><br><span class="mute">od lewej do prawej</span></div></div>
        </div>
        ${bitSay('W walce najpierw klikasz <b>znak działania</b>, które liczysz, potem wybierasz wynik. Szybka odpowiedź (zanim zniknie pasek czasu) = <b>cios krytyczny</b>. Czas nie odbiera tarcz, tylko błędy. Poziom trudności zmienisz na ekranie lekcji.', '', 'wow')}`,
    },
  ])];

  if (WHY[lesson.id]) slides.unshift({ html: `<h2>Po co mi to?</h2><div class="whyc">${bitSay(WHY[lesson.id], '', 'wow')}</div>` });
  let k = 0;
  const draw = () => {
    const s = slides[k];
    view.innerHTML = `<a class="back" href="#lekcja-${lesson.id}">← ${lesson.name}</a>
      <div class="slide">${s.html}</div>
      <div class="dots" style="margin:18px 0 12px">${slides.map((_, j) => `<i class="${j === k ? 'on' : ''}"></i>`).join('')}</div>
      <div class="row" style="flex-wrap:nowrap">
        ${k > 0 ? `<button class="btn alt" id="prev" aria-label="Wstecz">←</button>` : ''}
        <button class="btn wide" id="nextb">${k === slides.length - 1 ? 'Do walki!' : 'Dalej'}</button>
      </div>`;
    s.init?.(view);
    if (k > 0) $('#prev').onclick = () => { k--; draw(); window.scrollTo(0, 0); };
    $('#nextb').onclick = () => {
      if (k < slides.length - 1) { k++; draw(); window.scrollTo(0, 0); return; }
      if (!stage(lesson.id, 'trening').wins) addXP(20);
      markDone(lesson.id, 'trening');
      location.hash = next || `lekcja-${lesson.id}`;
    };
  };
  draw();
}
