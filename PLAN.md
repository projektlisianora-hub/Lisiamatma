# Plan projektu Lisia Matma

## Zrobione (stan na 14.12.2026)
- Kraina 1 **Neon City** kompletna: 8 lekcji (liczby, tabliczka mnożenia, prawa działań, działania pisemne, kolejność działań, podzielność z NWD i NWW, liczby ujemne, ułamki) + Arena ze Strażnikiem (Neonator).
- Mechanika: trening z Bitem, walki (wyrażenia, quiz, klawiatura, słupki krok po kroku), 3 poziomy trudności, XP, rangi, seria dni, odznaki, Cyber-Dex z ewolucjami, przenoszenie postępu kodem.
- Podgląd w Claude (artefakt) + kod na GitHubie (`main`).

## Aktualizacja 15.12.2026
- Poprawki: pytanie „… to to samo co:” (prawa działań), wyrównanie przeniesień w słupkach, prostsze NWD/NWW, rozbudowane ułamki (wspólny mianownik krok po kroku, odejmowanie, mnożenie, dzielenie, zamiana na dziesiętne) z nowymi potworami Mianowiec i Odwracacz.
- Lis gracza: własne imię (wszędzie), 4 etapy wzrostu wg poziomu, nagroda 1 z 3 za każdy awans, 25 przedmiotów wyglądu, garderoba w Profilu.
- Ikona i manifest: grę można dodać do ekranu głównego telefonu.

## Aktualizacja 15.12.2026 (2)
- Mapa wielu krain z zakładkami; krainy odblokowuje Strażnik poprzedniej krainy (poprawka 6: zamiast „zablokowana” widać warunek lub „w budowie”).
- Historie lisa przed każdą krainą + „W życiu:” na początku każdej lekcji; etykiety poziomu nauczania (klasa).
- Kraina 2 **Archiwum Pojęć**: nazwy w działaniach, zbiory liczb, symbole i przedziały, wartość bezwzględna + Strażnik Archiwista.
- Kraina 3 **Wieże Potęg**: potęgi, działania na potęgach, wykładnik ujemny i notacja wykładnicza, pierwiastki, działania na pierwiastkach, wykładnik wymierny, logarytmy + Strażnik Potęgon.

## Aktualizacja 15.12.2026 (3)
- Ocena trudności 1–5 po każdej walce; statystyki (podejścia, gwiazdki, tempo, pomyłki) i **Raport w Dexie** z sugestiami „Do powtórki” i „Mocne strony”.
- Poprawka 7: odwrotność i ujemny wykładnik (schodki, nowe zadania). Poprawka 8: wyłączanie czynnika przed pierwiastek krok po kroku.
- Kraina 4 **Labirynt Równań**: wyrażenia, wzory skróconego mnożenia, równania (krok po kroku z wyborem przekształcenia), nierówności, przekształcanie wzorów, układy równań, procenty i proporcje + Strażnik Labiryntor.

## Aktualizacja 15.12.2026 (4): fabuła
- Prolog: rok 2026 → wir cyfr → rok 2089, cyber-matematyczna apokalipsa (dzielenie przez zero w Wielkim Algorytmie) → spotkanie lisa i nadanie imienia → misja odbudowy świata. Obecni gracze widzą skróconą wersję.
- Cel poboczny: opieka nad lisem (radość, bystrość, chytrość, 0–100%). Start 40%, spadek 4% za każdy dzień bez ćwiczeń, prezent +4% za każdą powtórkę wygranej walki, limit +10% na cechę dziennie (ok. 10 dni po 15 min do 80%).
- Chronometr (`#kapsula`): powrót do 2026 wymaga pokonania Strażników WSZYSTKICH krain (także przyszłych) i cech lisa ≥ 80%. Po zakończeniu gra działa dalej jako „Wspomnienia z przygody”.

## Aktualizacja 15.12.2026 (5)
- Poprawka 9: układy równań pokazane graficznie (proste na wykresie, animowane metody: przeciwne współczynniki, mnożenie równania, podstawianie „klockiem”) + zadania „najpierw pomnóż”.
- Poprawka 10: nowa lekcja „Dzielenie z resztą” w Neon City (kropki w grupach, zapis r., zadania z życia) + reszta w dzieleniu pisemnym na poziomie Trudnym.

