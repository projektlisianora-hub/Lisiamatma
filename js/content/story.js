// Fabuła: prolog, zakończenie i przedmioty opieki nad lisem.

// Prolog. {nick} i {fox} są podmieniane w trakcie gry.
export const PROLOG_1 = [
  { scene: 'room', text: 'Rok <b>2026</b>. Wieczór, biurko, lampka. Na ekranie zadanie z matematyki, które nie chce wyjść. Myślisz: „Po co mi to w ogóle?”' },
];
export const PROLOG_2 = [
  { scene: 'warp', text: 'Ekran zaczyna migotać. Cyfry odrywają się od zadania i wirują wokół Ciebie coraz szybciej. Pokój znika w błysku neonu…' },
  { scene: 'ruins', text: 'Budzisz się w ruinach miasta. Na zgaszonym billboardzie data: <b>rok 2089</b>. Nad dachami wiszą pęknięte neony, a w powietrzu unoszą się porozrywane liczby.' },
  { scene: 'ruins', text: 'Z rozbitego terminala odczytujesz zapis. Przez lata ludzie oddawali wszystkie obliczenia <b>Wielkiemu Algorytmowi</b>. Przestali liczyć sami, bo „po co, skoro maszyna policzy”.' },
  { scene: 'crash', text: 'Pewnego dnia ktoś wpisał do niego <b>dzielenie przez zero</b>. Algorytm się zawiesił, a nikt już nie pamiętał, jak go naprawić. Sklepy, pociągi, elektrownie i szpitale stanęły w jednej sekundzie.' },
  { scene: 'monsters', text: 'Z rozbitego kodu wydostały się <b>cyber-potwory</b>: zbuntowane działania, równania i wzory. Zajęły miasta i pilnują, żeby nikt już nie policzył niczego poprawnie. To była <b>cyber-matematyczna apokalipsa</b>.' },
  { scene: 'fox', text: 'Nagle coś szeleści w kablach. Spomiędzy iskier wychyla się mały, metaliczny <b>lisek</b> z wizjerem zamiast oczu. Drży, a za nim przemyka cień Mnożaka.' },
  { scene: 'fox', text: '„Ty… umiesz liczyć?” pyta cicho. „Ostatni matematycy zbudowali mnie jako strażnika wiedzy, ale wymazali mi pamięć, żeby potwory jej nie ukradły. Nie mam nawet imienia. Nadasz mi je?”' },
];
export const PROLOG_3 = [
  { scene: 'fox', text: '„<b>{fox}</b>. Podoba mi się!” Lisek się rozpromienia, a jego wizjer świeci jaśniej. „Każde rozwiązane zadanie przywraca kawałek tego świata. Razem go odbudujemy!”' },
  { scene: 'capsule', text: '„W moim ogonie jest <b>chronometr</b>. Może Cię odesłać do roku 2026, ale potrzebuje energii z odbudowanych krain. I mnie: silnego, wesołego i bystrego. Inaczej skok w czasie się nie uda.”' },
  { scene: 'capsule', text: '„Dbaj o mnie: moja <b>radość</b>, <b>bystrość</b> i <b>chytrość</b> słabną z każdym dniem bez ćwiczeń. Za każdą <b>powtórkę</b> wygranej walki dostaniesz coś dla mnie. Gdy wszystkie trzy cechy będą powyżej 80%, a wszystkie krainy odbudowane, wracasz do domu.”' },
];
// Skrócona wersja dla graczy, którzy zaczęli przed wprowadzeniem fabuły
export const PROLOG_SHORT = [
  { scene: 'ruins', text: '{fox} zatrzymuje się nagle i patrzy na Ciebie. „Czas na prawdę o tym świecie. Jesteśmy w <b>roku 2089</b>.”' },
  ...PROLOG_2.slice(2, 5),
  { scene: 'fox', text: '„Mnie zbudowali ostatni matematycy jako strażnika wiedzy. A Ty pochodzisz z <b>roku 2026</b>, prawda? Widziałem wir cyfr, który Cię tu przyniósł.”' },
  ...PROLOG_3.slice(1),
];

export const ENDING = [
  { scene: 'capsule', text: 'Ostatni Strażnik pada, a nad miastami zapalają się wszystkie neony naraz. Wielki Algorytm budzi się, ale tym razem ludzie wiedzą, jak sprawdzić jego wyniki.' },
  { scene: 'fox', text: '{fox} podskakuje z radości. Jego wizjer świeci jak nigdy. „Chronometr naładowany! Mogę Cię odesłać do domu.”' },
  { scene: 'warp', text: 'Wir cyfr otacza Was po raz ostatni. „Zabierz ze sobą wszystko, czego się tu razem nauczyliśmy. Właśnie po to jest matematyka: żeby nikt nie musiał ślepo ufać maszynie.”' },
  { scene: 'room', text: 'Rok <b>2026</b>. Biurko, lampka, to samo zadanie na ekranie. Tylko że teraz wiesz, jak je rozwiązać. A w rogu monitora mruga mała ikonka lisa…' },
];

// Przedmioty opieki: każdy podnosi jedną cechę
export const CARE_ITEMS = {
  joy: ['Neonowa piłka', 'Chrupki z kodem', 'Drapanie za uchem', 'Taniec w deszczu pikseli', 'Wyścig po dachach', 'Hologram motyla'],
  wit: ['Zagadka logiczna', 'Kostka z cyframi', 'Holograficzne szachy', 'Mapa gwiazd', 'Książka o liczbach pierwszych', 'Łamigłówka z zapałek'],
  cun: ['Kryjówka w kablach', 'Szyfr do złamania', 'Chowany z dronami', 'Fałszywy trop', 'Plan skoku na skarbiec', 'Niewidzialny płaszcz'],
};
