# Wskazówki dla pracy nad projektem

- Strona statyczna bez kroku budowania; hostowana na GitHub Pages z gałęzi `main`. Nie dodawaj frameworków ani bundlera bez potrzeby.
- Cały interfejs i treści po polsku. Odbiorcy: od 10-latków do dorosłych — klimat „cyber arena”, krótkie teksty, zero infantylizmu.
- Potwory i postacie są oryginalne (żadnych postaci z Pokémonów ani innych marek).
- Nowa lekcja: dopisz ją w `js/content/world.js` i dodaj historię „Po co mi to?” w `js/content/why.js` (konkretna sytuacja z liczbami); jeśli potrzebuje nowego typu zadań, dodaj silnik w `js/engine/` z testami w `tests/`.
- Zapis w `localStorage` pod kluczem `lisiamatma.save.v1` — zmiany muszą być wstecznie zgodne.
- Routing przez proste hashe: `#mapa`, `#lekcja-ID`, `#trening-ID`, `#walka-ID-ETAP`, `#dex`, `#profil`.
- Nowe generatory zadań dopisuj w `js/engine/tasks.js` … `tasks5.js` (rejestry łączy `js/engine/registry.js`); walka typu quiz podpina się przez `mode: 'quiz', gen: '...'` w `world.js`. Treningi: `js/content/training.js` … `training5.js`. Krainy mają `story`, `life`, `level`; lekcje `lvl` i `life`; ostatnia lekcja krainy `final: true` (Strażnik odblokowuje następną krainę).
- Fabuła: `js/content/story.js` (prolog, zakończenie, przedmioty opieki), ilustracje `js/scenes.js`. Opieka nad lisem: `careTick/careGive` w `state.js` (stałe w `CARE`). Zakończenie wymaga wszystkich krain (także nowych) — dodanie krainy automatycznie przesuwa finał.
- Wykresy: `js/plot.js` (plot, slider, bindSliders); kolory pojęć w `C` muszą być spójne w całej krainie.
- Zgłoszenia problemów: `js/feedback.js` (FormSubmit; w podglądzie Claude zewnętrzne połączenia są zablokowane — działa na GitHub Pages).
- Statystyki walk (`S.stats`) i oceny trudności zasilają Raport w Dexie (`js/report.js`).
- Przed commitem: `node tests/expr.test.mjs`, `node tests/tasks.test.mjs` i sprawdzenie w przeglądarce na szerokości telefonu.
