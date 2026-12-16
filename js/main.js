// Lisia Matma: Cyber Arena — router i ekrany.
import { REGIONS, MONSTERS, DEX_ORDER, findLesson } from './content/world.js';
import { monsterSVG, silhouetteSVG, foxSVG } from './art.js';
import { S, save, levelOf, xpFor, rankOf, streakNow, stage, BADGES, EVO_WINS, exportCode, importCode, reset, DIFFS, diffKey, setDiff, diff, foxName, foxLook, rewardOffer, claimReward, equip, careTick, CARE, TRAITS, giveBadge } from './state.js';
import { ITEMS, SLOTS, GROWTH, growthOf } from './content/items.js';
import { battle } from './battle.js';
import { training } from './train.js';
import { quiz } from './quiz.js';
import { sfx } from './sound.js';
import { reportHTML } from './report.js';
import { sceneSVG } from './scenes.js';
import { PROLOG_1, PROLOG_2, PROLOG_3, PROLOG_SHORT, ENDING } from './content/story.js';
import { fmt } from './visuals.js';
import { mountFeedback } from './feedback.js';
import { $, $$, esc, bitSay, starsHTML, toast } from './ui.js';

const view = $('#view');

// ---------- HUD ----------
function hud() {
  const lvl = levelOf(S.xp), a = xpFor(lvl), b = xpFor(lvl + 1);
  const st = streakNow();
  $('#hudfox').innerHTML = foxSVG(30, 'ok', foxLook());
  $('#tabs a[data-t=profil]').classList.toggle('dot', S.fox.pending > 0);
  $('#hudlvl').innerHTML = `<span class="flame ${st ? '' : 'off'}" title="Seria dni"><svg width="16" height="18" viewBox="0 0 16 18" fill="currentColor" aria-hidden="true"><path d="M8 0c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 2-5 1-9z"/></svg>${st}</span>
    <span class="num">LV ${lvl}</span><span class="xpbar" title="${S.xp - a}/${b - a} XP"><i style="width:${100 * (S.xp - a) / (b - a)}%"></i></span>`;
  $('#snd').innerHTML = S.settings.sound
    ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>'
    : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
}
$('#snd').onclick = () => { S.settings.sound = !S.settings.sound; save(); hud(); };

// ---------- pomocnicze ----------
function regionDone(lesson) {
  const r = REGIONS.find(x => (x.lessons || []).includes(lesson));
  return r.lessons.filter(l => !l.final).every(l => l.stages.every(st => stage(l.id, st.id).wins > 0));
}
function stageOpen(lesson, idx) {
  if (lesson.final && idx === 0) return regionDone(lesson);
  if (idx === 0) return true;
  const prev = lesson.stages[idx - 1];
  return stage(lesson.id, prev.id).wins > 0;
}
function stageHref(lesson, st) {
  return st.kind === 'train' ? `#trening-${lesson.id}` : `#walka-${lesson.id}-${st.id}`;
}
function nextHref(lesson, st) {
  const i = lesson.stages.indexOf(st);
  const n = lesson.stages[i + 1];
  return n ? stageHref(lesson, n) : null;
}
function lessonProgress(lesson) {
  const done = lesson.stages.filter(s => stage(lesson.id, s.id).wins > 0).length;
  return { done, all: lesson.stages.length };
}

// Wybór poziomu trudności (zapamiętywany).
function diffHTML() {
  const k = diffKey();
  return `<div class="diff" role="radiogroup" aria-label="Poziom trudności">${Object.entries(DIFFS).map(([id, d]) =>
    `<button role="radio" aria-checked="${id === k}" class="${id === k ? 'on' : ''}" data-d="${id}">${d.name}</button>`).join('')}</div>
    <div class="dsub" id="dsub">${DIFFS[k].sub}</div>`;
}
function bindDiff(rerender) {
  $$('.diff button').forEach(b => b.onclick = () => { setDiff(b.dataset.d); rerender(); });
}

const rundy = n => `${n} ${n >= 2 && n <= 4 ? 'rundy' : 'rund'}`;

