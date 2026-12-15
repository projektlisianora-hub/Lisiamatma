import { ITEMS, FURS } from './content/items.js';
// Grafika wektorowa: cyber-potwory i lis gracza. Wszystko rysowane kodem (SVG).

let uid = 0;

function eyesSVG(n, cx, cy, spread, r, color) {
  const xs = n === 1 ? [0] : n === 2 ? [-1, 1] : n === 3 ? [-1.2, 0, 1.2] : [-1.5, -0.5, 0.5, 1.5];
  return xs.map((k, i) => {
    const x = cx + k * spread, y = cy + (n === 3 && i === 1 ? -r * 0.9 : 0) + (n === 4 && (i === 0 || i === 3) ? r * 0.5 : 0);
    return `<g class="eye"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.1}" fill="#0b0716" stroke="${color}" stroke-width="2.5"/>
      <circle cx="${x + r * 0.2}" cy="${y + r * 0.1}" r="${r * 0.45}" fill="${color}"/>
      <circle cx="${x + r * 0.35}" cy="${y - r * 0.15}" r="${r * 0.16}" fill="#fff"/></g>`;
  }).join('');
}

export function monsterSVG(m, opts = {}) {
  const id = 'm' + (++uid);
  const evo = !!opts.evolved;
  const c = m.color, c2 = m.color2;
  const defs = `<defs>
    <linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset="1" stop-color="${c2}"/></linearGradient>
    <radialGradient id="${id}a"><stop offset="0" stop-color="${c}" stop-opacity=".45"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
    <filter id="${id}f" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>`;
  const aura = `<circle cx="100" cy="108" r="${evo ? 92 : 80}" fill="url(#${id}a)"/>` +
    (evo ? `<circle cx="100" cy="108" r="86" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="4 8" class="spin"/>` : '');
  const body = `fill="url(#${id}g)" stroke="${c}" stroke-width="3" filter="url(#${id}f)"`;
  let shape = '', face = '', extra = '';
  const glyph = (y, size) => `<text x="100" y="${y}" text-anchor="middle" font-family="Chakra Petch, monospace" font-weight="700" font-size="${size}" fill="#0b0716" opacity=".75">${m.glyph}</text>`;
  const horns = evo ? `<path d="M62 52 L48 18 L76 44 Z M138 52 L152 18 L124 44 Z" fill="${c}" filter="url(#${id}f)"/>` : '';

  if (m.shape === 'hex') {
    extra = `<path d="M70 160 l-6 22 h16 z M130 160 l6 22 h-16 z" fill="${c2}" stroke="${c}" stroke-width="2"/>
      <path d="M85 50 l7 -18 l7 18 M101 50 l7 -18 l7 18" fill="${c}" stroke="${c}" stroke-width="2"/>`;
    shape = `<polygon points="100,42 158,74 158,140 100,172 42,140 42,74" ${body}/>`;
    face = eyesSVG(2, 100, 96, 24, 13, '#fff') + `<path d="M78 126 q22 16 44 0" fill="none" stroke="#0b0716" stroke-width="4" stroke-linecap="round"/>
      <path d="M86 128 l4 6 l4 -5 M106 129 l4 5 l4 -6" fill="#fff"/>` + glyph(160, 22);
  } else if (m.shape === 'diamond') {
    extra = `<path d="M30 110 q-14 -20 4 -38 M170 110 q14 -20 -4 -38" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
    shape = `<polygon points="100,28 168,108 100,184 32,108" ${body}/>`;
    face = eyesSVG(3, 100, 100, 24, 11, '#fff') + `<path d="M82 134 h36" stroke="#0b0716" stroke-width="5" stroke-linecap="round"/>` + glyph(166, 22);
  } else if (m.shape === 'blob') {
    extra = `<text x="22" y="138" font-family="Chakra Petch, monospace" font-size="90" font-weight="700" fill="${c}" filter="url(#${id}f)">(</text>
      <text x="148" y="138" font-family="Chakra Petch, monospace" font-size="90" font-weight="700" fill="${c}" filter="url(#${id}f)">)</text>`;
    shape = `<path d="M100 40 C150 40 160 80 158 116 C156 160 130 178 100 178 C70 178 44 160 42 116 C40 80 50 40 100 40 Z" ${body}/>`;
    face = eyesSVG(2, 100, 98, 22, 14, '#fff') + `<path d="M80 130 q20 -10 40 0 q-20 18 -40 0 Z" fill="#0b0716"/>` + glyph(164, 20);
  } else if (m.shape === 'square') {
    extra = `<path d="M100 44 V20" stroke="${c}" stroke-width="4"/><circle cx="100" cy="16" r="7" fill="${c}" filter="url(#${id}f)"/>
      <rect x="22" y="96" width="18" height="34" rx="6" fill="${c2}" stroke="${c}" stroke-width="2"/><rect x="160" y="96" width="18" height="34" rx="6" fill="${c2}" stroke="${c}" stroke-width="2"/>
      <rect x="66" y="166" width="18" height="18" rx="4" fill="${c2}" stroke="${c}" stroke-width="2"/><rect x="116" y="166" width="18" height="18" rx="4" fill="${c2}" stroke="${c}" stroke-width="2"/>`;
    shape = `<rect x="40" y="44" width="120" height="124" rx="22" ${body}/>`;
    face = eyesSVG(m.eyes, 100, 92, 22, 12, '#fff') + `<rect x="74" y="120" width="52" height="12" rx="6" fill="#0b0716"/>` + glyph(158, 20);
  } else if (m.shape === 'tri') {
    extra = `<path d="M60 160 l-10 22 h18 z M140 160 l10 22 h-18 z" fill="${c2}" stroke="${c}" stroke-width="2"/>`;
    shape = `<path d="M100 26 L172 166 Q174 172 166 172 H34 Q26 172 28 166 Z" stroke-linejoin="round" ${body}/>`;
    face = eyesSVG(1, 100, 112, 0, 20, '#fff') + `<path d="M84 144 q16 10 32 0" fill="none" stroke="#0b0716" stroke-width="4" stroke-linecap="round"/>` + glyph(164, 18);
  } else if (m.shape === 'orb') {
    extra = `<ellipse cx="100" cy="108" rx="92" ry="20" fill="none" stroke="${c}" stroke-width="3" opacity=".7" transform="rotate(-14 100 108)"/>`;
    shape = `<circle cx="100" cy="106" r="64" ${body}/>`;
    face = eyesSVG(m.eyes, 100, 96, 22, 12, '#fff') + `<path d="M80 128 q20 14 40 0" fill="none" stroke="#0b0716" stroke-width="4" stroke-linecap="round"/>` + glyph(160, 18);
  } else {
    extra = `<path d="M50 70 L40 24 L70 56 L84 14 L100 50 L116 14 L130 56 L160 24 L150 70 Z" fill="${c}" stroke="${c2}" stroke-width="2" filter="url(#${id}f)"/>
      <path d="M36 120 q-26 10 -22 40 q14 -14 30 -12 M164 120 q26 10 22 40 q-14 -14 -30 -12" fill="${c2}" stroke="${c}" stroke-width="3"/>`;
    shape = `<path d="M100 54 C160 54 176 96 172 130 C168 168 136 186 100 186 C64 186 32 168 28 130 C24 96 40 54 100 54 Z" ${body}/>`;
    face = eyesSVG(4, 100, 104, 22, 11, '#fff') +
      `<path d="M62 140 q38 30 76 0 Z" fill="#0b0716"/><path d="M70 142 l6 10 l6 -8 l6 10 l6 -9 l6 9 l6 -10 l6 8 l6 -10 l6 9" fill="none" stroke="#fff" stroke-width="2.5"/>` + glyph(178, 18);
  }
  return `<svg viewBox="0 0 200 200" class="monster ${evo ? 'evo' : ''}" role="img" aria-label="${m.name}">${defs}${aura}${extra}${horns}<g class="bodyg">${shape}${face}</g></svg>`;
}

export function silhouetteSVG() {
  return `<svg viewBox="0 0 200 200" class="monster sil" role="img" aria-label="Nieznany potwór">
    <path d="M100 40 C150 40 160 80 158 116 C156 160 130 178 100 178 C70 178 44 160 42 116 C40 80 50 40 100 40 Z" fill="#2a2140" stroke="#3d3160" stroke-width="3"/>
    <text x="100" y="130" text-anchor="middle" font-family="Chakra Petch, monospace" font-size="60" font-weight="700" fill="#4b3d75">?</text></svg>`;
}

// Lis gracza — rośnie z poziomem (stage 0–3) i nosi przedmioty (look.eq).

export function foxSVG(size = 64, mood = 'ok', look = {}) {
  const id = 'f' + (++uid);
  const stage = look.stage ?? 1;
  const eq = look.eq || {};
  const furKey = eq.fur ? ITEMS[eq.fur]?.fur : 'orange';
  const [f1, f2] = FURS[furKey] || FURS.orange;
  const it = slot => (eq[slot] && ITEMS[eq[slot]]?.svg) || '';
  const mouth = mood === 'sad' ? 'M42 72 q8 -6 16 0' : mood === 'wow' ? 'M46 70 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0' : 'M40 68 q10 9 20 0';
  // proporcje: szczeniak ma krótsze uszy i większe oczy
  const ear = [`M20 22 L36 38 L24 48 Z M80 22 L64 38 L76 48 Z`, `M14 10 L36 34 L22 46 Z M86 10 L64 34 L78 46 Z`,
    `M10 2 L36 34 L20 46 Z M90 2 L64 34 L80 46 Z`, `M10 2 L36 34 L20 46 Z M90 2 L64 34 L80 46 Z`][stage];
  const inner = [`M24 28 L33 38 L27 43 Z M76 28 L67 38 L73 43 Z`, `M20 18 L32 33 L24 40 Z M80 18 L68 33 L76 40 Z`,
    `M17 11 L32 33 L23 41 Z M83 11 L68 33 L77 41 Z`, `M17 11 L32 33 L23 41 Z M83 11 L68 33 L77 41 Z`][stage];
  const head = stage === 0
    ? `M50 28 C76 28 88 44 88 58 C88 72 70 86 50 90 C30 86 12 72 12 58 C12 44 24 28 50 28 Z`
    : `M50 24 C74 24 88 40 88 54 C88 66 70 84 50 90 C30 84 12 66 12 54 C12 40 26 24 50 24 Z`;
  const eyes = it('eyes') || (stage === 0
    ? `<circle cx="36" cy="50" r="7" fill="#12051d"/><circle cx="64" cy="50" r="7" fill="#12051d"/><circle cx="38" cy="48" r="2.5" fill="#fff"/><circle cx="66" cy="48" r="2.5" fill="#fff"/>`
    : `<rect x="24" y="40" width="52" height="14" rx="7" fill="#0b0716" stroke="#33f0ff" stroke-width="2"/><rect x="30" y="44" width="14" height="6" rx="3" fill="#33f0ff"/><rect x="56" y="44" width="14" height="6" rx="3" fill="#33f0ff"/>`);
  const tufts = stage >= 2 ? `<path d="M12 56 l-8 4 l9 2 l-6 5 l10 -1 M88 56 l8 4 l-9 2 l6 5 l-10 -1" fill="${f2}" stroke="${f2}" stroke-width="1"/>` : '';
  const cyber = stage >= 3 ? `<path d="M50 26 v8 l-6 5 M50 34 l6 5" fill="none" stroke="#33f0ff" stroke-width="1.8" style="filter:drop-shadow(0 0 2px #33f0ff)"/>
    <circle cx="11" cy="4" r="3" fill="#ff3df2" style="filter:drop-shadow(0 0 3px #ff3df2)"/><circle cx="89" cy="4" r="3" fill="#ff3df2" style="filter:drop-shadow(0 0 3px #ff3df2)"/>` : '';
  return `<svg viewBox="-4 -6 108 110" width="${size}" height="${size}" class="fox" role="img" aria-label="${look.name || 'Lis'}, cyber-lis">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient></defs>
    ${it('aura')}
    <path d="${ear}" fill="url(#${id})" stroke="#ffd2a8" stroke-width="2"/>
    <path d="${inner}" fill="#3a1030"/>
    ${tufts}
    <path d="${head}" fill="url(#${id})" stroke="#ffd2a8" stroke-width="2"/>
    <path d="M22 62 C30 74 40 82 50 90 C60 82 70 74 78 62 C66 68 58 64 50 64 C42 64 34 68 22 62 Z" fill="#fff1e4"/>
    ${cyber}
    ${eyes}
    <circle cx="50" cy="62" r="4" fill="#0b0716"/>
    <path d="${mouth}" fill="none" stroke="#0b0716" stroke-width="3" stroke-linecap="round"/>
    ${it('neck')}${it('head')}
  </svg>`;
}
