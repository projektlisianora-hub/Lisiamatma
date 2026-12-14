// Świat gry: krainy, lekcje, potwory. Dodanie nowej lekcji = dopisanie obiektu tutaj.

export const MONSTERS = {
  mnozak: {
    name: 'Mnożak', evo: 'Mnożakron', type: 'Pierwszeństwo',
    color: '#ff3df2', color2: '#7a1bff', shape: 'hex', glyph: '×', eyes: 2,
    lore: 'Myli każdego, kto liczy po kolei jak leci. Jego broń: dodawanie stojące przed mnożeniem.',
  },
  lewoskret: {
    name: 'Lewoskręt', evo: 'Lewoskrętor', type: 'Od lewej',
    color: '#33f0ff', color2: '#1b5bff', shape: 'diamond', glyph: '←', eyes: 3,
    lore: 'Kręci w głowie łańcuchami odejmowań i dzieleń. Pokonasz go tylko licząc od lewej do prawej.',
  },
  nawiasor: {
    name: 'Nawiasor', evo: 'Nawiasoid', type: 'Nawiasy',
    color: '#b6ff3b', color2: '#0fa86b', shape: 'blob', glyph: '( )', eyes: 2,
    lore: 'Chowa liczby w pancerzu z nawiasów. Najpierw rozbij pancerz, potem resztę.',
  },
  nawiasaurus: {
    name: 'Nawiasaurus', evo: 'Nawiasaurus Prime', type: 'BOSS',
    color: '#ffb02e', color2: '#ff2e5b', shape: 'boss', glyph: '÷', eyes: 4,
    lore: 'Strażnik areny Neon City. Łączy wszystkie sztuczki swoich podwładnych.',
  },
};

// Kolejne potwory pokazywane w Dexie jako „???”
export const DEX_ORDER = ['mnozak', 'lewoskret', 'nawiasor', 'nawiasaurus',
  'cyfrowiec', 'dzielniak', 'pisemniak', 'ulamkorn', 'potegon', 'pierwiastor'];

export const REGIONS = [
  {
    id: 'neon', name: 'Neon City', sub: 'Kraina 1 · Fundamenty liczenia', color: '#ff3df2',
    lessons: [
      { id: 'liczby', name: 'Liczby i system dziesiątkowy', soon: true },
      { id: 'prawa', name: 'Prawa działań', soon: true },
      { id: 'pisemne', name: 'Działania pisemne', soon: true },
      {
        id: 'kolejnosc', name: 'Kolejność wykonywania działań',
        stages: [
          { id: 'trening', kind: 'train', name: 'Trening z Bitem' },
          { id: 'm1', kind: 'battle', monster: 'mnozak', level: 'first', rounds: 4 },
          { id: 'm2', kind: 'battle', monster: 'lewoskret', level: 'left', rounds: 4 },
          { id: 'm3', kind: 'battle', monster: 'nawiasor', level: 'parens', rounds: 4 },
          { id: 'boss', kind: 'battle', monster: 'nawiasaurus', level: 'boss', rounds: 4, boss: true },
        ],
      },
      { id: 'podzielnosc', name: 'Podzielność, NWD i NWW', soon: true },
      { id: 'ujemne', name: 'Liczby ujemne', soon: true },
      { id: 'ulamki', name: 'Ułamki zwykłe i dziesiętne', soon: true },
    ],
  },
  { id: 'wieze', name: 'Wieże Potęg', sub: 'Kraina 2 · Potęgi i pierwiastki', color: '#33f0ff', locked: true },
  { id: 'labirynt', name: 'Labirynt Równań', sub: 'Kraina 3 · Wyrażenia, równania, wzory', color: '#b6ff3b', locked: true },
  { id: 'bazar', name: 'Bazar Procentów', sub: 'Kraina 4 · Procenty i proporcje', color: '#ffb02e', locked: true },
];

export function findLesson(id) {
  for (const r of REGIONS) for (const l of r.lessons || []) if (l.id === id) return { region: r, lesson: l };
  return null;
}