// ---------- ekrany ----------
// ---- Fabuła: odtwarzacz scen ----
const fill = t => t.replaceAll('{fox}', esc(foxName())).replaceAll('{nick}', esc(S.nick || 'Łowca'));
function play(panels, { form, done, look }) {
  let k = 0;
  const draw = () => {
    const p = panels[k], last = k === panels.length - 1;
    const lk = look ? look() : { stage: 0, eq: {} };
    view.innerHTML = `<div class="storyv">
      ${sceneSVG(p.scene, lk)}
      <div class="bubble narr">${fmt(fill(p.text))}</div>
      ${last && form ? form.html : ''}
      <div class="dots" style="margin:14px 0">${panels.map((_, j) => `<i class="${j === k ? 'on' : ''}"></i>`).join('')}</div>
      ${last && form ? '' : `<div class="row" style="flex-wrap:nowrap">${k > 0 ? '<button class="btn alt" id="sp" aria-label="Wstecz">←</button>' : ''}<button class="btn wide" id="sn">${last ? 'Dalej' : 'Dalej'}</button></div>`}
    </div>`;
    if (k > 0 && $('#sp')) $('#sp').onclick = () => { k--; draw(); };
    if ($('#sn')) $('#sn').onclick = () => { sfx.tap(); if (last) done(); else { k++; draw(); } };
    if (last && form) $('#pf').onsubmit = e => { e.preventDefault(); form.submit(); done(); };
  };
  draw();
}

// Nowa gra: prolog z imieniem gracza i lisa
function welcome() {
  view.innerHTML = `<div class="welcome">
    <div class="hero">
      <div class="mons">${monsterSVG(MONSTERS.lewoskret)}${monsterSVG(MONSTERS.nawiasaurus)}${monsterSVG(MONSTERS.nawiasor)}</div>
      <h1>Lisia <b>Matma</b></h1>
      <p>Cyber-matematyczna apokalipsa. Tylko Ty umiesz jeszcze liczyć.</p>
    </div>
    <button class="btn wide" id="go">Zacznij przygodę</button></div>`;
  $('#go').onclick = () => {
    sfx.tap();
    play(PROLOG_1, {
      form: { html: `<form id="pf" class="stack"><label for="nick" class="mute">Jak masz na imię? (zostaje tylko na tym urządzeniu)</label>
        <input id="nick" maxlength="20" autocomplete="off" placeholder="Twoje imię lub nick" required><button class="btn wide">Dalej</button></form>`,
        submit: () => { S.nick = $('#nick').value.trim() || 'Łowca'; save(); } },
      done: () => play(PROLOG_2, {
        form: { html: `<form id="pf" class="stack"><label for="fox" class="mute">Imię lisa</label>
          <input id="fox" maxlength="16" autocomplete="off" placeholder="np. Rudi, Pixel, Iskra" required><button class="btn wide">Nadaj imię</button></form>`,
          submit: () => { S.fox.name = $('#fox').value.trim() || 'Lis'; save(); } },
        done: () => play(PROLOG_3, { look: foxLook, done: () => { S.story.intro = true; save(); location.hash = 'mapa'; route(); } }),
      }),
    });
  };
}
// Obecni gracze: skrócony prolog
function shortProlog() {
  play(PROLOG_SHORT, { look: foxLook, done: () => { S.story.intro = true; save(); route(); } });
}

