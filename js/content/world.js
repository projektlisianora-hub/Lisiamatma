// Świat gry: krainy, lekcje, potwory. Dodanie nowej lekcji = dopisanie obiektu tutaj.

const M = (name, evo, type, color, color2, shape, glyph, eyes, lore) => ({ name, evo, type, color, color2, shape, glyph, eyes, lore });

export const MONSTERS = {
  // Liczby
  cyfrowiec: M('Cyfrowiec', 'Cyfrowiec X', 'Wartość cyfr', '#33f0ff', '#2b3cff', 'square', '123', 2, 'Przestawia cyfry z miejsca na miejsce. Wie, że ta sama cyfra może znaczyć 5 albo 5000.'),
  rozkladak: M('Rozkładak', 'Rozkładron', 'Rozkład i zaokrąglanie', '#b6ff3b', '#1d9a5a', 'tri', '+', 1, 'Rozbiera liczby na tysiące, setki i dziesiątki. Uwielbia zera, które udają, że ich nie ma.'),
  megabajt: M('Megabajt', 'Gigabajt', 'BOSS', '#33f0ff', '#8a2bff', 'boss', 'MB', 4, 'Pożera ogromne liczby i wypluwa je w kawałkach. Strażnik lekcji o liczbach.'),
  // Tabliczka mnożenia
  podwajacz: M('Podwajacz', 'Podwajacz Max', 'Razy 2, 5, 10', '#ffb02e', '#ff5a1f', 'orb', '×2', 2, 'Wszystko widzi podwójnie. Najłatwiejszy cel dla początkujących łowców.'),
  dziewiatek: M('Dziewiątek', 'Dziewiątron', 'Razy 3, 4, 9', '#ff3df2', '#5b1bff', 'diamond', '×9', 3, 'Zna sztuczkę: razy 9 to razy 10 minus raz. Ty też już znasz.'),
  siodmak: M('Siódmak', 'Siódmakus', 'Razy 6, 7, 8', '#ff2e5b', '#7a0f3a', 'hex', '×7', 2, 'Najtrudniejsze fakty tabliczki to jego twierdza. 7 × 8 = 56, zapamiętaj!'),
  tabliczor: M('Tabliczor', 'Tabliczor Omega', 'BOSS', '#ffb02e', '#ff2e5b', 'boss', '10×', 4, 'Zbudowany ze stu pól tabliczki mnożenia. Atakuje też dzieleniem.'),
  // Prawa działań
  zamieniak: M('Zamieniak', 'Zamieniak Turbo', 'Przemienność', '#ff9a3d', '#c22b6b', 'diamond', '⇄', 2, 'Zamienia czynniki miejscami. Wynik i tak się nie zmienia, co go strasznie złości.'),
  rozdzielak: M('Rozdzielak', 'Rozdzielator', 'Rozdzielność', '#2effc8', '#0f6f9a', 'hex', 'a()', 2, 'Rozbija mnożenie na dwa łatwiejsze kawałki. 7 × 13 to dla niego 70 + 21.'),
  prawodawca: M('Prawodawca', 'Arcyprawodawca', 'BOSS', '#c38bff', '#3a1bff', 'boss', '§', 4, 'Pilnuje praw działań w całym mieście. Kto zna prawa, liczy w pamięci.'),
  // Działania pisemne
  sumator: M('Sumator', 'Sumator 3000', 'Dodawanie pisemne', '#b6ff3b', '#0f8a6b', 'square', 'Σ', 2, 'Dodaje w kolumnach i chowa przeniesienia. Szukaj małej jedynki nad kolumną!'),
  odejmak: M('Odejmak', 'Odejmator', 'Odejmowanie pisemne', '#33f0ff', '#1b4bff', 'tri', '−', 1, 'Pożycza dziesiątki od sąsiadów i nigdy nie oddaje.'),
  mnozyciel: M('Mnożyciel', 'Mnożyciel Prime', 'Mnożenie pisemne', '#ff3df2', '#7a1bff', 'orb', '×', 3, 'Mnoży cyfra po cyfrze, od prawej do lewej.'),
  dzielniak: M('Dzielniak', 'Dzielniak Rex', 'BOSS', '#ffb02e', '#c2361f', 'boss', ':', 4, 'Dzieli wszystko na równe części. Najgroźniejszy wojownik kolumn.'),
  // Podzielność
  cechak: M('Cechak', 'Cechak Pro', 'Cechy podzielności', '#ffe23d', '#c27a1f', 'hex', '÷3', 2, 'Zna cechy podzielności na pamięć. Sprawdź sumę cyfr, zanim zaatakujesz.'),
  pierwszak: M('Pierwszak', 'Pierwszak Alfa', 'Liczby pierwsze', '#ff2e5b', '#6b0f7a', 'orb', '7', 1, 'Dzieli się tylko przez 1 i przez siebie. Samotnik z wyboru.'),
  wspolniak: M('Wspólniak', 'Wspólniak Duo', 'BOSS', '#2effc8', '#ff3df2', 'boss', 'NWW', 4, 'Dwie głowy, dwa rytmy. Szuka momentu, gdy uderzą razem.'),
  // Liczby ujemne
  minusik: M('Minusik', 'Minusor', 'Oś liczbowa', '#8fd8ff', '#2b5bff', 'blob', '−', 2, 'Mieszka poniżej zera. Na osi liczbowej zawsze stoi po lewej.'),
  znakowiec: M('Znakowiec', 'Znakowiec Plus', 'Reguły znaków', '#ff3df2', '#2bd8ff', 'diamond', '±', 3, 'Minus razy minus daje plus. Znakowiec to wie i liczy, że Ty nie.'),
  mrozik: M('Mrozik', 'Mrozik Zero', 'BOSS', '#cfefff', '#3a7bff', 'boss', '−°', 4, 'Władca mrozu. Temperatura poniżej zera to jego żywioł.'),
  // Ułamki
  kawalek: M('Kawałek', 'Kawałkor', 'Czym jest ułamek', '#ffb02e', '#ff3d7a', 'tri', '½', 1, 'Kroi wszystko na równe części i zabiera kilka dla siebie.'),
  skracacz: M('Skracacz', 'Skracacz Ultra', 'Skracanie', '#b6ff3b', '#2b8a3a', 'square', '÷', 2, 'Dzieli licznik i mianownik przez to samo. Robi z 6/8 zgrabne 3/4.'),
  mianowiec: M('Mianowiec', 'Mianowiec Prime', 'Wspólny mianownik', '#ff9a3d', '#7a1bff', 'hex', '/12', 2, 'Kroi ułamki na różne kawałki, żeby nie dało się ich dodać. Pokonasz go, gdy pokroisz oba na takie same.'),
  odwracacz: M('Odwracacz', 'Odwracacz Flip', 'Mnożenie i dzielenie', '#2effc8', '#ff3df2', 'diamond', '⇅', 3, 'Przewraca ułamki do góry nogami. Przy dzieleniu to akurat pomaga!'),
  dziesietniak: M('Dziesiętniak', 'Dziesiętniak Max', 'Ułamki dziesiętne', '#33f0ff', '#7a1bff', 'orb', '0,1', 2, 'Zamienia ułamki w liczby z przecinkiem. 1/4 to dla niego 0,25.'),
  ulamkorn: M('Ułamkorn', 'Ułamkorn Prime', 'BOSS', '#ff3df2', '#ffb02e', 'boss', '¾', 4, 'Ma tyle kawałków, że sam się w nich gubi. Boss lekcji ułamków.'),
  // Kolejność działań
  mnozak: M('Mnożak', 'Mnożakron', 'Pierwszeństwo', '#ff3df2', '#7a1bff', 'hex', '×', 2, 'Myli każdego, kto liczy po kolei jak leci. Jego broń: dodawanie stojące przed mnożeniem.'),
  lewoskret: M('Lewoskręt', 'Lewoskrętor', 'Od lewej', '#33f0ff', '#1b5bff', 'diamond', '←', 3, 'Kręci w głowie łańcuchami odejmowań i dzieleń. Pokonasz go tylko licząc od lewej do prawej.'),
  nawiasor: M('Nawiasor', 'Nawiasoid', 'Nawiasy', '#b6ff3b', '#0fa86b', 'blob', '( )', 2, 'Chowa liczby w pancerzu z nawiasów. Najpierw rozbij pancerz, potem resztę.'),
  nawiasaurus: M('Nawiasaurus', 'Nawiasaurus Prime', 'BOSS', '#ffb02e', '#ff2e5b', 'boss', '÷', 4, 'Łączy wszystkie sztuczki swoich podwładnych. Boss kolejności działań.'),
  // Strażnik krainy
  neonator: M('Neonator', 'Neonator Ultimate', 'STRAŻNIK KRAINY', '#ff3df2', '#33f0ff', 'boss', 'NC', 4, 'Strażnik Neon City. Zna każdą sztuczkę z całej krainy i walczy wszystkimi naraz.'),
};

