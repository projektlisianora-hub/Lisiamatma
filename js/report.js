// Raport w Dexie: podsumowanie wyników i sugestie, co powtórzyć.
import { REGIONS } from './content/world.js';
import { S, stage, foxName } from './state.js';
import { bitSay, esc } from './ui.js';

const sec = ms => (ms / 1000).toFixed(1).replace('.', ',');
const RATE = ['bardzo łatwe', 'łatwe', 'w sam raz', 'trudne', 'bardzo trudne'];

function lessonStats(l) {
  const a = { att: 0, wins: 0, losses: 0, starSum: 0, ms: 0, steps: 0, mistakes: 0, ratings: [] };
  for (const st of l.stages) {
    if (st.kind !== 'battle') continue;
    const s = S.stats[`${l.id}/${st.id}`];
    if (!s) continue;
    for (const k of ['att', 'wins', 'losses', 'starSum', 'ms', 'steps', 'mistakes']) a[k] += s[k] || 0;
    a.ratings.push(...(s.ratings || []));
  }
  if (!a.att) return null;
  return {
    ...a,
    stars: a.wins ? a.starSum / a.wins : 0,
    lossRate: a.losses / a.att,
    sps: a.steps ? a.ms / a.steps : 0,
    mps: a.steps ? a.mistakes / a.steps : 0,
    rating: a.ratings.length ? a.ratings.reduce((x, y) => x + y, 0) / a.ratings.length : null,
  };
}

export function buildReport() {
  const rows = [];
  for (const r of REGIONS) for (const l of r.lessons || []) {
    const s = lessonStats(l);
    if (s) rows.push({ region: r, lesson: l, s });
  }
  if (!rows.length) return null;
  const spsList = rows.map(x => x.s.sps).filter(Boolean).sort((a, b) => a - b);
  const median = spsList[Math.floor(spsList.length / 2)] || 1;
  for (const x of rows) {
    const s = x.s;
    const slow = Math.max(0, Math.min(1, s.sps / median - 1));
    const parts = [
      [0.25, 1 - s.stars / 3], [0.25, s.lossRate], [0.15, slow], [0.15, Math.min(1, s.mps * 3)],
    ];
    if (s.rating != null) parts.push([0.35, (s.rating - 1) / 4]);
    const w = parts.reduce((a, p) => a + p[0], 0);
    x.score = parts.reduce((a, p) => a + p[0] * p[1], 0) / w;
    x.reasons = [
      s.rating != null && s.rating >= 3.5 && `oceniasz jako ${RATE[Math.round(s.rating) - 1]}`,
      s.lossRate >= 0.3 && `${s.losses} ${s.losses === 1 ? 'przegrana walka' : 'przegrane walki'}`,
      s.wins && s.stars < 2 && 'mało gwiazdek',
      slow > 0.3 && 'wolniejsze tempo niż zwykle',
      s.mps > 0.25 && 'sporo pomyłek',
    ].filter(Boolean);
  }
  const all = rows.reduce((a, x) => {
    for (const k of ['att', 'wins', 'losses', 'starSum', 'ms', 'steps', 'mistakes']) a[k] += x.s[k];
    a.ratings.push(...x.s.ratings);
    return a;
  }, { att: 0, wins: 0, losses: 0, starSum: 0, ms: 0, steps: 0, mistakes: 0, ratings: [] });
  const weak = rows.filter(x => x.score >= 0.3 && x.reasons.length).sort((a, b) => b.score - a.score).slice(0, 3);
  const strong = rows.filter(x => x.s.stars >= 2.6 && x.s.lossRate === 0 && (x.s.rating == null || x.s.rating <= 2.5)).sort((a, b) => a.score - b.score).slice(0, 3);
  return { rows, all, weak, strong };
}

