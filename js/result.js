// Wspólny ekran końca walki (wygrana / przegrana) dla wszystkich typów walk.
import { MONSTERS, REGIONS } from './content/world.js';
import { monsterSVG } from './art.js';
import { S, addXP, recordWin, giveBadge, BADGES, levelOf, rankOf, diff, foxName } from './state.js';
import { sfx } from './sound.js';
import { $, bitSay, starsHTML } from './ui.js';

// r: { lesson, stage, next, retry, onDone, mistakes, xp, maxCombo, crits, newBadges, evolvedBefore }
export function winScreen(view, r) {
  const { lesson, stage } = r;
  const m = MONSTERS[stage.monster];
  sfx.win();
  const stars = r.mistakes === 0 ? 3 : r.mistakes === 1 ? 2 : 1;
  const firstCatch = !S.dex[stage.monster];
  let xp = r.xp + stars * 10;
  if (stage.boss) xp = Math.round(xp * 1.5);
  xp = Math.round(xp * diff().xp);
  const { evolved: evoNow } = recordWin(lesson.id, stage.id, stars, stage.monster);
  const lvlUp = addXP(xp);
  const nb = r.newBadges || [];
  if (giveBadge('pierwsza')) nb.push('pierwsza');
  if (stars === 3 && giveBadge('czysto')) nb.push('czysto');
  if (r.crits >= 5 && giveBadge('krytyk')) nb.push('krytyk');
  if (stage.badge && giveBadge(stage.badge)) nb.push(stage.badge);
  if (evoNow && giveBadge('ewolucja')) nb.push('ewolucja');
  if (lvlUp) setTimeout(sfx.level, 700);
  const lvl = levelOf(S.xp);
  view.innerHTML = `<div class="result">
    <h1>${stage.boss ? 'BOSS POKONANY!' : 'Wygrana!'}</h1>
    <div class="mon">${monsterSVG(m, { evolved: evoNow || r.evolvedBefore })}</div>
    <div class="big">${starsHTML(stars)}</div>
    ${firstCatch ? `<div class="newbadge"><b>${m.name}</b> trafia do Twojego Dexu!</div>` : ''}
    ${evoNow ? `<div class="newbadge">Ewolucja! <b>${m.name}</b> zmienia się w <b>${m.evo}</b>!</div>` : ''}
    ${lvlUp ? `<div class="newbadge">Awans! Poziom <b>${lvl}</b> · ${rankOf(lvl)}</div>` : ''}
    ${nb.map(id => `<div class="newbadge">Nowa odznaka: <b>${BADGES[id].name}</b> · ${BADGES[id].desc}</div>`).join('')}
    ${stage.finale ? `<div class="newbadge">Kraina <b>${REGIONS.find(x => (x.lessons || []).includes(lesson))?.name || ''}</b> zamknięta! Następna kraina odblokowana.</div>` : ''}
    <div class="stats">
      <div><b>+${xp}</b><span>XP</span></div>
      <div><b>${r.maxCombo}</b><span>najdłuższe combo</span></div>
      <div><b>${r.crits}</b><span>krytyki</span></div>
    </div>
    ${bitSay(stars === 3 ? 'Ani jednego błędu. Szacun!' : stars === 2 ? 'Prawie idealnie. Zagrasz na 3 gwiazdki?' : 'Wygrana to wygrana! Powtórka da więcej gwiazdek.', 'good', 'wow')}
    ${S.fox.pending > 0 ? `<a class="btn cyan wide" href="#nagroda">${foxName()} czeka na nagrodę za awans!</a>` : ''}
    <div class="stack" style="width:100%">
      ${r.next ? `<a class="btn wide" href="${r.next}">Dalej</a>` : `<a class="btn wide" href="#mapa">Wróć na mapę</a>`}
      <button class="btn alt wide" id="again">Walcz jeszcze raz</button>
    </div></div>`;
  $('#again').onclick = r.retry;
  r.onDone?.();
}

export function loseScreen(view, r) {
  const m = MONSTERS[r.stage.monster];
  sfx.lose();
  view.innerHTML = `<div class="result">
    <h1>Potwór wygrał…</h1>
    <div class="mon">${monsterSVG(m, { evolved: r.evolvedBefore })}</div>
    <p class="mute">Tym razem. Zadane obrażenia: ${r.pct}%.</p>
    ${bitSay(r.tip || 'Każda porażka to trening. Spróbuj jeszcze raz!')}
    <div class="stack" style="width:100%">
      <button class="btn wide" id="again">Spróbuj jeszcze raz</button>
      <a class="btn alt wide" href="#trening-${r.lesson.id}">Powtórz trening</a>
    </div></div>`;
  $('#again').onclick = r.retry;
  r.onDone?.();
}