// ---- Kapsuła czasu: misja główna i zakończenie ----
function missionState() {
  const regs = REGIONS.map(r => {
    const fin = r.lessons?.find(l => l.final);
    return { r, soon: !r.lessons, done: !!fin && stage(fin.id, 'boss').wins > 0 };
  });
  const c = careTick();
  const traitsOk = Object.keys(TRAITS).every(k => c[k] >= CARE.goal);
  const regionsOk = regs.every(x => x.done);
  return { regs, c, traitsOk, regionsOk, ready: traitsOk && regionsOk };
}
function traitsHTML(c) {
  const col = { joy: 'var(--amber)', wit: 'var(--cyan)', cun: 'var(--pink)' };
  return `<div class="traits">${Object.entries(TRAITS).map(([k, nm]) => `<div class="trait"><span>${nm}</span>
    <div class="bar"><i style="width:${c[k]}%;background:${col[k]}"></i></div><b>${Math.round(c[k])}%</b>
    <small>dziś +${c.gained[k]}/${CARE.cap} · cel ${CARE.goal}% · spada o ${CARE.decay}% dziennie bez ćwiczeń</small></div>`).join('')}</div>`;
}
function capsuleCard() {
  const m = missionState();
  if (S.story.ending) return `<a class="card capsule" href="#kapsula"><div class="row"><b>Wspomnienia z przygody</b><span class="mute">świat odbudowany</span></div>
    <span class="mute" style="font-size:14px">Wracasz do wspomnień z roku 2089. Każda walka to powtórka przygody z ${esc(foxName())}.</span></a>`;
  const done = m.regs.filter(x => x.done).length;
  const low = Math.round(Math.min(m.c.joy, m.c.wit, m.c.cun));
  return `<a class="card capsule" href="#kapsula"><div class="row"><b>Misja: odbudowa świata</b><span class="mute">${done}/${m.regs.length} krain</span></div>
    <span class="mute" style="font-size:14px">${esc(foxName())}: najsłabsza cecha ${low}% (cel ${CARE.goal}%). ${m.ready ? '<b style="color:var(--lime)">Chronometr gotowy!</b>' : 'Stuknij, aby zobaczyć chronometr.'}</span></a>`;
}
function capsule() {
  const m = missionState();
  view.innerHTML = `<a class="back" href="#mapa">← Mapa</a>
    <div class="lhead"><h1>Chronometr</h1><span class="mute">Powrót do roku 2026 wymaga dwóch rzeczy.</span></div>
    ${sceneSVG('capsule', foxLook())}
    <h2 class="sec">1. Odbudowane krainy</h2>
    <div>${m.regs.map(x => `<div class="chk ${x.done ? 'ok' : ''} ${x.soon ? 'soon' : ''}"><i></i><span><b>${x.r.name}</b><br><span class="mute" style="font-size:13px">${x.done ? 'Strażnik pokonany' : x.soon ? 'kraina jeszcze w budowie' : 'pokonaj Strażnika krainy'}</span></span></div>`).join('')}</div>
    <h2 class="sec">2. Silny ${esc(foxName())}</h2>
    ${traitsHTML(m.c)}
    <p class="mute" style="font-size:14px">Każda <b>powtórka</b> wygranej walki daje prezent dla lisa. Najlepiej ćwiczyć codziennie po kilkanaście minut: każda cecha rośnie najwyżej o ${CARE.cap}% dziennie.</p>
    ${S.story.ending
      ? `<button class="btn wide" id="replay">Obejrzyj zakończenie jeszcze raz</button>`
      : m.ready ? `<button class="btn wide" id="home">Wracam do roku 2026!</button>`
      : `${bitSay(m.regionsOk ? 'Krainy odbudowane! Teraz muszę jeszcze nabrać sił. Powtarzaj walki codziennie.' : 'Najpierw odbudujmy wszystkie krainy. A po drodze nie zapominaj o mnie!')}`}`;
  const end = () => play(ENDING, { look: foxLook, done: () => { S.story.ending = true; giveBadge('powrot'); save(); finale(); } });
  if ($('#home')) $('#home').onclick = end;
  if ($('#replay')) $('#replay').onclick = end;
}
function finale() {
  const wins = Object.values(S.dex).reduce((s, d) => s + d.wins, 0);
  view.innerHTML = `<div class="result"><h1>Koniec przygody</h1>
    ${sceneSVG('room', foxLook())}
    <p>Świat roku 2089 został odbudowany, a Ty jesteś z powrotem w domu. Brawo, <b>${esc(S.nick)}</b>!</p>
    <div class="stats"><div><b>${S.xp}</b><span>XP</span></div><div><b>${wins}</b><span>wygranych walk</span></div><div><b>${Object.keys(S.dex).length}</b><span>potworów w Dexie</span></div></div>
    ${bitSay(`Możesz wracać do <b>wspomnień z przygody</b> kiedy chcesz: wszystkie krainy, walki i treningi zostają otwarte. Ja też tu będę!`, 'good', 'wow')}
    <a class="btn wide" href="#mapa">Wróć do wspomnień z przygody</a></div>`;
  hud();
}

