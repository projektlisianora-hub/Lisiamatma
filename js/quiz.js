// Walka z zadaniami (wybór odpowiedzi lub klawiatura). Każdy poprawny krok = cios w potwora.
import { ALL_GEN as GEN } from './engine/registry.js';
import { MONSTERS } from './content/world.js';
import { monsterSVG } from './art.js';
import { S, giveBadge, diff } from './state.js';
import { winScreen, loseScreen } from './result.js';
import { fmt } from './visuals.js';
import { sfx } from './sound.js';
import { $, $$, bitSay } from './ui.js';

const norm = v => String(v).trim().replace(/^-/, '−').replace(/^(−?)0+(\d)/, '$1$2');

export function quiz(view, { lesson, stage, next, onDone }) {
  const m = MONSTERS[stage.monster];
  const evolved = (S.dex[stage.monster]?.wins || 0) >= 3;
  const D = diff();
  const gen = GEN[stage.gen];
  const tasks = Array.from({ length: Math.max(2, stage.rounds + D.rounds) }, () => gen(D.scale));
  const total = tasks.reduce((s, t) => s + t.steps.length, 0);
  const st = { ti: 0, k: 0, shields: D.shields, mistakes: 0, combo: 0, maxCombo: 0, crits: 0, done: 0, xp: 0,
    t0: 0, ms: 0, over: false, busy: false, input: '', newBadges: [] };

  view.innerHTML = `
    <a class="back" href="#lekcja-${lesson.id}">← ${lesson.name}</a>
    <div class="arena compact" style="--mc:${m.color}">
      <div class="floor"></div>
      <div class="mhead"><b>${evolved ? m.evo : m.name}</b><span id="rnd"></span></div>
      <div class="hp"><i id="hp" style="width:100%"></i></div>
      <div class="mwrap" id="mw">${monsterSVG(m, { evolved })}</div>
    </div>
    <div class="pbar"><div class="shields" id="sh"></div><div class="combo" id="cb"></div></div>
    <div class="timer"><i id="tm"></i></div>
    <div class="tcap">Pasek = czas na cios krytyczny (bez kary, gdy minie).</div>
    <div id="ex" class="task"></div>
    <div id="talk" style="margin:10px 0"></div>
    <div id="ch"></div>`;

  const task = () => tasks[st.ti];
  const step = () => task().steps[st.k];
  const visual = k => { const v = task().visual; return typeof v === 'function' ? v(k) : v; };
  const talk = html => { $('#talk').innerHTML = html; };

  function hud() {
    $('#sh').innerHTML = Array.from({ length: D.shields }, (_, k) => `<i class="${k < st.shields ? '' : 'lost'}"></i>`).join('');
    $('#cb').textContent = st.combo >= 2 ? `COMBO x${st.combo}` : '';
    $('#hp').style.width = `${100 * (1 - st.done / total)}%`;
    $('#rnd').textContent = `${D.name} · zadanie ${Math.min(st.ti + 1, tasks.length)}/${tasks.length}`;
  }

  function startTimer() {
    const bar = $('#tm');
    bar.style.transition = 'none'; bar.style.width = '100%';
    requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.transition = `width ${D.crit}ms linear`; bar.style.width = '0%'; }));
    st.t0 = performance.now();
  }

  function showStep() {
    st.busy = false; st.input = '';
    const s = step();
    $('#ex').innerHTML = fmt(visual(st.k));
    talk(bitSay(fmt(s.q)));
    if (s.input === 'choice') {
      const ml = Math.max(...s.choices.map(c => String(c).length));
      $('#ch').innerHTML = `<div class="choices${ml > 22 ? ' xlong' : ml > 12 ? ' long' : ''}">${s.choices.map(c => `<button data-v="${c}">${fmt(c)}</button>`).join('')}</div>`;
      $$('#ch button').forEach(b => b.onclick = () => answer(b.dataset.v, b));
    } else {
      const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', s.neg ? '−' : '⌫', '0', 'OK'];
      $('#ch').innerHTML = `<div class="kpd"><div class="kin" id="kin" aria-live="polite">&nbsp;</div>
        <div class="kgrid">${keys.map(k => `<button data-k="${k}" class="${k === 'OK' ? 'ok' : ''}">${k}</button>`).join('')}</div>
        ${s.neg ? '<button data-k="⌫" class="kback">⌫ usuń</button>' : ''}</div>`;
      $$('#ch [data-k]').forEach(b => b.onclick = () => key(b.dataset.k));
    }
    startTimer(); hud();
    try { $('#ch').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignoruj */ }
  }

  function key(k) {
    if (st.over || st.busy) return;
    sfx.tap();
    if (k === '⌫') st.input = st.input.slice(0, -1);
    else if (k === '−') st.input = st.input.startsWith('−') ? st.input.slice(1) : '−' + st.input;
    else if (k === 'OK') { if (st.input.replace('−', '')) answer(st.input, $('#kin')); return; }
    else if (st.input.replace('−', '').length < 7) st.input += k;
    $('#kin').textContent = st.input || ' ';
  }
  const onKey = e => {
    if (!document.body.contains($('#kin'))) { document.removeEventListener('keydown', onKey); return; }
    if (/^\d$/.test(e.key)) key(e.key);
    else if (e.key === 'Backspace') key('⌫');
    else if (e.key === 'Enter') key('OK');
    else if (e.key === '-' && step()?.neg) key('−');
  };
  document.addEventListener('keydown', onKey);

  function answer(v, el) {
    if (st.over || st.busy) return;
    const s = step();
    if (norm(v) !== norm(s.a)) {
      el?.classList.remove('bad'); void el?.offsetWidth; el?.classList.add('bad');
      if (el?.tagName === 'BUTTON') el.disabled = true;
      st.input = ''; if ($('#kin')) setTimeout(() => { if ($('#kin')) $('#kin').textContent = ' '; }, 400);
      miss(s.hint);
      return;
    }
    st.busy = true;
    const dt = performance.now() - st.t0; st.ms += dt;
    const fast = dt < D.crit;
    st.combo++; st.maxCombo = Math.max(st.maxCombo, st.combo); st.done++;
    if (st.combo >= 10 && giveBadge('combo10')) st.newBadges.push('combo10');
    const gain = 10 + (fast ? 5 : 0) + (st.combo >= 5 ? 3 : 0);
    if (fast) st.crits++;
    st.xp += gain;
    (fast ? sfx.crit : sfx.hit)();
    const mw = $('#mw');
    mw.classList.remove('hit'); void mw.offsetWidth; mw.classList.add('hit');
    const d = document.createElement('div');
    d.className = 'dmg' + (fast ? ' crit' : '');
    d.textContent = fast ? `KRYTYK! +${gain} XP` : `+${gain} XP`;
    mw.appendChild(d); setTimeout(() => d.remove(), 900);
    st.k++;
    hud();
    if (st.k >= task().steps.length) {
      $('#ex').innerHTML = fmt(visual(st.k));
      $('#ch').innerHTML = '';
      talk(bitSay(task().steps.length > 1 ? 'Działanie rozwiązane. Pięknie!' : `Tak! <b>${fmt(s.a)}</b>`, 'good', 'wow'));
      st.ti++; st.k = 0;
      if (st.ti >= tasks.length) { st.over = true; setTimeout(win, 800); return; }
      setTimeout(showStep, 1100);
    } else {
      $('#ex').innerHTML = fmt(visual(st.k));
      setTimeout(showStep, 450);
    }
  }

  function miss(hint) {
    sfx.miss();
    st.shields--; st.mistakes++; st.combo = 0;
    view.classList.remove('flash'); void view.offsetWidth; view.classList.add('flash');
    hud();
    if (st.shields <= 0) { st.over = true; talk(bitSay(fmt(hint), 'warn', 'sad')); setTimeout(lose, 1600); return; }
    talk(bitSay(`${fmt(hint)} <span class="mute">Tracisz tarczę.</span>`, 'warn', 'sad'));
  }

  const ctx = () => ({ lesson, stage, next, onDone, evolvedBefore: evolved, retry: () => quiz(view, { lesson, stage, next, onDone }) });
  function win() { winScreen(view, { ...ctx(), ms: st.ms, steps: st.done, mistakes: st.mistakes, xp: st.xp, maxCombo: st.maxCombo, crits: st.crits, newBadges: st.newBadges }); }
  function lose() { loseScreen(view, { ...ctx(), ms: st.ms, steps: st.done, mistakes: st.mistakes, pct: Math.round(100 * st.done / total), tip: stage.tip }); }

  window.__lmStep = () => (st.over ? null : step()); // do testów automatycznych
  showStep();
}
