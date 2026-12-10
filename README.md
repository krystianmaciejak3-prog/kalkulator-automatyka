# Kalkulator automatyka 4–20 mA

Kalkulator przelicza sygnał prądowy 4–20 mA na wartość fizyczną mierzoną przez czujnik oraz odwrotnie. Automatyk lub mechatronik może użyć go podczas uruchamiania albo diagnostyki maszyny. Wystarczy podać zakres pomiarowy przetwornika, żeby porównać zmierzony prąd z odpowiadającą mu temperaturą, ciśnieniem lub inną wielkością fizyczną.

[Otwórz kalkulator na GitHub Pages](https://krystianmaciejak3-prog.github.io/kalkulator-automatyka/)

![Zrzut ekranu kalkulatora automatyka 4–20 mA](kalkulator.png.png)

## Funkcje

### Wersja 1

- Przeliczanie prądu na wartość fizyczną w zadanym zakresie pomiarowym. Granice mogą być ujemne lub ułamkowe, a liczby można wpisywać z przecinkiem lub kropką.
- Wybór jednostki z listy (°C, bar, MPa, mm, %, obr/min) oraz możliwość wpisania własnej jednostki.
- Duży wynik z jednostką, prąd wejściowy i obie granice pomiarowe. Wynik ma dwa miejsca po przecinku.
- Przyciski „Oblicz” i „Wyczyść”. Przy błędzie formularz wyświetla polski komunikat, wyróżnia błędne pole i ukrywa poprzedni wynik.
- Widok na komputer i telefon.

### Wersja 2

- Przeliczanie wartości fizycznej na prąd. Wartość wejściowa musi mieścić się w podanym zakresie pomiarowym.
- Graficzny wskaźnik poziomu sygnału od 0 do 100% w obu kierunkach przeliczenia.
- Historia 10 ostatnich poprawnych obliczeń, od najnowszego. Przeglądarka zapisuje ją lokalnie. Przycisk „Wyczyść historię” usuwa wpisy.

## Wzory i przykłady

`I` to prąd w mA, `x` to wartość fizyczna, a `min` i `max` to dolna i górna granica pomiarowa w tej samej jednostce co `x`. Górna granica musi być większa od dolnej.

| Obliczenie | Wzór |
|---|---|
| Prąd na wartość fizyczną | `x = min + ((I − 4) / 16) × (max − min)` |
| Wartość fizyczna na prąd | `I = 4 + 16 × (x − min) / (max − min)` |
| Poziom sygnału w procentach | `((I − 4) / 16) × 100` |

Prąd 4 mA odpowiada dolnej granicy i poziomowi 0%, a 20 mA odpowiada górnej granicy i poziomowi 100%. Kalkulator zaokrągla wynik do dwóch miejsc po przecinku podczas wyświetlania.

| Przykład | Dane i podstawienie | Wynik |
|---|---|---|
| A | 12 mA, zakres 0–100 °C. `0 + ((12 − 4) / 16) × 100` | 50,00 °C |
| B | 8 mA, zakres 0–10 bar. `0 + ((8 − 4) / 16) × 10` | 2,50 bar |
| Odwrotny | 50 °C, zakres 0–100 °C. `4 + 16 × (50 − 0) / 100` | 12,00 mA |
| Zaokrąglanie | 12 mA, zakres 0,08–0,09 bar. Dokładny wynik to 0,085 bar. | 0,09 bar |

## Technologie i uruchomienie

HTML tworzy formularz i panel wyniku, CSS odpowiada za wygląd i układ na różnych ekranach, a JavaScript wykonuje obliczenia, sprawdza dane i obsługuje historię. Node.js służy do uruchamiania testów automatycznych za pomocą wbudowanego modułu `node:test`.

1. Jeśli pobierasz projekt z GitHuba, wybierz **Code → Download ZIP** i rozpakuj archiwum.
2. Otwórz folder `kalkulator-automatyka`, a następnie dwukrotnie kliknij `index.html`. Aplikacja działa w przeglądarce bez instalowania pakietów i uruchamiania serwera.
3. Aby uruchomić testy, użyj Node.js 24 i wpisz w terminalu, w folderze z plikiem `package.json`:

   ```bash
   npm test
   ```

## Testy

**Automatyczne:** 18 zaliczonych, 0 błędów. Testy kalkulatora obejmują przykłady A i B, granice 4 i 20 mA, zakres ujemny, własną jednostkę i obsługę błędnych danych. Sprawdzają też przeliczanie odwrotne, poziom sygnału, limit historii i dokładność zaokrąglania. Test symulujący dwie karty potwierdził zachowanie obu wpisów oraz synchronizację wyczyszczenia historii. W zestawie są również trzy testy funkcji z pakietu startowego.

**Praktyczne:** autor przeprowadził w przeglądarce sześć prób wersji 1. Wszystkie zakończyły się pomyślnie, w tym sprawdzenie widoku mobilnego przy szerokości 375 px. Wyniki automatyczne obejmują też logikę wersji 2.

## Końcowy przegląd jakości

Końcowy przegląd potwierdził zgodność przykładów A i B z kartą projektu oraz czytelne komunikaty dla pustych i błędnych danych. W kodzie sprawdzono etykiety pól, rozdzielenie obliczeń od obsługi interfejsu i wyświetlanie danych przez `textContent`. Skan plików nie wykazał kluczy API ani zapisanych haseł. Po przeglądzie poprawiono zaokrąglanie w obu kierunkach i na wskaźniku procentowym oraz synchronizację historii między kartami.

## Wykorzystanie AI

Codex odegrał rolę pierwszego klienta i zadał pięć pytań o dane wejściowe, wynik, zaokrąglanie, zakres i obsługę błędów. Autor określił wymagania i potwierdził zapis zmian w karcie projektu. Na tej podstawie Codex pomógł przygotować logikę, testy, interfejs obu wersji i dokumentację. Przykłady A i B dostarczył autor, który również przeprowadził testy praktyczne wersji 1.

---

**Autor** — Krystian Maciejak · Projekt końcowy kursu „Praktyczne AI w IT”, 2026