// Gracze sprzed aktualizacji: nadanie imienia lisowi
function nameFox() {
  view.innerHTML = `<div class="welcome">
    <div class="card" style="text-align:center">${foxSVG(160, 'wow', foxLook())}</div>
    ${bitSay('Nowość! Jestem <b>Twoim</b> lisem: rosnę razem z Tobą, a za każdy awans dostaję nowy przedmiot. Ale najpierw: jak mam się nazywać?')}
    <form id="f" class="stack">
      <input id="fox" maxlength="16" autocomplete="off" placeholder="np. Rudi, Pixel, Iskra" aria-label="Imię lisa" required>
      <button class="btn wide">Gotowe</button>
    </form></div>`;
  $('#f').onsubmit = e => { e.preventDefault(); S.fox.name = $('#fox').value.trim() || 'Lis'; save(); route(); };
}

// Nagroda za awans: 1 z 3 przedmiotów
function reward() {
  const offer = rewardOffer();
  if (!offer.length) { location.hash = 'profil'; return; }
  const look = foxLook();
  view.innerHTML = `<div class="lhead"><h1>Nagroda za awans</h1><span class="mute">${esc(foxName())} może wybrać <b>jeden</b> przedmiot. ${S.fox.pending > 1 ? `Do odebrania: ${S.fox.pending}.` : ''}</span></div>
    <div class="rewards">${offer.map(id => {
      const it = ITEMS[id];
      return `<button class="rw" data-id="${id}">${foxSVG(120, 'wow', { ...look, eq: { ...look.eq, [it.slot]: id } })}<b>${it.name}</b><span>${SLOTS[it.slot]}</span></button>`;
    }).join('')}</div>`;
  $$('.rw').forEach(b => b.onclick = () => {
    const id = b.dataset.id;
    if (!claimReward(id)) return;
    sfx.level();
    view.innerHTML = `<div class="result"><h1>Nowy przedmiot!</h1>
      <div>${foxSVG(200, 'wow', foxLook())}</div>
      ${bitSay(`<b>${ITEMS[id].name}</b> już na mnie! Zmienisz to w garderobie w Profilu.`, 'good', 'wow')}
      <div class="stack" style="width:100%">${S.fox.pending > 0 ? `<a class="btn wide" href="#nagroda" id="more">Kolejna nagroda (${S.fox.pending})</a>` : ''}
      <a class="btn ${S.fox.pending > 0 ? 'alt' : ''} wide" href="#profil">Garderoba</a><a class="btn alt wide" href="#mapa">Mapa</a></div></div>`;
    const more = $('#more'); if (more) more.onclick = e => { e.preventDefault(); reward(); };
    hud();
  });
}

const SKYLINE = `<svg viewBox="0 0 400 170" aria-hidden="true">
  <circle cx="300" cy="62" r="34" fill="#ff3df2" opacity=".35"/><circle cx="300" cy="62" r="22" fill="#ffb02e" opacity=".55"/>
  <g fill="#1e0b3d" stroke="#ff3df2" stroke-width="1.2">
    <rect x="10" y="70" width="34" height="100"/><rect x="50" y="40" width="26" height="130"/><rect x="82" y="88" width="40" height="82"/>
    <rect x="128" y="20" width="30" height="150"/><rect x="164" y="64" width="44" height="106"/><rect x="214" y="96" width="26" height="74"/>
    <rect x="246" y="50" width="36" height="120"/><rect x="288" y="104" width="30" height="66"/><rect x="324" y="30" width="28" height="140"/><rect x="358" y="78" width="40" height="92"/>
  </g>
  <g fill="#33f0ff" opacity=".8">${Array.from({ length: 46 }, (_, i) => {
    const xs = [16, 56, 88, 134, 170, 218, 252, 292, 330, 364]; const x = xs[i % 10] + (i * 7) % 18; const y = 50 + ((i * 37) % 100);
    return `<rect x="${x}" y="${y}" width="4" height="3"/>`; }).join('')}</g>
  <path d="M0 168 H400" stroke="#33f0ff" stroke-width="2"/>
</svg>`;

