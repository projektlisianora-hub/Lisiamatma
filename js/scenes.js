// Ilustracje do fabuły (SVG rysowane kodem).
import { foxSVG } from './art.js';
import { monsterSVG } from './art.js';
import { MONSTERS } from './content/world.js';

const frame = (inner, bg = '#140a2e') => `<svg viewBox="0 0 340 200" class="scene" role="img" aria-hidden="true"><rect width="340" height="200" fill="${bg}"/>${inner}</svg>`;
const digits = (n, seed = 1, color = '#33f0ff') => Array.from({ length: n }, (_, i) => {
  const x = (i * 73 + seed * 31) % 330 + 5, y = (i * 47 + seed * 13) % 190 + 8;
  return `<text x="${x}" y="${y}" font-family="Chakra Petch,monospace" font-size="${10 + (i % 4) * 4}" fill="${color}" opacity="${0.25 + (i % 5) * 0.12}">${'0123456789+−×÷=√π'[i % 17]}</text>`;
}).join('');

export function sceneSVG(name, look) {
  if (name === 'room') return frame(`<rect x="0" y="150" width="340" height="50" fill="#2a1a10"/>
    <rect x="110" y="70" width="120" height="78" rx="6" fill="#0b0716" stroke="#33f0ff" stroke-width="3"/><text x="170" y="104" text-anchor="middle" fill="#33f0ff" font-size="16" font-family="Chakra Petch,monospace">x² − 5x + 6</text>
    <text x="170" y="128" text-anchor="middle" fill="#ff3df2" font-size="14" font-family="Chakra Petch,monospace">= ?</text><rect x="160" y="148" width="20" height="6" fill="#33f0ff"/>
    <path d="M270 150 L282 90 L300 84" stroke="#ffb02e" stroke-width="4" fill="none"/><path d="M290 80 l26 6 l-8 14 z" fill="#ffb02e"/><circle cx="302" cy="98" r="20" fill="#ffb02e" opacity=".2"/>
    <rect x="30" y="20" width="60" height="44" fill="#0d1a3a" stroke="#3a2d66"/><circle cx="72" cy="34" r="6" fill="#fff" opacity=".7"/>`, '#1d1030');
  if (name === 'warp') return frame(`${Array.from({ length: 7 }, (_, i) => `<circle cx="170" cy="100" r="${15 + i * 14}" fill="none" stroke="${i % 2 ? '#ff3df2' : '#33f0ff'}" stroke-width="2" stroke-dasharray="${4 + i} ${6 + i}" opacity="${1 - i * 0.12}"/>`).join('')}${digits(40, 3, '#ffffff')}`, '#0b0618');
  if (name === 'ruins' || name === 'crash' || name === 'monsters') {
    const city = `<g fill="#1e0b3d" stroke="#5b2d8a" stroke-width="1.2"><path d="M10 200 V110 h30 v-20 l6 -6 v116 z"/><path d="M60 200 V70 h28 l8 18 v112 z"/><path d="M110 200 V120 h44 v80 z"/><path d="M168 200 V50 h30 v30 l-8 6 v114 z"/><path d="M215 200 V95 h40 v105 z"/><path d="M270 200 V65 l14 -10 l14 10 v135 z"/><path d="M310 200 V120 h26 v80 z"/></g>
      <text x="232" y="88" fill="#ff2e5b" font-size="13" font-family="Chakra Petch,monospace" opacity=".9">2089</text>${digits(18, 7, '#ff3df2')}`;
    if (name === 'ruins') return frame(city);
    if (name === 'crash') return frame(`${city}<rect x="0" y="0" width="340" height="200" fill="#ff2e5b" opacity=".12"/>
      <text x="170" y="118" text-anchor="middle" fill="#ff2e5b" font-size="64" font-weight="700" font-family="Chakra Petch,monospace" style="filter:drop-shadow(0 0 8px #ff2e5b)">1 ÷ 0</text>
      <text x="170" y="150" text-anchor="middle" fill="#fff" font-size="13" font-family="Chakra Petch,monospace">ERROR · ERROR · ERROR</text>`);
    const m = ['mnozak', 'nawiasaurus', 'lewoskret'].map(id => monsterSVG(MONSTERS[id]).replace('<svg ', '<svg width="120" height="120" '));
    return frame(`${city}<g transform="translate(10,60)">${m[0]}</g><g transform="translate(110,40)">${m[1]}</g><g transform="translate(210,60)">${m[2]}</g>`);
  }
  const fox = foxSVG(150, name === 'capsule' ? 'wow' : 'ok', look).replace('<svg ', '<svg x="95" y="30" ');
  if (name === 'capsule') return frame(`${Array.from({ length: 3 }, (_, i) => `<circle cx="170" cy="105" r="${80 + i * 10}" fill="none" stroke="#b6ff3b" stroke-width="2" stroke-dasharray="3 9" opacity="${0.8 - i * 0.2}"/>`).join('')}${fox}
    <text x="170" y="196" text-anchor="middle" fill="#b6ff3b" font-size="12" font-family="Chakra Petch,monospace">CHRONOMETR · 2089 → 2026</text>`);
  return frame(`<path d="M0 170 Q60 150 120 172 T240 165 T340 172 V200 H0 Z" fill="#1e0b3d"/>${digits(10, 5, '#33f0ff')}<path d="M30 190 Q60 120 40 60 M300 190 Q280 140 310 80" stroke="#3a2d66" stroke-width="5" fill="none"/>${fox}`);
}
