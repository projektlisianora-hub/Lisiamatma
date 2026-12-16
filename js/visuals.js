// Wizualizacje matematyczne (HTML/SVG) używane w treningach i walkach.

// Ułamek „a/b” -> piętrowy zapis. Inne teksty bez zmian.
export function fmt(s) {
  return String(s)
    .replace(/\^\((−?\d+)\/(\d+)\)/g, '<sup>$1\u2044$2</sup>')
    .replace(/\^\(([^()<]+)\)/g, '<sup>$1</sup>')
    .replace(/\^(−?\d+|[a-z])/g, '<sup>$1</sup>')
    .replace(/(−?\d*)π\/(\d+)/g, '<span class="frac"><span>$1π</span><span>$2</span></span>')
    .replace(/(−?)√(\d+)\/(\d+)/g, '$1<span class="frac"><span>√$2</span><span>$3</span></span>')
    .replace(/(−?\d+)\/(\d+)/g, '<span class="frac"><span>$1</span><span>$2</span></span>');
}

// Liczba z odstępami co 3 cyfry: 12 345
export const spaced = n => {
  const neg = n < 0, s = String(Math.abs(n));
  return (neg ? '−' : '') + (s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : s);
};
export const signed = n => (n < 0 ? '−' + Math.abs(n) : String(n));

// Tablica kropek: rows × cols (mnożenie jako prostokąt)
export function dotArray(rows, cols, hl = 0) {
  const r = 9, gap = 26, w = cols * gap + 10, h = rows * gap + 10;
  let dots = '';
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++)
    dots += `<circle cx="${18 + x * gap}" cy="${18 + y * gap}" r="${r}" fill="${y < hl ? 'var(--pink)' : 'var(--cyan)'}"/>`;
  return `<svg class="vis" viewBox="0 0 ${w + 14} ${h + 14}" style="max-width:${Math.min(340, (w + 14) * 1.2)}px" role="img" aria-label="${rows} rzędów po ${cols}">${dots}</svg>`;
}

// Tabela wartości pozycyjnej
const PLACES = ['jedności', 'dziesiątki', 'setki', 'tysiące', 'dz. tysięcy', 's. tysięcy', 'miliony'];
export function placeValue(n, hlPos = -1) {
  const d = String(n).split('').reverse();
  const cells = d.map((c, i) => `<div class="pv ${i === hlPos ? 'on' : ''}"><b>${c}</b><span>${PLACES[i]}</span></div>`).reverse().join('');
  return `<div class="pvrow">${cells}</div>`;
}

// Oś liczbowa od a do b, ze startem i ruchem (strzałka)
export function numberLine(a, b, from = null, to = null, marks = []) {
  const W = 340, pad = 16, step = (W - 2 * pad) / (b - a);
  const X = v => pad + (v - a) * step;
  let ticks = '';
  for (let v = a; v <= b; v++) {
    const big = v === 0 || v % 5 === 0;
    ticks += `<line x1="${X(v)}" x2="${X(v)}" y1="${big ? 44 : 48}" y2="${big ? 60 : 56}" stroke="${v === 0 ? 'var(--ink)' : 'var(--mute)'}" stroke-width="${v === 0 ? 2.5 : 1.5}"/>`;
    if (big || b - a <= 12) ticks += `<text x="${X(v)}" y="76" text-anchor="middle" font-size="12" fill="${v === 0 ? 'var(--ink)' : 'var(--mute)'}">${signed(v)}</text>`;
  }
  let arrow = '';
  if (from !== null && to !== null && from !== to) {
    const y = 34, x1 = X(from), x2 = X(to), dir = Math.sign(x2 - x1);
    arrow = `<path d="M${x1} ${y + 18} Q ${(x1 + x2) / 2} ${y - 22} ${x2} ${y + 12}" fill="none" stroke="var(--pink)" stroke-width="3"/>
      <path d="M${x2} ${y + 16} l${-6 * dir} -10 l${8 * dir} 2 z" fill="var(--pink)"/>`;
  }
  const dots = [...(from !== null ? [[from, 'var(--cyan)']] : []), ...marks.map(m => [m, 'var(--lime)'])]
    .map(([v, c]) => `<circle cx="${X(v)}" cy="52" r="6" fill="${c}"/>`).join('');
  return `<svg class="vis" viewBox="0 0 ${W} 86" role="img" aria-label="Oś liczbowa">
    <line x1="4" x2="${W - 4}" y1="52" y2="52" stroke="var(--mute)" stroke-width="2"/><path d="M${W - 4} 52 l-8 -5 v10 z" fill="var(--mute)"/>
    ${ticks}${arrow}${dots}</svg>`;
}