// ---- krainy ----
const regIdx = r => REGIONS.indexOf(r);
function regionUnlocked(r) {
  if (r.soon || !r.lessons) return false;
  const i = regIdx(r);
  if (i === 0) return true;
  const prev = REGIONS[i - 1], fin = prev.lessons?.find(l => l.final);
  return !!fin && stage(fin.id, 'boss').wins > 0;
}
function lockText(r) {
  if (r.soon || !r.lessons) return 'w budowie';
  const prev = REGIONS[regIdx(r) - 1];
  return `pokonaj Strażnika krainy ${prev.name}`;
}
function curRegion() {
  const r = REGIONS.find(x => x.id === S.settings.region);
  return r && regionUnlocked(r) ? r : REGIONS[0];
}

function story(r) {
  let k = 0;
  const n = r.story.length;
  const draw = () => {
    const last = k === n;
    view.innerHTML = `<div class="storyv" style="--rc:${r.color}">
      <div class="skyline">${skyline(r.color)}<div class="t"><h1>${r.name}</h1><div class="sub">${r.sub}</div></div></div>
      <div class="foxstory">${foxSVG(150, last ? 'wow' : 'ok', foxLook())}</div>
      ${last
        ? bitSay(`Po co to wszystko? Dwa przykłady z życia:<div class="lifeex">${r.life.map(x => `<p>${x}</p>`).join('')}</div><span class="mute">Przed każdą lekcją opowiem Ci jeszcze jedną historię.</span>`, 'good', 'wow')
        : bitSay(fill(r.story[k]))}
      <div class="dots" style="margin:14px 0">${Array.from({ length: n + 1 }, (_, j) => `<i class="${j === k ? 'on' : ''}"></i>`).join('')}</div>
      <div class="row" style="flex-wrap:nowrap">${k > 0 ? '<button class="btn alt" id="sp" aria-label="Wstecz">←</button>' : ''}
        <button class="btn wide" id="sn">${last ? 'Do dzieła!' : 'Dalej'}</button></div></div>`;
    if (k > 0) $('#sp').onclick = () => { k--; draw(); };
    $('#sn').onclick = () => {
      sfx.tap();
      if (!last) { k++; draw(); return; }
      S.seen[r.id] = true; S.settings.region = r.id; save();
      location.hash = 'mapa'; route();
    };
  };
  draw();
}

function skyline(color) { return SKYLINE.replaceAll('#ff3df2', color); }

function map() {
  const r = curRegion();
  if (!S.seen[r.id] && r.story) return story(r);
  view.innerHTML = `${capsuleCard()}
    <div class="regtabs scroll">${REGIONS.map(x => {
      const open = regionUnlocked(x);
      return `<button class="rtab ${x === r ? 'on' : ''} ${open ? '' : 'lock'}" data-r="${x.id}" style="--rc:${x.color}">${x.name}</button>`;
    }).join('')}</div>
    <div class="skyline">${skyline(r.color)}<div class="t"><h1>${r.name}</h1><div class="sub">${r.sub}</div></div></div>
    <div class="row" style="justify-content:space-between;margin-top:12px">
      <span class="mute" style="font-size:14px">Poziom nauczania: <b style="color:var(--ink)">${r.level}</b></span>
      <button class="btn alt" id="hist" style="min-height:40px;padding:6px 14px;font-size:15px">Historia</button></div>
    ${S.nick ? `<p class="mute" style="margin:6px 0 0"><b style="color:var(--ink)">${esc(S.nick)}</b> · ranga: ${rankOf(levelOf(S.xp))}</p>` : ''}
    <div class="path">${r.lessons.map((l, i) => {
      const tag = l.lvl ? `<span class="lvlt">${l.lvl}</span>` : '';
      if (l.final) {
        const ls = r.lessons.filter(x => !x.final), ok = ls.filter(x => x.stages.every(st => stage(x.id, st.id).wins > 0)).length;
        const won = stage(l.id, 'boss').wins > 0;
        if (!regionDone(l)) return `<div class="node final soon"><span class="n">★</span><span><span class="nm">${l.name}</span><br><span class="mute" style="font-size:13px">Ukończ wszystkie lekcje: ${ok}/${ls.length}</span></span><span class="tag">zablokowana</span></div>`;
        return `<a class="node final ${won ? 'done' : 'open'}" href="#walka-${l.id}-boss"><span class="n">★</span><span><span class="nm">${l.name}</span><br><span class="mute" style="font-size:13px">Strażnik krainy czeka</span></span><span class="tag">${won ? 'pokonany' : 'WALCZ'}</span></a>`;
      }
      const p = lessonProgress(l);
      const done = p.done === p.all;
      return `<a class="node ${done ? 'done' : 'open'}" href="#lekcja-${l.id}"><span class="n">${i + 1}</span>
        <span><span class="nm">${l.name}</span><br><span class="mute" style="font-size:13px">${p.done}/${p.all} etapów</span> ${tag}</span>
        <span class="tag">${done ? 'ukończone' : 'GRAJ'}</span></a>`;
    }).join('')}</div>
    <h2 class="sec">Wszystkie krainy</h2>
    <div class="regions">${REGIONS.map(x => {
      const open = regionUnlocked(x);
      return `<button class="region ${open ? 'open' : ''}" data-r="${x.id}"><span class="dot" style="background:${x.color}"></span>
      <span><b>${x.name}</b><br><span class="mute" style="font-size:13px">${x.sub}</span></span><span class="tag">${open ? (x === r ? 'tutaj jesteś' : 'wejdź') : lockText(x)}</span></button>`;
    }).join('')}</div>`;
  $('#hist').onclick = () => story(r);
  $$('[data-r]').forEach(b => b.onclick = () => {
    const x = REGIONS.find(y => y.id === b.dataset.r);
    if (!regionUnlocked(x)) { toast(x.soon ? `${x.name}: w budowie` : `Aby wejść: ${lockText(x)}`); return; }
    sfx.tap(); S.settings.region = x.id; save(); map(); window.scrollTo(0, 0);
  });
}

