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
  // Archiwum Pojęć
  nazywacz: M('Nazywacz', 'Nazywacz Max', 'Nazwy w działaniach', '#c38bff', '#4b1bff', 'square', '+−', 2, 'Przykleja liczbom złe etykiety. Suma udaje iloczyn, a dzielna dzielnik.'),
  kreskowiec: M('Kreskowiec', 'Kreskowiec Pro', 'Licznik i mianownik', '#ff9a3d', '#b31b6b', 'tri', '—', 1, 'Chowa się pod kreską ułamkową i myli górę z dołem.'),
  zbiornik: M('Zbiornik', 'Zbiornik XL', 'Zbiory liczb', '#33f0ff', '#2b3cff', 'orb', 'ℕ', 2, 'Pudełko w pudełku w pudełku. Pilnuje, która liczba gdzie mieszka.'),
  niewymiernik: M('Niewymiernik', 'Niewymiernik ∞', 'Liczby niewymierne', '#ffd23d', '#c2361f', 'blob', 'π', 2, 'Jego cyfry po przecinku nigdy się nie kończą i nigdy nie powtarzają.'),
  przedzialak: M('Przedziałak', 'Przedziałak Prime', 'Przedziały', '#ff3df2', '#5b1bff', 'diamond', '[ )', 3, 'Ma jeden nawias kwadratowy i jeden okrągły. Kto pomyli końce, przegrywa.'),
  klamrus: M('Klamrus', 'Klamrus Rex', 'Symbole', '#b6ff3b', '#1d7a5a', 'hex', '∈', 2, 'Mówi tylko symbolami: ∈, ∉, ≤, ∞. Naucz się jego języka.'),
  modulus: M('Modulus', 'Modulus Max', 'Wartość bezwzględna', '#2effc8', '#1b5bff', 'square', '|x|', 2, 'Zamienia każdy minus w plus. Mierzy tylko odległość.'),
  odleglak: M('Odległak', 'Odległak Pro', 'Odległość na osi', '#ff2e5b', '#7a1bff', 'tri', '↔', 1, 'Skacze po osi liczbowej w obie strony naraz.'),
  archiwista: M('Archiwista', 'Archiwista Prime', 'STRAŻNIK KRAINY', '#c38bff', '#33f0ff', 'boss', 'ℝ', 4, 'Strażnik Archiwum Pojęć. Zna każde słowo i każdy symbol matematyki.'),
  // Wieże Potęg
  kwadratus: M('Kwadratus', 'Kwadratus Max', 'Kwadraty i potęgi', '#33f0ff', '#1b5bff', 'square', 'x²', 2, 'Mnoży wszystko przez siebie. Uważaj na minus przed nawiasem!'),
  szesciak: M('Sześciak', 'Sześciak Cube', 'Sześciany i potęgi 10', '#ff3df2', '#5b1bff', 'hex', 'x³', 2, 'Zbudowany z sześcianów. Liczy zera w potęgach dziesiątki.'),
  wykladnik: M('Wykładnik', 'Wykładnik Rex', 'Mnożenie i dzielenie potęg', '#b6ff3b', '#0f8a6b', 'diamond', 'aⁿ', 3, 'Dodaje i odejmuje wykładniki. Myli tych, którzy je mnożą.'),
  potegator: M('Potęgator', 'Potęgator Ultra', 'Potęga potęgi', '#ffb02e', '#ff2e5b', 'orb', '()ⁿ', 2, 'Potęguje potęgi. Wykładniki rosną mu jak na drożdżach.'),
  odwrotek: M('Odwrotek', 'Odwrotek Flip', 'Wykładnik ujemny i zero', '#ff9a3d', '#7a1bff', 'tri', '⁻¹', 1, 'Minus w wykładniku nie robi z niego liczby ujemnej, tylko ułamek.'),
  naukowiec: M('Naukowiec', 'Naukowiec Prime', 'Notacja wykładnicza', '#2effc8', '#2b3cff', 'blob', '10ⁿ', 2, 'Zapisuje masę planet i wirusów jednym krótkim kodem.'),
  pierwiastor: M('Pierwiastor', 'Pierwiastor Max', 'Pierwiastki', '#c38bff', '#3a1bff', 'hex', '√', 2, 'Cofa potęgowanie. Z pola kwadratu wyciąga jego bok.'),
  szacownik: M('Szacownik', 'Szacownik Pro', 'Szacowanie pierwiastków', '#ffd23d', '#c27a1f', 'orb', '≈', 2, 'Nie zna dokładnych wyników, ale zawsze wie, między którymi liczbami leżą.'),
  wylacznik: M('Wyłącznik', 'Wyłącznik Turbo', 'Wyłączanie czynnika', '#ff3df2', '#2bd8ff', 'square', 'a√b', 2, 'Wyciąga kwadraty spod pierwiastka i stawia je z przodu.'),
  usuwacz: M('Usuwacz', 'Usuwacz Prime', 'Niewymierność w mianowniku', '#33f0ff', '#7a1bff', 'diamond', '√/', 3, 'Nie znosi pierwiastków na dole ułamka. Usuwa je mnożeniem.'),
  ulampot: M('Ułampot', 'Ułampot Max', 'Wykładnik wymierny', '#b6ff3b', '#5b1bff', 'tri', 'x½', 1, 'Ma ułamek w wykładniku: mianownik to pierwiastek, licznik to potęga.'),
  korzeniak: M('Korzeniak', 'Korzeniak Rex', 'Pierwiastek jako potęga', '#ff9a3d', '#1b5bff', 'blob', 'ⁿ√', 2, 'Udaje pierwiastek, a tak naprawdę jest potęgą.'),
  logarytmus: M('Logarytmus', 'Logarytmus Prime', 'Logarytmy', '#2effc8', '#ff3df2', 'orb', 'log', 2, 'Zadaje jedno pytanie: do jakiej potęgi?'),
  decybel: M('Decybel', 'Decybel Max', 'Własności logarytmów', '#ff2e5b', '#ffb02e', 'hex', 'dB', 2, 'Krzyczy w decybelach, czyli w skali logarytmicznej.'),
  potegon: M('Potęgon', 'Potęgon Omega', 'STRAŻNIK KRAINY', '#33f0ff', '#ff3df2', 'boss', 'xⁿ', 4, 'Strażnik Wież Potęg. Włada potęgami, pierwiastkami i logarytmami.'),
  // Strażnik krainy
  neonator: M('Neonator', 'Neonator Ultimate', 'STRAŻNIK KRAINY', '#ff3df2', '#33f0ff', 'boss', 'NC', 4, 'Strażnik Neon City. Zna każdą sztuczkę z całej krainy i walczy wszystkimi naraz.'),
};