export const DEX_ORDER = ['cyfrowiec', 'rozkladak', 'megabajt', 'podwajacz', 'dziewiatek', 'siodmak', 'tabliczor',
  'zamieniak', 'rozdzielak', 'prawodawca', 'sumator', 'odejmak', 'mnozyciel', 'dzielniak',
  'mnozak', 'lewoskret', 'nawiasor', 'nawiasaurus', 'cechak', 'pierwszak', 'wspolniak',
  'minusik', 'znakowiec', 'mrozik', 'kawalek', 'skracacz', 'mianowiec', 'odwracacz', 'dziesietniak', 'ulamkorn', 'neonator', 'potegon', 'pierwiastor'];

const T = { id: 'trening', kind: 'train', name: 'Trening' };
const Q = (id, monster, gen, rounds, extra = {}) => ({ id, kind: 'battle', mode: 'quiz', monster, gen, rounds, ...extra });

export const REGIONS = [
  {
    id: 'neon', name: 'Neon City', sub: 'Kraina 1 · Fundamenty liczenia', color: '#ff3df2',
    lessons: [
      { id: 'liczby', name: 'Liczby i system dziesiątkowy', stages: [T,
        Q('m1', 'cyfrowiec', 'liczby.place', 6, { tip: 'Każde miejsce w liczbie jest 10 razy większe od miejsca po prawej.' }),
        Q('m2', 'rozkladak', 'liczby.expand', 6, { tip: 'Przy zaokrąglaniu patrz na cyfrę zaraz za miejscem, do którego zaokrąglasz.' }),
        Q('boss', 'megabajt', 'liczby.boss', 8, { boss: true })] },
      { id: 'tabliczka', name: 'Tabliczka mnożenia', stages: [T,
        Q('m1', 'podwajacz', 'tabliczka.easy', 8, { tip: 'Razy 2 to podwojenie, razy 10 to dopisanie zera, a razy 5 to połowa z razy 10.' }),
        Q('m2', 'dziewiatek', 'tabliczka.mid', 8, { tip: 'Razy 9 = razy 10 minus raz. Razy 4 = podwój dwa razy.' }),
        Q('m3', 'siodmak', 'tabliczka.hard', 8, { tip: 'Razy 6 = razy 5 plus raz. Razy 7 = razy 5 plus razy 2. Razy 8 = podwój trzy razy.' }),
        Q('boss', 'tabliczor', 'tabliczka.boss', 10, { boss: true, badge: 'tabliczka', tip: 'Dzielenie sprawdzaj mnożeniem: 56 : 7 = 8, bo 7 × 8 = 56.' })] },
      { id: 'prawa', name: 'Prawa działań', stages: [T,
        Q('m1', 'zamieniak', 'prawa.comm', 6, { tip: 'Szukaj par, które dają 10, 100 albo 1000, i policz je najpierw.' }),
        Q('m2', 'rozdzielak', 'prawa.dist', 6, { tip: 'Rozbij liczbę na dziesiątki i jedności: 7 × 13 = 7 × 10 + 7 × 3.' }),
        Q('boss', 'prawodawca', 'prawa.boss', 8, { boss: true })] },
      { id: 'pisemne', name: 'Działania pisemne', stages: [T,
        Q('m1', 'sumator', 'pisemne.add', 3, { tip: 'Zaczynasz od jedności. Gdy wyjdzie 10 lub więcej, jedynkę przenosisz w lewo.' }),
        Q('m2', 'odejmak', 'pisemne.sub', 3, { tip: 'Gdy górna cyfra jest za mała, pożycz 10 od sąsiada z lewej.' }),
        Q('m3', 'mnozyciel', 'pisemne.mul', 3, { tip: 'Mnóż cyfra po cyfrze od prawej i dodawaj to, co przeniesione.' }),
        Q('boss', 'dzielniak', 'pisemne.div', 3, { boss: true, tip: 'Pytaj: ile razy dzielnik mieści się w tym kawałku? Resztę bierzesz dalej z kolejną cyfrą.' })] },
      { id: 'kolejnosc', name: 'Kolejność wykonywania działań', stages: [T,
        { id: 'm1', kind: 'battle', monster: 'mnozak', level: 'first', rounds: 4 },
        { id: 'm2', kind: 'battle', monster: 'lewoskret', level: 'left', rounds: 4 },
        { id: 'm3', kind: 'battle', monster: 'nawiasor', level: 'parens', rounds: 4 },
        { id: 'boss', kind: 'battle', monster: 'nawiasaurus', level: 'boss', rounds: 4, boss: true, badge: 'boss1' }] },
      { id: 'podzielnosc', name: 'Podzielność, NWD i NWW', stages: [T,
        Q('m1', 'cechak', 'podziel.rules', 6, { tip: 'Przez 3 i 9: suma cyfr. Przez 2, 5, 10: ostatnia cyfra. Przez 4: dwie ostatnie.' }),
        Q('m2', 'pierwszak', 'podziel.prime', 6, { tip: 'Sprawdź dzielenie przez 2, 3, 5, 7. Jeśli żadne nie wychodzi (dla liczb do 120), to liczba pierwsza.' }),
        Q('boss', 'wspolniak', 'podziel.boss', 8, { boss: true, tip: 'NWD: największa liczba, która dzieli obie. NWW: najmniejsza liczba, którą obie dzielą.' })] },
      { id: 'ujemne', name: 'Liczby ujemne', stages: [T,
        Q('m1', 'minusik', 'ujemne.add', 6, { tip: 'Dodawanie to ruch w prawo, odejmowanie to ruch w lewo na osi.' }),
        Q('m2', 'znakowiec', 'ujemne.mul', 6, { tip: 'Takie same znaki dają plus, różne znaki dają minus.' }),
        Q('boss', 'mrozik', 'ujemne.boss', 8, { boss: true })] },
      { id: 'ulamki', name: 'Ułamki zwykłe i dziesiętne', stages: [T,
        Q('m1', 'kawalek', 'ulamki.see', 6, { tip: 'Mianownik (dół) mówi, na ile części dzielimy. Licznik (góra), ile bierzemy.' }),
        Q('m2', 'skracacz', 'ulamki.simplify', 6, { tip: 'Skracasz, dzieląc licznik i mianownik przez tę samą liczbę.' }),
        Q('m4', 'mianowiec', 'ulamki.common', 4, { tip: 'Krok 1: wspólny mianownik (pierwsza wspólna wielokrotność). Krok 2 i 3: licznik mnożysz przez to samo co mianownik. Krok 4: działanie na licznikach.' }),
        Q('m5', 'odwracacz', 'ulamki.muldiv', 5, { tip: 'Mnożenie: licznik × licznik, mianownik × mianownik. Dzielenie: odwróć drugi ułamek i pomnóż.' }),
        Q('m3', 'dziesietniak', 'ulamki.dec', 5, { tip: 'Rozszerz ułamek do mianownika 10, 100 lub 1000. Ile zer w mianowniku, tyle cyfr po przecinku.' }),
        Q('boss', 'ulamkorn', 'ulamki.boss', 8, { boss: true, tip: 'Dodajesz ułamki tylko przy wspólnym mianowniku: dodajesz liczniki, mianownik zostaje.' })] },
      { id: 'arena', name: 'Arena Neon City', final: true, stages: [
        Q('boss', 'neonator', 'neon.boss', 10, { boss: true, finale: true, badge: 'neon', tip: 'Strażnik miesza wszystkie tematy. Powtórz lekcję, która sprawiła Ci kłopot.' })] },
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
