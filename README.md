# Lisia Matma: Cyber Arena

Darmowa gra do nauki matematyki: od szkoły podstawowej po studia. Walczysz z cyber-potworami, rozwiązując zadania krok po kroku, zbierasz je do Dexu, zdobywasz XP, odznaki i kolejne krainy. Bez zakładania konta: postęp zapisuje się w przeglądarce (z możliwością przeniesienia kodem).

## Co już jest
- **Kraina 1: Neon City** (kompletna): liczby i system dziesiątkowy, tabliczka mnożenia, prawa działań, działania pisemne, kolejność działań, podzielność z NWD i NWW, liczby ujemne, ułamki zwykłe i dziesiętne. Każda lekcja: trening z Bitem, walki z potworami i boss. Na koniec Arena ze Strażnikiem krainy (Neonator).
- 3 poziomy trudności, tarcze, combo, ciosy krytyczne, gwiazdki, poziomy i rangi, seria dni, odznaki, Cyber-Dex z ewolucjami.

## Uruchomienie
To czysta strona statyczna (HTML, CSS, JavaScript): nie wymaga budowania.
```
python3 -m http.server 8000   # potem otwórz http://localhost:8000
node tests/expr.test.mjs      # testy kolejności działań
node tests/tasks.test.mjs     # testy generatorów zadań
```

## Struktura
- `js/content/world.js`: krainy, lekcje, potwory (tu dopisuje się nowe treści)
- `js/engine/`: silniki zadań (`expr.js` kolejność działań, `column.js` działania pisemne, `tasks.js` pozostałe generatory)
- `js/content/training.js`: treningi z wizualizacjami (`js/visuals.js`)
- `js/quiz.js`: walka z zadaniami (wybór odpowiedzi lub klawiatura)
- `js/battle.js`, `js/train.js`: walka i trening
- `js/art.js`: grafika potworów i lisa Bita (SVG rysowane kodem)
- `js/state.js`: zapis postępu w przeglądarce
