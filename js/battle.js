// Walka z potworem: gracz wybiera działanie do wykonania, potem jego wynik.
import * as E from './engine/expr.js';
import { MONSTERS } from './content/world.js';
import { monsterSVG } from './art.js';
import { S, giveBadge, diff } from './state.js';
import { winScreen, loseScreen } from './result.js';
import { sfx } from './sound.js';
import { $, $$, exprHTML, bitSay } from './ui.js';

const PROMPTS = ['Które działanie najpierw?', 'Twój ruch. Co liczysz teraz?', 'Wybierz działanie do ataku!', 'Gdzie uderzasz?'];

export function battle(view, { lesson, stage, next, onDone }) {
  const m = MONSTERS[stage.monster];
  const evolved = (S.dex[stage.monster]?.wins || 0) >= 3;
  const D = diff();
  const CRIT_MS = D.crit;
  const rounds = Array.from({ length: Math.max(2, stage.rounds + D.rounds) }, () => E.generate(stage.level, D.scale));
  const total = rounds.reduce((s, t) => s + E.stepCount(t), 0);
  const st = { r: 0, tokens: rounds[0], phase: 'pick', at: -1, shields: D.shields, mistakes: 0, combo: 0, maxCombo: 0,
    crits: 0, done: 0, xp: 0, t0: 0, ms: 0, timer: null, over: false };

  view.innerHTML = `
    <a class="back" href="#lekcja-${lesson.id}">← ${lesson.name}</a>
    <div class="arena" style="--mc:${m.color}">
      <div class="floor"></div>
      <div class="mhead"><b>${evolved ? m.evo : m.name}</b><span id="rnd"></span></div>
      <div class="hp"><i id="hp" style="width:100%"></i></div>
      <div class="mwrap" id="mw">${monsterSVG(m, { evolved })}</div>
    </div>
    <div class="pbar"><div class="shields" id="sh"></div><div class="combo" id="cb"></div></div>
    <div class="timer"><i id="tm"></i></div>
    <div class="tcap">Pasek = czas na cios krytyczny (bez kary, gdy minie).</div>
    <div id="talk" style="margin-top:12px"></div>
    <div id="ex"></div>
    <div id="ch"></div>`;

  const hud = () => {
    $('#sh').innerHTML = Array.from({ length: D.shields }, (_, k) => k).map(k => `<i class="${k < st.shields ? '' : 'lost'}"></i>`).join('');
    $('#cb').textContent = st.combo >= 2 ? `COMBO x${st.combo}` : '';
    $('#hp').style.width = `${100 * (1 - st.done / total)}%`;
    $('#rnd').textContent = `${D.name} · runda ${Math.min(st.r + 1, rounds.length)}/${rounds.length}`;
  };

  const talk = (html) => { $('#talk').innerHTML = html; };

  function startTimer() {
    const bar = $('#tm');
    bar.style.transition = 'none'; bar.style.width = '100%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      bar.style.transition = `width ${CRIT_MS}ms linear`; bar.style.width = '0%';
    }));
    st.t0 = performance.now();
  }

  function pickPhase(newAt) {
    st.phase = 'pick'; st.at = -1;
    $('#ex').innerHTML = exprHTML(st.tokens, { clickable: true, newAt });
    $('#ch').innerHTML = '';
    const first = st.r === 0 && st.done === 0;
    talk(bitSay(first ? 'Kliknij <b>znak działania</b>, które trzeba wykonać jako pierwsze. Potem wybierz jego wynik.' : PROMPTS[Math.floor(Math.random() * PROMPTS.length)]));
    $$('#ex button.op').forEach(b => b.onclick = () => onPick(+b.dataset.i, b));
    startTimer();
    hud();
  }

  function onPick(i, btn) {
    if (st.over || st.phase !== 'pick') return;
    sfx.tap();
    if (E.validOps(st.tokens).includes(i)) {
      st.phase = 'answer'; st.at = i;
      $('#ex').innerHTML = exprHTML(st.tokens, { sel: [i - 1, i, i + 1] });
      const a = st.tokens[i - 1].v, b = st.tokens[i + 1].v;
      talk(bitSay(`Dobrze! Ile to <b>${a} ${E.SHOW[st.tokens[i].v]} ${b}</b>?`, 'good'));
      $('#ch').innerHTML = `<div class="choices">${E.choices(st.tokens, i).map(v => `<button data-v="${v}">${v}</button>`).join('')}</div>`;
      $$('#ch button').forEach(b2 => b2.onclick = () => onAnswer(+b2.dataset.v, b2));
    } else {
      btn.classList.add('bad');
      miss(E.whyWrong(st.tokens, i));
      const ok = E.validOps(st.tokens);
      setTimeout(() => { if (!st.over) $$('#ex button.op').forEach(b => { if (ok.includes(+b.dataset.i)) b.classList.add('hint'); }); }, 350);
    }
  }

  function onAnswer(v, btn) {
    if (st.over || st.phase !== 'answer') return;
    const i = st.at;
    const right = E.calc(st.tokens[i - 1].v, st.tokens[i].v, st.tokens[i + 1].v);
    if (v !== right) {
      btn.classList.add('bad'); btn.disabled = true;
      miss(`Policz jeszcze raz: <b>${st.tokens[i - 1].v} ${E.SHOW[st.tokens[i].v]} ${st.tokens[i + 1].v}</b>.`);
      return;
    }
    // trafienie
    const dt = performance.now() - st.t0; st.ms += dt;
    const fast = dt < CRIT_MS;
    st.combo++; st.maxCombo = Math.max(st.maxCombo, st.combo); st.done++;
    if (st.combo >= 10) giveBadge('combo10') && st.newBadges.push('combo10');
    let gain = 10 + (fast ? 5 : 0) + (st.combo >= 5 ? 3 : 0);
    if (fast) st.crits++;
    st.xp += gain;
    (fast ? sfx.crit : sfx.hit)();
    const mw = $('#mw');
    mw.classList.remove('hit'); void mw.offsetWidth; mw.classList.add('hit');
    const d = document.createElement('div');
    d.className = 'dmg' + (fast ? ' crit' : '');
    d.textContent = fast ? `KRYTYK! +${gain} XP` : `+${gain} XP`;
    mw.appendChild(d); setTimeout(() => d.remove(), 900);

    const t = st.tokens;
    const newAt = t[i - 2]?.t === '(' && t[i + 2]?.t === ')' ? i - 2 : i - 1;
    st.tokens = E.applyOp(t, i);
    hud();
    if (E.isDone(st.tokens)) {
      st.phase = 'wait';
      $('#ex').innerHTML = exprHTML(st.tokens, { newAt: 0 });
      $('#ch').innerHTML = '';
      st.r++;
      if (st.r >= rounds.length) { setTimeout(win, 700); return; }
      talk(bitSay(`Wynik: <b>${st.tokens[0].v}</b>. Runda zaliczona! Następna…`, 'good', 'wow'));
      setTimeout(() => { st.tokens = rounds[st.r]; pickPhase(); }, 1300);
    } else {
      st.phase = 'wait';
      $('#ex').innerHTML = exprHTML(st.tokens, { newAt });
      $('#ch').innerHTML = '';
      setTimeout(() => pickPhase(newAt), 650);
    }
  }

  function miss(hint) {
    sfx.miss();
    st.shields--; st.mistakes++; st.combo = 0;
    view.classList.remove('flash'); void view.offsetWidth; view.classList.add('flash');
    hud();
    if (st.shields <= 0) { st.over = true; setTimeout(lose, 700); talk(bitSay(hint, 'warn', 'sad')); return; }
    talk(bitSay(`${hint} <span class="mute">Tracisz tarczę.</span>`, 'warn', 'sad'));
  }

  st.newBadges = [];

  const ctx = () => ({ lesson, stage, next, onDone, evolvedBefore: evolved, retry: () => battle(view, { lesson, stage, next, onDone }) });
  function win() {
    st.over = true;
    winScreen(view, { ...ctx(), ms: st.ms, steps: st.done, mistakes: st.mistakes, xp: st.xp, maxCombo: st.maxCombo, crits: st.crits, newBadges: st.newBadges });
  }
  function lose() {
    loseScreen(view, { ...ctx(), ms: st.ms, steps: st.done, mistakes: st.mistakes, pct: Math.round(100 * st.done / total),
      tip: 'Pamiętaj: <b>nawiasy</b> → <b>× i :</b> od lewej → <b>+ i −</b> od lewej. Dasz radę!' });
  }

  pickPhase();
}