function lessonScreen(id) {
  const f = findLesson(id);
  if (!f || f.lesson.soon || !regionUnlocked(f.region)) return map();
  const l = f.lesson;
  view.innerHTML = `<a class="back" href="#mapa">← Mapa</a>
    <div class="lhead"><span class="mute">${f.region.name}</span><h1>${l.name}</h1></div>
    ${diffHTML()}
    <div class="stack">${l.stages.map((s, i) => {
      const open = stageOpen(l, i), rec = stage(l.id, s.id);
      const cls = [rec.wins ? 'done' : open ? 'open' : 'locked', s.boss ? 'boss' : ''].join(' ');
      if (s.kind === 'train') return `<a class="stage ${cls}" href="${stageHref(l, s)}"><div class="pic">${foxSVG(60, 'ok', foxLook())}</div>
        <div><div class="nm">${s.name}</div><div class="ty">${esc(foxName())} pokazuje słabość potworów</div></div>
        <div class="right">${rec.wins ? '<span style="color:var(--lime)">zaliczony</span>' : '<b style="color:var(--pink)">START</b>'}</div></a>`;
      const m = MONSTERS[s.monster];
      const evo = (S.dex[s.monster]?.wins || 0) >= EVO_WINS;
      return `<a class="stage ${cls}" href="${stageHref(l, s)}"><div class="pic">${open ? monsterSVG(m, { evolved: evo }) : silhouetteSVG()}</div>
        <div><div class="nm">${open ? (evo ? m.evo : m.name) : '???'}</div><div class="ty">${s.boss ? 'BOSS ARENY' : m.type} · ${rundy(Math.max(2, s.rounds + diff().rounds))}</div></div>
        <div class="right">${open ? starsHTML(rec.stars) : 'zablokowane'}</div></a>`;
    }).join('')}</div>`;
  bindDiff(() => lessonScreen(id));
}

function dexTabs(on) {
  return `<div class="diff dtabs" role="tablist"><a href="#dex" class="${on === 'dex' ? 'on' : ''}" role="tab">Kolekcja</a><a href="#raport" class="${on === 'raport' ? 'on' : ''}" role="tab">Raport</a></div>`;
}
function report() {
  view.innerHTML = `<div class="lhead"><h1>Cyber-Dex</h1></div>${dexTabs('raport')}<div class="stack" style="margin-top:12px">${reportHTML()}</div>`;
}

