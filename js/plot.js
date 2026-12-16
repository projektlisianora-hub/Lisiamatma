// Wykresy funkcji w SVG. Jeden kolor = jedno pojęcie w całej krainie:
// wykres: cyan, miejsca zerowe: lime, wierzchołek: pink, przecięcie z OY: amber, asymptota: red (przerywana).
export const C = { graph: '#33f0ff', graph2: '#ff3df2', zero: '#b6ff3b', vertex: '#ff3df2', yint: '#ffb02e', asym: '#ff2e5b', area: '#b6ff3b' };

const fmtN = v => (Number.isInteger(v) ? String(v) : String(+v.toFixed(2))).replace('-', '−').replace('.', ',');

/**
 * o: { x:[min,max], y:[min,max], fns:[{f, color, dash, from, to}], pts:[{x,y,color,label}], vlines:[{x,color,label}],
 *      hlines:[{y,...}], xbar:{from,to,color,label,openL,openR}, ybar:{...}, shade:{f, from, to, above}, xticks: [{v,label}], step }
 */
export function plot(o) {
  const W = 320, H = 260, pad = 22;
  const [x0, x1] = o.x, [y0, y1] = o.y;
  const sx = (W - 2 * pad) / (x1 - x0), sy = (H - 2 * pad) / (y1 - y0);
  const X = x => pad + (x - x0) * sx, Y = y => H - pad - (y - y0) * sy;
  const step = o.step || 1;
  let g = '';
  for (let v = Math.ceil(x0 / step) * step; v <= x1 + 1e-9; v += step) g += `<line x1="${X(v)}" x2="${X(v)}" y1="${pad / 2}" y2="${H - pad / 2}" stroke="#ffffff10"/>`;
  for (let v = Math.ceil(y0); v <= y1; v++) g += `<line x1="${pad / 2}" x2="${W - pad / 2}" y1="${Y(v)}" y2="${Y(v)}" stroke="#ffffff10"/>`;
  // osie
  const ax = y0 <= 0 && y1 >= 0 ? Y(0) : H - pad, ay = x0 <= 0 && x1 >= 0 ? X(0) : pad;
  g += `<line x1="${pad / 2}" x2="${W - 4}" y1="${ax}" y2="${ax}" stroke="var(--mute)" stroke-width="1.6"/><path d="M${W - 4} ${ax} l-7 -4 v8 z" fill="var(--mute)"/>
    <line x1="${ay}" x2="${ay}" y1="${H - pad / 2}" y2="4" stroke="var(--mute)" stroke-width="1.6"/><path d="M${ay} 4 l-4 7 h8 z" fill="var(--mute)"/>
    <text x="${W - 10}" y="${ax - 8}" font-size="12" fill="var(--mute)">x</text><text x="${ay + 8}" y="14" font-size="12" fill="var(--mute)">y</text>`;
  // podziałki
  const xt = o.xticks || [];
  if (!o.xticks) for (let v = Math.ceil(x0 / step) * step; v <= x1 + 1e-9; v += step) if (Math.abs(v) > 1e-9 && (x1 - x0) / step <= 12) xt.push({ v, label: fmtN(v) });
  for (const t of xt) g += `<line x1="${X(t.v)}" x2="${X(t.v)}" y1="${ax - 3}" y2="${ax + 3}" stroke="var(--mute)"/><text x="${X(t.v)}" y="${ax + 15}" font-size="10" text-anchor="middle" fill="var(--mute)">${t.label}</text>`;
  const ys = y1 - y0 > 12 ? 2 : 1;
  for (let v = Math.ceil(y0 / ys) * ys; v <= y1; v += ys) if (v !== 0) g += `<line x1="${ay - 3}" x2="${ay + 3}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--mute)"/><text x="${ay - 6}" y="${Y(v) + 3}" font-size="10" text-anchor="end" fill="var(--mute)">${fmtN(v)}</text>`;
  // cieniowanie (nierówności)
  if (o.shade) {
    const { f, from, to, color = C.area } = o.shade;
    let d = `M${X(from)} ${ax}`;
    for (let i = 0; i <= 60; i++) { const x = from + (to - from) * i / 60; d += ` L${X(x)} ${Y(Math.max(y0, Math.min(y1, f(x))))}`; }
    g += `<path d="${d} L${X(to)} ${ax} Z" fill="${color}" opacity=".22"/>`;
  }
  // przedziały na osiach (dziedzina, zbiór wartości)
  const bar = (b, vert) => {
    const c = b.color || C.zero;
    const lim = vert ? [y0, y1] : [x0, x1];
    const inf = { L: b.from <= lim[0], R: b.to >= lim[1] };
    b = { ...b, from: Math.max(b.from, lim[0]), to: Math.min(b.to, lim[1]) };
    if (!vert) return `<line x1="${X(b.from)}" x2="${X(b.to)}" y1="${ax}" y2="${ax}" stroke="${c}" stroke-width="6" opacity=".8"/>
      ${inf.L ? '' : `<circle cx="${X(b.from)}" cy="${ax}" r="5" fill="${b.openL ? 'var(--bg)' : c}" stroke="${c}" stroke-width="2"/>`}${inf.R ? '' : `<circle cx="${X(b.to)}" cy="${ax}" r="5" fill="${b.openR ? 'var(--bg)' : c}" stroke="${c}" stroke-width="2"/>`}`;
    return `<line x1="${ay}" x2="${ay}" y1="${Y(b.from)}" y2="${Y(b.to)}" stroke="${c}" stroke-width="6" opacity=".8"/>
      <circle cx="${ay}" cy="${Y(b.from)}" r="5" fill="${b.openL ? 'var(--bg)' : c}" stroke="${c}" stroke-width="2"/><circle cx="${ay}" cy="${Y(b.to)}" r="5" fill="${b.openR ? 'var(--bg)' : c}" stroke="${c}" stroke-width="2"/>`;
  };
  if (o.xbar) g += bar(o.xbar, false);
  for (const xb of o.xbars || []) g += bar(xb, false);
  if (o.ybar) g += bar(o.ybar, true);
  // asymptoty
  for (const v of o.vlines || []) g += `<line x1="${X(v.x)}" x2="${X(v.x)}" y1="4" y2="${H - 4}" stroke="${v.color || C.asym}" stroke-width="2" stroke-dasharray="6 5"/>`;
  for (const h of o.hlines || []) g += `<line x1="4" x2="${W - 4}" y1="${Y(h.y)}" y2="${Y(h.y)}" stroke="${h.color || C.asym}" stroke-width="2" stroke-dasharray="6 5"/>`;
  // funkcje
  for (const fn of o.fns || []) {
    const a = fn.from ?? x0, b = fn.to ?? x1, N = 240;
    let d = '', pen = false, prev = null;
    for (let i = 0; i <= N; i++) {
      const x = a + (b - a) * i / N, y = fn.f(x);
      const ok = Number.isFinite(y) && y > y0 - (y1 - y0) && y < y1 + (y1 - y0) && !(prev !== null && Math.abs(y - prev) > (y1 - y0) * 1.5);
      if (!ok) { pen = false; prev = Number.isFinite(y) ? y : null; continue; }
      d += `${pen ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(y).toFixed(1)} `; pen = true; prev = y;
    }
    g += `<path d="${d}" fill="none" stroke="${fn.color || C.graph}" stroke-width="3" ${fn.dash ? 'stroke-dasharray="6 5"' : ''} stroke-linejoin="round"/>`;
  }
  // punkty
  for (const p of o.pts || []) {
    g += p.hollow
      ? `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${p.r || 6}" fill="var(--bg)" stroke="${p.color || C.zero}" stroke-width="2.5"/>`
      : `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${p.r || 6}" fill="${p.color || C.zero}" stroke="#12051d" stroke-width="1.5" ${p.glow ? `style="filter:drop-shadow(0 0 5px ${p.color || C.zero})"` : ''}/>`;
    if (p.label) g += `<text x="${X(p.x) + (p.dx ?? 8)}" y="${Y(p.y) + (p.dy ?? -8)}" font-size="12" font-weight="700" fill="${p.color || C.zero}">${p.label}</text>`;
  }
  return `<svg class="vis plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.label || 'Wykres funkcji'}">${g}</svg>`;
}

// Suwak: zwraca HTML; wartości czytamy przez bindSliders
export const slider = (id, label, min, max, step, val) =>
  `<label class="sl"><span>${label} = <b id="${id}v">${fmtN(val)}</b></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;
export function bindSliders(el, ids, draw) {
  const read = () => Object.fromEntries(ids.map(id => [id, +el.querySelector('#' + id).value]));
  const upd = () => { const v = read(); for (const id of ids) el.querySelector(`#${id}v`).textContent = fmtN(v[id]); draw(v); };
  for (const id of ids) el.querySelector('#' + id).addEventListener('input', upd);
  upd();
}
export { fmtN };