export const DEX_ORDER = ['cyfrowiec', 'rozkladak', 'megabajt', 'podwajacz', 'dziewiatek', 'siodmak', 'tabliczor',
  'zamieniak', 'rozdzielak', 'prawodawca', 'sumator', 'odejmak', 'mnozyciel', 'dzielniak',
  'mnozak', 'lewoskret', 'nawiasor', 'nawiasaurus', 'cechak', 'pierwszak', 'wspolniak',
  'minusik', 'znakowiec', 'mrozik', 'kawalek', 'skracacz', 'mianowiec', 'odwracacz', 'dziesietniak', 'ulamkorn', 'neonator',
  'nazywacz', 'kreskowiec', 'zbiornik', 'niewymiernik', 'przedzialak', 'klamrus', 'modulus', 'odleglak', 'archiwista',
  'kwadratus', 'szesciak', 'wykladnik', 'potegator', 'odwrotek', 'naukowiec', 'pierwiastor', 'szacownik', 'wylacznik', 'usuwacz',
  'ulampot', 'korzeniak', 'logarytmus', 'decybel', 'potegon'];

const T = { id: 'trening', kind: 'train', name: 'Trening' };
const Q = (id, monster, gen, rounds, extra = {}) => ({ id, kind: 'battle', mode: 'quiz', monster, gen, rounds, ...extra });