## Aktualizacja 15.12.2026 (6)
- Kraina 5 **Miasto Funkcji**: słownik funkcji (karty pojęć z kolorami), czym jest funkcja, liniowa, kwadratowa, równania kwadratowe i delta (krok po kroku), nierówności kwadratowe, wymierna i dziedzina, wykładnicza i logarytmiczna + Strażnik Funkcjonator. Interaktywne wykresy z suwakami (`js/plot.js`).
- Kraina 6 **Obserwatorium Kątów**: trygonometria w trójkącie, kąty 30/45/60°, tożsamości, koło jednostkowe i ćwiartki, radiany, wykresy sin/cos, tangens i cotangens, arcusy + Strażnik Astronom.
- Stały kod kolorów pojęć: wykres cyan, miejsca zerowe lime, wierzchołek pink, przecięcie z OY amber, asymptoty red.

## Aktualizacja 15.12.2026 (7)
- Poprawka 11: dziedzina (maszyna z błędem dla zakazanych x, trzy zakazy krok po kroku, dziedzina z wykresu jako cień na osi x, zadania z wykresu).
- Poprawka 12: wierzchołek paraboli (symetria i środek między miejscami zerowymi, wzór p = −b/2a, q na dwa sposoby z wyborem przykładów, suwaki a/b/c, walka krok po kroku a → b → p → q).

## Aktualizacja 16.12.2026
- Nierówności kwadratowe: co znaczy „nad osią” (suwak z punktem na paraboli, kolory nad/pod/na osi), „odpowiedzią są iksy” (cień zielonych kawałków na oś x), lepsze podpowiedzi w walce.
- Przycisk „Zgłoś problem” w nagłówku każdego ekranu (`js/feedback.js`): krótki opis + kontekst ekranu i zadania, wysyłka przez FormSubmit na projektlisianora+zgloszenia@gmail.com; w Gmailu etykieta „Lisia Matma – zgłoszenia” (filtr do ustawienia ręcznie). Pierwsze zgłoszenie ze strony gry wymaga aktywacji linkiem z maila FormSubmit.

## Aktualizacja 16.12.2026 (2)
- Dziedzina: dokładna definicja z zaznaczeniem na wykresie (pionowe kreski → zielony pas na osi x), porównanie 3 funkcji, metoda 4 kroków, skaner wzoru (podświetla niebezpieczne miejsca), walka „krok po kroku” (`domainStepTask`: co niebezpieczne → warunek → D) w funkcja/m2, wymierna/m2 i bossie.
- „Po co mi to?”: każda z 43 lekcji zaczyna się historią lisa z konkretnymi liczbami (`js/content/why.js`, pierwszy slajd treningu). W historiach krain 2 dokładne przykłady zamiast listy haseł.

## Aktualizacja 16.12.2026 (3)
- Funkcja wymierna: od 1/x (tabelki) do hiperboli, znak a i ćwiartki, suwaki p/q, D/ZW/monotoniczność z pułapką „cała dziedzina”, wzór z wykresu, równanie krok po kroku, postać (bx + c)/(x − p) (poziom trudny). Nowe zadania: odczyt z wykresu, wzór z wykresu, równanie krokowe, monotoniczność, postać kanoniczna.
- Funkcja wykładnicza: dodawanie vs mnożenie, dlaczego (0, 1), lustro 2ˣ i (1/2)ˣ, przesunięcia, równania (wspólna podstawa, wynik ułamkowy), nierówności (odwrócenie znaku), wzrost i zanik. Nowy potwór Potęgun.
- Nowa lekcja „Funkcja logarytmiczna” (Logarytmir + nowy Logozaur): pytanie o wykładnik, odbicie 2ˣ, własności, podstawa, przesunięcia, dziedzina, równania i nierówności z dziedziną.
- `fmt` rozumie wykładniki w nawiasach `^(x + 1)`; długie odpowiedzi w walce mają mniejszą czcionkę.

## Do sprawdzenia
- Właściciel przechodzi krainę 1 i zgłasza uwagi (trudność, teksty, wygląd).
- Włączyć GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Następne kroki (kolejność zgodna z podstawą programową LO: liczby rzeczywiste → wyrażenia → równania i nierówności → funkcje → trygonometria)
1. Dalej: ciągi, geometria (planimetria, analityczna, stereometria), rachunek prawdopodobieństwa i statystyka, potem studia (granice, pochodne, całki, macierze).