function regionBars() {
  return REGIONS.filter(r => r.lessons).map(r => {
    const st = r.lessons.flatMap(l => l.stages.map(s => stage(l.id, s.id).wins > 0));
    const pct = Math.round(100 * st.filter(Boolean).length / st.length);
    return `<div class="rbar"><span>${r.name}</span><div><i style="width:${pct}%;background:${r.color}"></i></div><b>${pct}%</b></div>`;
  }).join('');
}

export function reportHTML() {
  const R = buildReport();
  const name = esc(foxName());
  if (!R) return `${bitSay(`Na razie nie mam danych. Stocz kilka walk i oceń, jak Ci poszło, a przygotuję Twój raport. ${name} wszystko zapisuje!`)}
    <h2 class="sec">Postęp w krainach</h2>${regionBars()}`;
  const a = R.all;
  const avgRating = a.ratings.length ? (a.ratings.reduce((x, y) => x + y, 0) / a.ratings.length) : null;
  const tip = R.weak.length
    ? `Najwięcej zyskasz, powtarzając: <b>${R.weak.map(x => x.lesson.name).join('</b>, <b>')}</b>. Zacznij od treningu, potem walcz na łatwym poziomie.`
    : 'Świetnie idzie! Nie widzę słabych punktów. Spróbuj poziomu Trudny albo idź dalej.';
  return `
    ${bitSay(tip, R.weak.length ? '' : 'good', R.weak.length ? 'ok' : 'wow')}
    <div class="kpis">
      <div><b>${a.att}</b><span>walk</span></div>
      <div><b>${Math.round(100 * a.wins / a.att)}%</b><span>wygranych</span></div>
      <div><b>${a.wins ? (a.starSum / a.wins).toFixed(1).replace('.', ',') : '–'}</b><span>śr. gwiazdek</span></div>
      <div><b>${a.steps ? sec(a.ms / a.steps) : '–'} s</b><span>na krok</span></div>
      <div><b>${Math.round(a.ms / 60000)} min</b><span>w walce</span></div>
      <div><b>${avgRating ? avgRating.toFixed(1).replace('.', ',') : '–'}</b><span>śr. trudność</span></div>
    </div>
    ${R.weak.length ? `<h2 class="sec">Do powtórki</h2><div class="stack">${R.weak.map(x => `
      <div class="card weak"><b>${x.lesson.name}</b><span class="mute">${x.region.name}</span>
        <div class="why">${x.reasons.map(t => `<span>${t}</span>`).join('')}</div>
        <div class="row"><a class="btn cyan" href="#trening-${x.lesson.id}">Powtórz trening</a><a class="btn alt" href="#lekcja-${x.lesson.id}">Walcz</a></div></div>`).join('')}</div>` : ''}
    ${R.strong.length ? `<h2 class="sec">Mocne strony</h2><div class="chips strong">${R.strong.map(x => `<span>${x.lesson.name}</span>`).join('')}</div>` : ''}
    <h2 class="sec">Postęp w krainach</h2>${regionBars()}
    <h2 class="sec">Wszystkie lekcje</h2>
    <div class="stack">${R.rows.map(x => {
      const s = x.s;
      return `<div class="lrow"><b>${x.lesson.name}</b>
        <div class="lgrid"><span>gwiazdki<b>${s.wins ? s.stars.toFixed(1).replace('.', ',') : '–'}</b></span><span>tempo<b>${s.sps ? sec(s.sps) + ' s' : '–'}</b></span>
        <span>podejścia<b>${s.att}</b></span><span>ocena<b>${s.rating != null ? s.rating.toFixed(1).replace('.', ',') : '–'}</b></span></div>
        <div class="meter" title="Im dłuższy pasek, tym więcej warto powtarzać"><i style="width:${Math.round(100 * x.score)}%"></i></div></div>`;
    }).join('')}</div>
    <p class="mute" style="font-size:13px">Pasek pod lekcją pokazuje, jak bardzo warto ją powtórzyć. Liczę go z Twoich ocen trudności, gwiazdek, przegranych, tempa i pomyłek.</p>`;
}