export const REGIONS = [
  {
    id: 'neon', name: 'Neon City', sub: 'Kraina 1 · Fundamenty liczenia', color: '#ff3df2', level: 'Szkoła podstawowa, kl. 2–6',
    story: [
      'Witaj w <b>Neon City</b>! To miasto działa na liczbach: każdy neon, każdy sklep i każdy bilet to obliczenia.',
      'Z sieci uciekły <b>cyber-potwory</b> i mieszają w rachunkach. Sklepy źle wydają resztę, a pociągi jeżdżą nie o czasie.',
      'Żeby je pokonać, potrzebujesz podstaw: tabliczki mnożenia, działań pisemnych, ułamków. To narzędzia, z których korzystasz każdego dnia.',
    ],
    life: ['reszta w sklepie', 'przepis na 6 osób zamiast 4', 'podział rachunku', 'sprawdzanie promocji'],
    lessons: [
      { id: 'liczby', lvl: 'kl. 4', life: 'Ceny, pensje, numery kont: liczby z wieloma cyframi czytasz codziennie.', name: 'Liczby i system dziesiątkowy', stages: [T,
        Q('m1', 'cyfrowiec', 'liczby.place', 6, { tip: 'Każde miejsce w liczbie jest 10 razy większe od miejsca po prawej.' }),
        Q('m2', 'rozkladak', 'liczby.expand', 6, { tip: 'Przy zaokrąglaniu patrz na cyfrę zaraz za miejscem, do którego zaokrąglasz.' }),
        Q('boss', 'megabajt', 'liczby.boss', 8, { boss: true })] },
      { id: 'tabliczka', lvl: 'kl. 2–3', life: 'Ile kosztuje 6 biletów po 7 zł? Z tabliczką liczysz to w sekundę.', name: 'Tabliczka mnożenia', stages: [T,
        Q('m1', 'podwajacz', 'tabliczka.easy', 8, { tip: 'Razy 2 to podwojenie, razy 10 to dopisanie zera, a razy 5 to połowa z razy 10.' }),
        Q('m2', 'dziewiatek', 'tabliczka.mid', 8, { tip: 'Razy 9 = razy 10 minus raz. Razy 4 = podwój dwa razy.' }),
        Q('m3', 'siodmak', 'tabliczka.hard', 8, { tip: 'Razy 6 = razy 5 plus raz. Razy 7 = razy 5 plus razy 2. Razy 8 = podwój trzy razy.' }),
        Q('boss', 'tabliczor', 'tabliczka.boss', 10, { boss: true, badge: 'tabliczka', tip: 'Dzielenie sprawdzaj mnożeniem: 56 : 7 = 8, bo 7 × 8 = 56.' })] },
      { id: 'prawa', lvl: 'kl. 4–5', life: 'Liczenie w pamięci w sklepie: 25 × 4 to od razu 100.', name: 'Prawa działań', stages: [T,
        Q('m1', 'zamieniak', 'prawa.comm', 6, { tip: 'Szukaj par, które dają 10, 100 albo 1000, i policz je najpierw.' }),
        Q('m2', 'rozdzielak', 'prawa.dist', 6, { tip: 'Rozbij liczbę na dziesiątki i jedności: 7 × 13 = 7 × 10 + 7 × 3.' }),
        Q('boss', 'prawodawca', 'prawa.boss', 8, { boss: true })] },
      { id: 'pisemne', lvl: 'kl. 3–5', life: 'Gdy padnie bateria w telefonie, a trzeba policzyć rachunek.', name: 'Działania pisemne', stages: [T,
        Q('m1', 'sumator', 'pisemne.add', 3, { tip: 'Zaczynasz od jedności. Gdy wyjdzie 10 lub więcej, jedynkę przenosisz w lewo.' }),
        Q('m2', 'odejmak', 'pisemne.sub', 3, { tip: 'Gdy górna cyfra jest za mała, pożycz 10 od sąsiada z lewej.' }),
        Q('m3', 'mnozyciel', 'pisemne.mul', 3, { tip: 'Mnóż cyfra po cyfrze od prawej i dodawaj to, co przeniesione.' }),
        Q('boss', 'dzielniak', 'pisemne.div', 3, { boss: true, tip: 'Pytaj: ile razy dzielnik mieści się w tym kawałku? Resztę bierzesz dalej z kolejną cyfrą.' })] },
      { id: 'kolejnosc', lvl: 'kl. 4–6', life: 'Kalkulatory i arkusze kalkulacyjne liczą właśnie w tej kolejności.', name: 'Kolejność wykonywania działań', stages: [T,
        { id: 'm1', kind: 'battle', monster: 'mnozak', level: 'first', rounds: 4 },
        { id: 'm2', kind: 'battle', monster: 'lewoskret', level: 'left', rounds: 4 },
        { id: 'm3', kind: 'battle', monster: 'nawiasor', level: 'parens', rounds: 4 },
        { id: 'boss', kind: 'battle', monster: 'nawiasaurus', level: 'boss', rounds: 4, boss: true, badge: 'boss1' }] },
      { id: 'podzielnosc', lvl: 'kl. 5–6', life: 'Podział na równe grupy, rozkłady jazdy, planowanie dyżurów.', name: 'Podzielność, NWD i NWW', stages: [T,
        Q('m1', 'cechak', 'podziel.rules', 6, { tip: 'Przez 3 i 9: suma cyfr. Przez 2, 5, 10: ostatnia cyfra. Przez 4: dwie ostatnie.' }),
        Q('m2', 'pierwszak', 'podziel.prime', 6, { tip: 'Sprawdź dzielenie przez 2, 3, 5, 7. Jeśli żadne nie wychodzi (dla liczb do 120), to liczba pierwsza.' }),
        Q('boss', 'wspolniak', 'podziel.boss', 8, { boss: true, tip: 'NWD: największa liczba, która dzieli obie. NWW: najmniejsza liczba, którą obie dzielą.' })] },
      { id: 'ujemne', lvl: 'kl. 6', life: 'Temperatura zimą, debet na koncie, piętra pod ziemią.', name: 'Liczby ujemne', stages: [T,
        Q('m1', 'minusik', 'ujemne.add', 6, { tip: 'Dodawanie to ruch w prawo, odejmowanie to ruch w lewo na osi.' }),
        Q('m2', 'znakowiec', 'ujemne.mul', 6, { tip: 'Takie same znaki dają plus, różne znaki dają minus.' }),
        Q('boss', 'mrozik', 'ujemne.boss', 8, { boss: true })] },
      { id: 'ulamki', lvl: 'kl. 4–6', life: 'Przepisy kulinarne, rabaty, dzielenie pizzy i czasu.', name: 'Ułamki zwykłe i dziesiętne', stages: [T,
        Q('m1', 'kawalek', 'ulamki.see', 6, { tip: 'Mianownik (dół) mówi, na ile części dzielimy. Licznik (góra), ile bierzemy.' }),
        Q('m2', 'skracacz', 'ulamki.simplify', 6, { tip: 'Skracasz, dzieląc licznik i mianownik przez tę samą liczbę.' }),
        Q('m4', 'mianowiec', 'ulamki.common', 4, { tip: 'Krok 1: wspólny mianownik (pierwsza wspólna wielokrotność). Krok 2 i 3: licznik mnożysz przez to samo co mianownik. Krok 4: działanie na licznikach.' }),
        Q('m5', 'odwracacz', 'ulamki.muldiv', 5, { tip: 'Mnożenie: licznik × licznik, mianownik × mianownik. Dzielenie: odwróć drugi ułamek i pomnóż.' }),
        Q('m3', 'dziesietniak', 'ulamki.dec', 5, { tip: 'Rozszerz ułamek do mianownika 10, 100 lub 1000. Ile zer w mianowniku, tyle cyfr po przecinku.' }),
        Q('boss', 'ulamkorn', 'ulamki.boss', 8, { boss: true, tip: 'Dodajesz ułamki tylko przy wspólnym mianowniku: dodajesz liczniki, mianownik zostaje.' })] },
      { id: 'arena', name: 'Arena Neon City', lvl: 'powtórka', final: true, stages: [
        Q('boss', 'neonator', 'neon.boss', 10, { boss: true, finale: true, badge: 'neon', tip: 'Strażnik miesza wszystkie tematy. Powtórz lekcję, która sprawiła Ci kłopot.' })] },
    ],
  },
  {
    id: 'archiwum', name: 'Archiwum Pojęć', sub: 'Kraina 2 · Język matematyki', color: '#c38bff', level: 'Szkoła podstawowa kl. 4–8 i liceum kl. 1',
    story: [
      'Za Neon City stoi <b>Archiwum Pojęć</b>: ogromna biblioteka, w której każda rzecz ma swoją nazwę i swój symbol.',
      'Matematycy z całego świata rozumieją się bez tłumacza, bo używają tych samych słów i znaków: <b>iloraz, ℝ, ∈, przedział</b>. To ich wspólny język.',
      'Potwory Archiwum pomieszały etykiety, żeby nikt nie mógł czytać zadań. Bez tych słów trudniejsze krainy będą jak tekst w obcym języku.',
    ],
    life: ['czytanie zadań i instrukcji', 'filtry „od–do” w sklepach i arkuszach', 'programowanie: liczby całkowite i z przecinkiem', 'matura i studia'],
    lessons: [
      { id: 'nazwy', lvl: 'kl. 4–6', life: 'Treść każdego zadania i instrukcji używa tych słów.', name: 'Nazwy w matematyce', stages: [T,
        Q('m1', 'nazywacz', 'arch.nazwy1', 6, { tip: 'Suma (+), różnica (−), iloczyn (×), iloraz (:). Odjemna to liczba, od której odejmujemy.' }),
        Q('m2', 'kreskowiec', 'arch.nazwy2', 6, { tip: 'Licznik na górze, mianownik na dole, kreska ułamkowa to dzielenie.' })] },
      { id: 'zbiory', lvl: 'kl. 6–8', life: 'Programiści na co dzień rozróżniają liczby całkowite i z przecinkiem.', name: 'Zbiory liczb', stages: [T,
        Q('m1', 'zbiornik', 'arch.zbiory1', 6, { tip: 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. Najpierw sprawdź, czy liczba jest naturalna, potem całkowita, potem wymierna.' }),
        Q('m2', 'niewymiernik', 'arch.zbiory2', 6, { tip: 'Wymierna da się zapisać jako ułamek. √2, √3, π: nie da się, więc są niewymierne.' })] },
      { id: 'symbole', lvl: 'liceum kl. 1', life: '„Wiek od 13 do 18 lat” to przedział! Tak samo filtry cen w sklepie.', name: 'Symbole i przedziały', stages: [T,
        Q('m1', 'przedzialak', 'arch.symbole1', 6, { tip: 'Kropka pełna i nawias [ ] to „należy”. Kropka pusta i nawias ( ) to „nie należy”.' }),
        Q('m2', 'klamrus', 'arch.symbole2', 6, { tip: 'Przy nieskończoności (∞) zawsze nawias okrągły.' })] },
      { id: 'modul', lvl: 'liceum kl. 1', life: 'Różnica temperatur czy odległość na mapie: zawsze dodatnia.', name: 'Wartość bezwzględna', stages: [T,
        Q('m1', 'modulus', 'arch.modul1', 6, { tip: 'Wartość bezwzględna to odległość od zera, więc nigdy nie jest ujemna.' }),
        Q('m2', 'odleglak', 'arch.modul2', 6, { tip: '|x − a| = d: liczby oddalone o d od a, po obu stronach.' })] },
      { id: 'arena2', name: 'Arena Archiwum', lvl: 'powtórka', final: true, stages: [
        Q('boss', 'archiwista', 'arch.boss', 10, { boss: true, finale: true, badge: 'archiwum', tip: 'Powtórz lekcję, która sprawiła Ci kłopot, i wróć.' })] },
    ],
  },
  {
    id: 'wieze', name: 'Wieże Potęg', sub: 'Kraina 3 · Potęgi, pierwiastki, logarytmy', color: '#33f0ff', level: 'Szkoła podstawowa kl. 7–8 i liceum kl. 1',
    story: [
      'Przed Tobą <b>Wieże Potęg</b>: budowle tak wysokie, że zwykłe liczby się kończą.',
      'Potęgi opisują rzeczy ogromne i malutkie: odległość do gwiazd, rozmiar wirusa, pamięć telefonu w gigabajtach.',
      '<b>Pierwiastki</b> działają w drugą stronę: z pola kwadratu odczytasz jego bok. <b>Logarytmy</b> odpowiadają na pytanie „ile razy trzeba mnożyć?”.',
    ],
    life: ['procent składany w banku', 'bity i bajty w komputerze', 'skala trzęsień ziemi i decybele', 'pH w chemii', 'przekątna ekranu'],
    lessons: [
      { id: 'potegi', lvl: 'kl. 7', life: 'Pole pokoju 4 m × 4 m to 4² = 16 m².', name: 'Potęga i jej znak', stages: [T,
        Q('m1', 'kwadratus', 'wieze.pot1', 6, { tip: 'Potęga to mnożenie przez siebie: 3^4 = 3·3·3·3. Minus przed nawiasem a w nawiasie to co innego!' }),
        Q('m2', 'szesciak', 'wieze.pot2', 6, { tip: '10^n to jedynka i n zer. (−a)^parzysta daje plus, −a^n zawsze minus.' })] },
      { id: 'dzpot', lvl: 'kl. 7', life: 'Kilo, mega, giga: przeliczanie jednostek to działania na potęgach.', name: 'Działania na potęgach', stages: [T,
        Q('m1', 'wykladnik', 'wieze.rules1', 6, { tip: 'Mnożenie: dodaj wykładniki. Dzielenie: odejmij wykładniki.' }),
        Q('m2', 'potegator', 'wieze.rules2', 6, { tip: 'Potęga potęgi: pomnóż wykładniki. Potęga iloczynu: potęguj każdy czynnik.' })] },
      { id: 'notacja', lvl: 'kl. 7–8 i liceum kl. 1', life: 'Masę Ziemi zapisuje się jako 6·10²⁴ kg zamiast 25 cyfr.', name: 'Wykładnik ujemny i notacja wykładnicza', stages: [T,
        Q('m1', 'odwrotek', 'wieze.neg1', 6, { tip: 'a^−n = 1/a^n. Minus w wykładniku odwraca liczbę. a^0 = 1.' }),
        Q('m2', 'naukowiec', 'wieze.neg2', 6, { tip: 'Notacja wykładnicza: liczba od 1 do 10 razy potęga dziesiątki.' })] },
      { id: 'pierw', lvl: 'kl. 7', life: 'Z pola kwadratowej działki obliczasz długość płotu.', name: 'Pierwiastki', stages: [T,
        Q('m1', 'pierwiastor', 'wieze.root1', 6, { tip: '√x to liczba, która do kwadratu daje x. ∛x: do sześcianu.' }),
        Q('m2', 'szacownik', 'wieze.root2', 6, { tip: 'Znaj kwadraty liczb 1–15 na pamięć: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100…' })] },
      { id: 'dzpierw', lvl: 'kl. 8 i liceum kl. 1', life: 'Upraszczasz zapis, żeby wyniki dało się porównać i policzyć.', name: 'Działania na pierwiastkach', stages: [T,
        Q('m1', 'wylacznik', 'wieze.rootops1', 6, { tip: 'Szukaj w liczbie pod pierwiastkiem kwadratu: 4, 9, 16, 25, 36…' }),
        Q('m2', 'usuwacz', 'wieze.rootops2', 6, { tip: 'Usuwanie niewymierności: pomnóż licznik i mianownik przez ten sam pierwiastek.' })] },
      { id: 'wymierny', lvl: 'liceum kl. 1', life: 'Wzory w fizyce i biologii, np. na tempo wzrostu, używają takich potęg.', name: 'Potęga o wykładniku wymiernym', stages: [T,
        Q('m1', 'ulampot', 'wieze.ratexp1', 6, { tip: 'a^(m/n): mianownik n to pierwiastek, licznik m to potęga.' }),
        Q('m2', 'korzeniak', 'wieze.ratexp2', 6, { tip: '√x = x^(1/2), ∛x = x^(1/3).' })] },
      { id: 'log', lvl: 'liceum kl. 1', life: 'Decybele, skala trzęsień ziemi, pH, czas podwojenia oszczędności.', name: 'Logarytmy', stages: [T,
        Q('m1', 'logarytmus', 'wieze.log1', 6, { tip: 'log_a b to pytanie: do jakiej potęgi podnieść a, żeby dostać b?' }),
        Q('m2', 'decybel', 'wieze.log2', 6, { tip: 'Suma logarytmów = logarytm iloczynu. Wykładnik wychodzi przed logarytm.' })] },
      { id: 'arena3', name: 'Arena Wież', lvl: 'powtórka', final: true, stages: [
        Q('boss', 'potegon', 'wieze.boss', 10, { boss: true, finale: true, badge: 'wieze', tip: 'Powtórz lekcję, która sprawiła Ci kłopot, i wróć.' })] },
    ],
  },
  { id: 'labirynt', name: 'Labirynt Równań', sub: 'Kraina 4 · Wyrażenia, równania, nierówności, wzory, procenty', color: '#b6ff3b', soon: true },
  { id: 'funkcje', name: 'Miasto Funkcji', sub: 'Kraina 5 · Od funkcji liniowej do trygonometrii', color: '#ffb02e', soon: true },
];

export function findLesson(id) {
  for (const r of REGIONS) for (const l of r.lessons || []) if (l.id === id) return { region: r, lesson: l };
  return null;
}
