// Przedmioty dla lisa: tylko wygląd. Rysowane w układzie 0–100 (głowa lisa).
// slot: head | eyes | neck | aura | fur

export const SLOTS = { head: 'Głowa', eyes: 'Oczy', neck: 'Szyja', aura: 'Aura', fur: 'Futro' };

export const FURS = {
  orange: ['#ff9a3d', '#ff4f1f'], arctic: ['#f4f8ff', '#a9bde6'], night: ['#4a4266', '#1c1633'],
  neon: ['#5ff6ff', '#1b5bff'], pink: ['#ff8ae9', '#b31bff'], gold: ['#ffe57a', '#ff9f1c'],
};

export const ITEMS = {
  // głowa
  cap: { slot: 'head', name: 'Czapka z daszkiem', svg: `<path d="M26 30 Q50 6 74 30 Z" fill="#ff3df2" stroke="#12051d" stroke-width="2"/><path d="M60 28 Q82 26 90 33 Q76 36 62 33 Z" fill="#c21bb0" stroke="#12051d" stroke-width="2"/><circle cx="50" cy="12" r="3" fill="#33f0ff"/>` },
  crown: { slot: 'head', name: 'Korona', svg: `<path d="M30 28 L32 8 L41 20 L50 4 L59 20 L68 8 L70 28 Z" fill="#ffd23d" stroke="#a86b00" stroke-width="2"/><circle cx="50" cy="20" r="3" fill="#ff2e5b"/><circle cx="38" cy="24" r="2" fill="#33f0ff"/><circle cx="62" cy="24" r="2" fill="#33f0ff"/>` },
  phones: { slot: 'head', name: 'Słuchawki gracza', svg: `<path d="M16 52 Q16 14 50 14 Q84 14 84 52" fill="none" stroke="#1c1633" stroke-width="6"/><rect x="8" y="44" width="14" height="22" rx="6" fill="#33f0ff" stroke="#12051d" stroke-width="2"/><rect x="78" y="44" width="14" height="22" rx="6" fill="#33f0ff" stroke="#12051d" stroke-width="2"/>` },
  beanie: { slot: 'head', name: 'Czapka zimowa', svg: `<path d="M24 34 Q24 8 50 8 Q76 8 76 34 Z" fill="#b6ff3b" stroke="#12051d" stroke-width="2"/><rect x="22" y="28" width="56" height="9" rx="4" fill="#0fa86b" stroke="#12051d" stroke-width="2"/><circle cx="50" cy="7" r="6" fill="#fff"/>` },
  horns: { slot: 'head', name: 'Neonowe rogi', svg: `<path d="M34 26 Q24 8 30 0 Q36 12 42 22 Z M66 26 Q76 8 70 0 Q64 12 58 22 Z" fill="#ff2e5b" stroke="#ffb0c0" stroke-width="1.5" style="filter:drop-shadow(0 0 3px #ff2e5b)"/>` },
  // oczy
  shades: { slot: 'eyes', name: 'Okulary przeciwsłoneczne', svg: `<rect x="22" y="40" width="24" height="14" rx="5" fill="#12051d" stroke="#ffd23d" stroke-width="2"/><rect x="54" y="40" width="24" height="14" rx="5" fill="#12051d" stroke="#ffd23d" stroke-width="2"/><path d="M46 45 h8" stroke="#ffd23d" stroke-width="2"/><path d="M26 43 l6 0" stroke="#fff" stroke-width="2" opacity=".6"/>` },
  goggles: { slot: 'eyes', name: 'Gogle pilota', svg: `<rect x="18" y="41" width="64" height="5" fill="#6b4a2a"/><circle cx="36" cy="47" r="11" fill="#33f0ff88" stroke="#c99a5b" stroke-width="4"/><circle cx="64" cy="47" r="11" fill="#33f0ff88" stroke="#c99a5b" stroke-width="4"/>` },
  monocle: { slot: 'eyes', name: 'Monokl', svg: `<circle cx="38" cy="47" r="4" fill="#12051d"/><circle cx="62" cy="47" r="9" fill="#ffffff22" stroke="#ffd23d" stroke-width="3"/><circle cx="62" cy="47" r="4" fill="#12051d"/><path d="M70 52 Q76 66 72 78" fill="none" stroke="#ffd23d" stroke-width="1.5"/>` },
  pixel: { slot: 'eyes', name: 'Pikselowe okulary', svg: `<path d="M20 40 h60 v6 h-4 v6 h-4 v4 h-12 v-4 h-4 v-6 h-8 v6 h-4 v4 h-12 v-4 h-4 v-6 h-8 z" fill="#12051d"/><rect x="28" y="46" width="4" height="4" fill="#fff"/><rect x="60" y="46" width="4" height="4" fill="#fff"/>` },
  visorpink: { slot: 'eyes', name: 'Różowy wizjer', svg: `<rect x="20" y="39" width="60" height="15" rx="7" fill="#12051d" stroke="#ff3df2" stroke-width="2.5"/><rect x="26" y="44" width="48" height="5" rx="2.5" fill="#ff3df2" style="filter:drop-shadow(0 0 3px #ff3df2)"/>` },
  // szyja
  scarf: { slot: 'neck', name: 'Szalik', svg: `<path d="M26 80 Q50 92 74 80 L76 88 Q50 100 24 88 Z" fill="#ff2e5b" stroke="#12051d" stroke-width="2"/><path d="M62 88 l4 12 h8 l-4 -14 Z" fill="#ff2e5b" stroke="#12051d" stroke-width="2"/>` },
  bandana: { slot: 'neck', name: 'Bandana', svg: `<path d="M28 80 Q50 90 72 80 L50 99 Z" fill="#33f0ff" stroke="#12051d" stroke-width="2"/><circle cx="44" cy="86" r="1.6" fill="#fff"/><circle cx="54" cy="88" r="1.6" fill="#fff"/><circle cx="50" cy="93" r="1.6" fill="#fff"/>` },
  chain: { slot: 'neck', name: 'Złoty łańcuch', svg: `<path d="M30 82 Q50 96 70 82" fill="none" stroke="#ffd23d" stroke-width="3" stroke-dasharray="3 2"/><circle cx="50" cy="93" r="5" fill="#ffd23d" stroke="#a86b00" stroke-width="1.5"/><text x="50" y="96" font-size="6" text-anchor="middle" font-weight="700" fill="#a86b00">π</text>` },
  bowtie: { slot: 'neck', name: 'Muszka', svg: `<path d="M50 89 L36 82 L36 96 Z M50 89 L64 82 L64 96 Z" fill="#b6ff3b" stroke="#12051d" stroke-width="2"/><circle cx="50" cy="89" r="3.5" fill="#0fa86b" stroke="#12051d" stroke-width="1.5"/>` },
  collar: { slot: 'neck', name: 'Neonowa obroża', svg: `<path d="M28 84 Q50 94 72 84" fill="none" stroke="#33f0ff" stroke-width="5" stroke-linecap="round" style="filter:drop-shadow(0 0 3px #33f0ff)"/><circle cx="50" cy="91" r="3" fill="#ff3df2"/>` },
  // aura (za lisem)
  ring: { slot: 'aura', name: 'Neonowy pierścień', svg: `<circle cx="50" cy="54" r="47" fill="none" stroke="#ff3df2" stroke-width="2.5" stroke-dasharray="6 5" style="filter:drop-shadow(0 0 3px #ff3df2)"/>` },
  sparks: { slot: 'aura', name: 'Iskry', svg: `<g fill="#ffd23d"><path d="M10 30 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 z"/><path d="M88 22 l1.5 4.5 l4.5 1.5 l-4.5 1.5 l-1.5 4.5 l-1.5 -4.5 l-4.5 -1.5 l4.5 -1.5 z"/><path d="M90 74 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 z"/><path d="M8 78 l1.5 4.5 l4.5 1.5 l-4.5 1.5 l-1.5 4.5 l-1.5 -4.5 l-4.5 -1.5 l4.5 -1.5 z"/></g>` },
  flames: { slot: 'aura', name: 'Płomienie', svg: `<path d="M12 96 Q6 70 20 56 Q18 72 28 74 Q24 56 38 44 Q36 66 50 68 Q64 66 62 44 Q76 56 72 74 Q82 72 80 56 Q94 70 88 96 Z" fill="#ff6a2a" opacity=".55"/>` },
  binary: { slot: 'aura', name: 'Strumień cyfr', svg: `<g font-family="monospace" font-size="8" fill="#b6ff3b" opacity=".8"><text x="2" y="20">1</text><text x="6" y="34">0</text><text x="2" y="50">1</text><text x="6" y="66">1</text><text x="92" y="24">0</text><text x="88" y="40">1</text><text x="92" y="58">0</text><text x="88" y="74">1</text></g>` },
  halo: { slot: 'aura', name: 'Aureola', svg: `<ellipse cx="50" cy="6" rx="18" ry="4" fill="none" stroke="#ffd23d" stroke-width="2.5" style="filter:drop-shadow(0 0 3px #ffd23d)"/>` },
  // futro
  arctic: { slot: 'fur', name: 'Futro polarne', fur: 'arctic' },
  night: { slot: 'fur', name: 'Futro nocne', fur: 'night' },
  neon: { slot: 'fur', name: 'Futro neonowe', fur: 'neon' },
  pink: { slot: 'fur', name: 'Futro różowe', fur: 'pink' },
  gold: { slot: 'fur', name: 'Futro złote', fur: 'gold' },
};

// Etapy wzrostu wg poziomu gracza
export const GROWTH = [
  { from: 1, name: 'Szczeniak' },
  { from: 4, name: 'Młody lis' },
  { from: 8, name: 'Dorosły lis' },
  { from: 13, name: 'Cyber-lis' },
];
export const growthOf = lvl => GROWTH.reduce((g, x, i) => (lvl >= x.from ? i : g), 0);