// Pasek ułamka: n części, k zamalowanych
export function fracBar(k, n, color = 'var(--pink)') {
  const W = 320, w = W / n;
  return `<svg class="vis" viewBox="0 0 ${W + 4} 44" role="img" aria-label="${k} z ${n} części">${Array.from({ length: n }, (_, i) =>
    `<rect x="${2 + i * w}" y="2" width="${w}" height="40" fill="${i < k ? color : 'var(--panel2)'}" stroke="var(--ink)" stroke-width="2"/>`).join('')}</svg>`;
}

// Koło ułamka
export function fracPie(k, n) {
  const R = 60, c = 66;
  let s = '';
  for (let i = 0; i < n; i++) {
    const a1 = (i / n) * 2 * Math.PI - Math.PI / 2, a2 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    const p = n === 1 ? `<circle cx="${c}" cy="${c}" r="${R}"` :
      `<path d="M${c} ${c} L${c + R * Math.cos(a1)} ${c + R * Math.sin(a1)} A${R} ${R} 0 ${a2 - a1 > Math.PI ? 1 : 0} 1 ${c + R * Math.cos(a2)} ${c + R * Math.sin(a2)} Z"`;
    s += `${p} fill="${i < k ? 'var(--cyan)' : 'var(--panel2)'}" stroke="var(--ink)" stroke-width="2"/>`;
  }
  return `<svg class="vis" viewBox="0 0 132 132" style="max-width:150px" role="img" aria-label="${k} z ${n} części koła">${s}</svg>`;
}

// Model pola: a × (b + c) jako prostokąt podzielony na dwie części
export function areaModel(a, b, c) {
  const W = 300, H = 90, wb = W * b / (b + c);
  return `<svg class="vis" viewBox="0 0 ${W + 40} ${H + 40}" role="img" aria-label="Model pola">
    <rect x="30" y="10" width="${wb}" height="${H}" fill="#ff3df244" stroke="var(--pink)" stroke-width="2"/>
    <rect x="${30 + wb}" y="10" width="${W - wb}" height="${H}" fill="#33f0ff44" stroke="var(--cyan)" stroke-width="2"/>
    <text x="16" y="${10 + H / 2 + 5}" text-anchor="middle" fill="var(--ink)" font-weight="700">${a}</text>
    <text x="${30 + wb / 2}" y="${H + 30}" text-anchor="middle" fill="var(--pink)" font-weight="700">${b}</text>
    <text x="${30 + wb + (W - wb) / 2}" y="${H + 30}" text-anchor="middle" fill="var(--cyan)" font-weight="700">${c}</text>
    <text x="${30 + wb / 2}" y="${10 + H / 2 + 6}" text-anchor="middle" fill="var(--ink)" font-size="16">${a}×${b}</text>
    <text x="${30 + wb + (W - wb) / 2}" y="${10 + H / 2 + 6}" text-anchor="middle" fill="var(--ink)" font-size="16">${a}×${c}</text></svg>`;
}

// Dwa „sygnały” migające co a i co b — wspólne momenty = wielokrotności wspólne (NWW)
export function rhythm(a, b, upto) {
  const W = 330, s = (W - 20) / upto;
  const row = (k, y, col) => Array.from({ length: upto + 1 }, (_, i) =>
    `<circle cx="${10 + i * s}" cy="${y}" r="${i % k === 0 && i > 0 ? 6 : 2}" fill="${i % k === 0 && i > 0 ? col : 'var(--line)'}"/>`).join('');
  let both = '';
  for (let i = 1; i <= upto; i++) if (i % a === 0 && i % b === 0)
    both += `<line x1="${10 + i * s}" x2="${10 + i * s}" y1="8" y2="62" stroke="var(--lime)" stroke-width="2" stroke-dasharray="3 3"/>`;
  return `<svg class="vis" viewBox="0 0 ${W} 72" role="img" aria-label="Rytm co ${a} i co ${b}">${both}${row(a, 22, 'var(--pink)')}${row(b, 48, 'var(--cyan)')}</svg>`;
}
