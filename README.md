# Lisia Matma: Cyber Arena

Darmowa gra do nauki matematyki: od szkoły podstawowej po studia. Walczysz z cyber-potworami, rozwiązując zadania krok po kroku, zbierasz je do Dexu, zdobywasz XP, odznaki i kolejne krainy. Bez zakładania konta: postęp zapisuje się w przeglądarce (z możliwością przeniesienia kodem).

## Co już jest
- **Kraina 1: Neon City**, lekcja *Kolejność wykonywania działań*: trening z Bitem + 3 walki + boss (Nawiasaurus).
- System walki, tarcze, combo, ciosy krytyczne, gwiazdki, poziomy i rangi, seria dni, odznaki, ewolucje potworów.

## Uruchomienie
To czysta strona statyczna (HTML, CSS, JavaScript): nie wymaga budowania.
```
python3 -m http.server 8000   # potem otwórz http://localhost:8000
node tests/expr.test.mjs      # testy silnika zadań
```

## Struktura
- `js/content/world.js`: krainy, lekcje, potwory (tu dopisuje się nowe treści)
- `js/engine/`: silniki zadań (np. `expr.js` – kolejność działań)
- `js/battle.js`, `js/train.js`: walka i trening
- `js/art.js`: grafika potworów i lisa Bita (SVG rysowane kodem)
- `js/state.js`: zapis postępu w przeglądarce