function dex() {
  const caught = DEX_ORDER.filter(id => S.dex[id]).length;
  const where = {};
  for (const r of REGIONS) for (const l of r.lessons || []) for (const st of l.stages) if (st.monster) where[st.monster] = r.name;
  view.innerHTML = `<div class="lhead"><h1>Cyber-Dex</h1></div>${dexTabs('dex')}
    <span class="mute">Złapane: ${caught}/${DEX_ORDER.length}. Pokonaj potwora ${EVO_WINS} razy, a ewoluuje.</span>
    <div class="dexgrid" style="margin-top:12px">${DEX_ORDER.map(id => {
      const m = MONSTERS[id], d = S.dex[id];
      if (!m || !d) return `<div class="dexc">${silhouetteSVG()}<b>???</b><span class="ty">${m ? `Spotkasz go: ${where[id] || 'kolejne krainy'}` : 'Kolejne krainy'}</span></div>`;
      const evo = d.wins >= EVO_WINS;
      return `<div class="dexc">${monsterSVG(m, { evolved: evo })}<b>${evo ? m.evo : m.name}</b><span class="ty">${m.type} · wygrane: ${d.wins}</span>
        <div class="evo" title="Postęp ewolucji"><i style="width:${Math.min(100, 100 * d.wins / EVO_WINS)}%"></i></div><p>${m.lore}</p></div>`;
    }).join('')}</div>`;
}

function foxCard(lvl) {
  const g = growthOf(lvl), nx = GROWTH[g + 1];
  const owned = S.fox.owned;
  return `<div class="card foxcard">
    <div class="foxbig">${foxSVG(220, 'wow', foxLook())}</div>
    <h2>${esc(foxName())}</h2>
    <div class="mute">${GROWTH[g].name}${nx ? ` · urośnie na poziomie ${nx.from}` : ' · pełna moc!'}</div>
    ${traitsHTML(careTick())}
    ${S.fox.pending > 0 ? `<a class="btn cyan wide" href="#nagroda" style="margin-top:10px">Odbierz nagrodę za awans (${S.fox.pending})</a>` : ''}
    <h3 style="margin:16px 0 6px">Garderoba <span class="mute" style="font-size:14px">${owned.length}/${Object.keys(ITEMS).length}</span></h3>
    ${owned.length ? Object.entries(SLOTS).map(([slot, nm]) => {
      const mine = owned.filter(id => ITEMS[id].slot === slot);
      if (!mine.length) return '';
      return `<div class="wr"><span class="mute">${nm}</span><div class="chips">
        <button data-s="${slot}" data-id="" class="${S.fox.eq[slot] ? '' : 'on'}">brak</button>
        ${mine.map(id => `<button data-s="${slot}" data-id="${id}" class="${S.fox.eq[slot] === id ? 'on' : ''}">${ITEMS[id].name}</button>`).join('')}</div></div>`;
    }).join('') : '<p class="mute" style="margin:0">Pusto. Za każdy awans dostaniesz przedmiot do wyboru.</p>'}
  </div>`;
}

function profile() {
  const lvl = levelOf(S.xp);
  const wins = Object.values(S.dex).reduce((s, d) => s + d.wins, 0);
  view.innerHTML = `<div class="stack">
    <div class="card pcard"><div><h1>${esc(S.nick || 'Łowca')}</h1>
      <div class="mute">Poziom ${lvl} · ${rankOf(lvl)} · ${S.xp} XP</div>
      <div class="mute">Wygrane walki: ${wins} · Seria: ${streakNow()} dni</div></div></div>
    ${foxCard(lvl)}
    <h2 class="sec" style="margin-top:12px">Odznaki</h2>
    <div class="badges">${Object.entries(BADGES).map(([id, b]) => `<div class="badge ${S.badges[id] ? 'on' : ''}"><i>${S.badges[id] ? '★' : '☆'}</i><b>${b.name}</b><span>${b.desc}</span></div>`).join('')}</div>
    <h2 class="sec">Przenieś postęp</h2>
    <p class="mute" style="margin:0">Nie ma kont: postęp żyje w tej przeglądarce. Skopiuj kod i wklej go na innym urządzeniu.</p>
    <button class="btn cyan" id="exp">Kopiuj kod postępu</button>
    <textarea id="code" placeholder="Wklej tutaj kod postępu z innego urządzenia" aria-label="Kod postępu"></textarea>
    <button class="btn alt" id="imp">Wczytaj kod</button>
    <h2 class="sec">Ustawienia</h2>
    <span class="mute">Poziom trudności walk</span>
    ${diffHTML()}
    <span class="mute">Twój nick</span>
    <form id="nf" class="row" style="flex-wrap:nowrap"><input id="nick" maxlength="20" value="${esc(S.nick)}" aria-label="Nick"><button class="btn alt">Zapisz</button></form>
    <span class="mute">Imię lisa</span>
    <form id="ff" class="row" style="flex-wrap:nowrap"><input id="foxn" maxlength="16" value="${esc(foxName())}" aria-label="Imię lisa"><button class="btn alt">Zapisz</button></form>
    <div id="rz"><button class="btn alt" id="rst">Zacznij od zera</button></div>
  </div>`;
  $('#exp').onclick = async () => {
    const code = exportCode();
    $('#code').value = code;
    try { await navigator.clipboard.writeText(code); toast('Skopiowano kod postępu'); }
    catch (e) { $('#code').select(); toast('Zaznaczono kod: skopiuj go ręcznie'); }
  };
  $('#imp').onclick = () => {
    try { importCode($('#code').value); toast('Postęp wczytany!'); hud(); profile(); }
    catch (e) { toast('Ten kod nie działa'); }
  };
  bindDiff(profile);
  $$('.wr button').forEach(b => b.onclick = () => { sfx.tap(); equip(b.dataset.s, b.dataset.id || null); hud(); profile(); });
  $('#ff').onsubmit = e => { e.preventDefault(); S.fox.name = $('#foxn').value.trim() || 'Lis'; save(); toast('Zapisano'); hud(); profile(); };
  $('#nf').onsubmit = e => { e.preventDefault(); S.nick = $('#nick').value.trim() || 'Łowca'; save(); toast('Zapisano'); profile(); };
  $('#rst').onclick = () => {
    $('#rz').innerHTML = `<div class="card stack"><b>Na pewno? Stracisz cały postęp.</b><div class="row">
      <button class="btn" id="yes">Tak, kasuj</button><button class="btn alt" id="no">Anuluj</button></div></div>`;
    $('#yes').onclick = () => { reset(); hud(); location.hash = 'mapa'; route(); };
    $('#no').onclick = profile;
  };
}

// ---------- router (#mapa, #lekcja-ID, #trening-ID, #walka-ID-ETAP, #dex, #profil) ----------
function route() {
  const h = location.hash.slice(1) || 'mapa';
  const [p, a, b] = h.split('-');
  view.classList.remove('flash');
  $$('#tabs a').forEach(x => x.classList.toggle('on', x.dataset.t === (p === 'raport' ? 'dex' : p) || (!['dex', 'raport', 'profil', 'nagroda'].includes(p) && x.dataset.t === 'mapa')));
  careTick();
  if (!S.nick && p !== 'profil') welcome();
  else if (!S.fox.name) nameFox();
  else if (!S.story.intro) shortProlog();
  else if (p === 'kapsula') capsule();
  else if (p === 'nagroda') reward();
  else if (p === 'historia') { const r = REGIONS.find(x => x.id === a); if (r?.story && regionUnlocked(r)) story(r); else map(); }
  else if (p === 'lekcja') lessonScreen(a);
  else if (p === 'trening') {
    const f = findLesson(a);
    if (!f) map(); else training(view, { lesson: f.lesson, next: nextHref(f.lesson, f.lesson.stages[0]) });
  } else if (p === 'walka') {
    const f = findLesson(a);
    const i = f ? f.lesson.stages.findIndex(s => s.id === b) : -1;
    if (i < 0 || !stageOpen(f.lesson, i) || !regionUnlocked(f.region)) lessonScreen(a);
    else { const st = f.lesson.stages[i]; (st.mode === 'quiz' ? quiz : battle)(view, { lesson: f.lesson, stage: st, next: nextHref(f.lesson, st), onDone: hud }); }
  } else if (p === 'dex') dex();
  else if (p === 'raport') report();
  else if (p === 'profil') profile();
  else map();
  hud();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
mountFeedback();
route();
