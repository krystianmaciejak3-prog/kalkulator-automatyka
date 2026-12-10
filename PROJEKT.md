# Karta projektu

## 1. Moja aplikacja w jednym zdaniu

Moja aplikacja pomaga automatykom i mechatronikom przeliczać sygnał prądowy 4–20 mA na wartość fizyczną mierzoną przez czujnik oraz odwrotnie.

- Nazwa aplikacji: Kalkulator automatyka 4–20 mA
- Autor: Krystian Maciejak
- Pomysł: własny, związany z automatyką przemysłową.

## 2. Kto i kiedy jej używa?

Automatyk podczas uruchamiania lub diagnostyki maszyny sprawdza sygnał z czujnika przemysłowego. Aplikacja umożliwia szybkie przeliczenie prądu na temperaturę, ciśnienie lub inną wielkość fizyczną.

## 3. Co użytkownik wpisuje, a co widzi?

| Użytkownik wpisuje lub wybiera | Jednostka albo przykład |
|---|---|
| Kierunek przeliczenia | Prąd na wartość fizyczną lub wartość fizyczna na prąd |
| Natężenie prądu lub wartość fizyczna, zależnie od kierunku | 12 mA lub 50 °C |
| Dolna granica pomiarowa | 0 |
| Górna granica pomiarowa | 100 |
| Jednostka pomiarowa | °C, bar, MPa, mm, %, obr/min lub „Inna” |

Po wybraniu opcji „Inna” użytkownik wpisuje własną jednostkę w dodatkowym wymaganym polu.

| Użytkownik widzi jako wynik | Przykład |
|---|---|
| Wartość fizyczna z jednostką, wyróżniona dużą czcionką | 50,00 °C |
| Wynik przeliczenia odwrotnego, wyróżniony dużą czcionką | 12,00 mA |
| Podane natężenie prądu lub podana wartość fizyczna | 12 mA lub 50 °C |
| Dolna granica pomiarowa | 0 °C |
| Górna granica pomiarowa | 100 °C |
| Wskaźnik poziomu sygnału | 50% |

## 4. Sprytna reguła

Wartość = minimum + ((prąd - 4) / 16) × (maksimum - minimum).

Prąd = 4 + 16 × (wartość - minimum) / (maksimum - minimum).

Poziom sygnału w procentach = ((prąd - 4) / 16) × 100.

Prąd musi mieścić się w zakresie od 4 do 20 mA włącznie.
Górna granica musi być większa od dolnej. Granice mogą być ujemne i ułamkowe.
W polach liczbowych można używać przecinka lub kropki jako separatora dziesiętnego.

Obliczenia wykonuje się bez wcześniejszego zaokrąglania. Wyświetlana wartość jest standardowo zaokrąglana do dwóch miejsc po przecinku i zawsze zawiera dwie cyfry po polskim separatorze dziesiętnym.

Jeśli pole jest puste lub zawiera błędną wartość, kalkulator pomija obliczenie, ukrywa poprzedni wynik, wyróżnia błędne pole na czerwono i wyświetla odpowiedni komunikat.

| Przyczyna | Komunikat |
|---|---|
| Puste wymagane pole | Uzupełnij wszystkie wymagane pola. |
| Niepoprawny zapis liczby | Wprowadź poprawną liczbę. |
| Prąd poza zakresem | Prąd musi mieścić się w zakresie 4–20 mA. |
| Wartość fizyczna poza zakresem | Wartość fizyczna musi mieścić się w zakresie pomiarowym. |
| Górna granica jest równa dolnej lub od niej mniejsza | Górna granica musi być większa od dolnej. |

## 5. Przykłady policzone ręcznie

| Przykład | Dane | Mój rachunek | Oczekiwany wynik |
|---|---|---|---|
| A | 12 mA, zakres 0–100 °C | (12-4)/16 × 100 | 50,00 °C |
| B | 8 mA, zakres 0–10 bar | (8-4)/16 × 10 | 2,50 bar |
| Błędne dane | 25 mA | Nie obliczam | Prąd musi mieścić się w zakresie 4–20 mA. |

## 6. Wersja 1: działa na koniec spotkania 15

- [x] Formularz z polami pomiarowymi.
- [x] Wynik zgodny z przykładami A i B.
- [x] Zrozumiały komunikat przy błędnych danych.
- [x] Testy automatyczne.

## 7. Wersja 2: spotkanie 16

- [x] Przeliczanie odwrotne wartości fizycznej na mA. Wartość musi mieścić się w zakresie pomiarowym, a wynik w mA jest wyświetlany z dwoma miejscami po przecinku.
- [x] Graficzny wskaźnik sygnału w obu kierunkach przeliczenia. 4 mA odpowiada 0%, a 20 mA odpowiada 100%.
- [x] Historia ostatnich 10 poprawnych obliczeń, od najnowszego, zapisywana lokalnie w przeglądarce z możliwością wyczyszczenia.
- [x] Dodatkowe testy przeliczania odwrotnego, wskaźnika i limitu historii. Łącznie 15 zaliczonych, 0 błędów.

## 8. Czego świadomie NIE robię

- Logowania i kont użytkowników.
- Bazy danych na serwerze.
- Bezpośredniego połączenia ze sterownikiem PLC.

## 9. Dziennik pracy z AI

| Kiedy | Co zleciłem | Co zrobiłem z odpowiedzią i dlaczego |
|---|---|---|
| 10.12.2026 | Przygotowanie karty projektu | Wybrałem kalkulator związany z automatyką przemysłową. |
| 10.12.2026 | Rozmowa z AI w roli pierwszego klienta | Odpowiedziałem na pięć pytań o dane, wynik, zaokrąglanie, zakres i błędy. Zatwierdziłem zapis ustaleń w karcie projektu. |
| 10.12.2026 | Przygotowanie logiki, testów automatycznych i interfejsu wersji 1 | Sprawdziłem aplikację w przeglądarce. Wszystkie sześć testów praktycznych zakończyło się pomyślnie, w tym sprawdzenie widoku przy szerokości 375 px. |
| 10.12.2026 | Rozbudowa aplikacji do wersji 2 | Zleciłem przeliczanie odwrotne, wskaźnik sygnału i historię oraz sprawdzenie ich logiki w testach automatycznych. Zestaw zakończył się wynikiem 15 zaliczonych i 0 błędów. |
| 10.12.2026 | Przygotowanie końcowej dokumentacji | Zleciłem uzupełnienie README i karty projektu oraz przegląd plików pod kątem danych poufnych. |

## 10. Następny krok

Sprawdzenie wersji 2 w przeglądarce, w tym przeliczania odwrotnego, wskaźnika i historii na komputerze oraz telefonie. Dodanie zrzutu ekranu i uzupełnienie README o adres GitHub Pages po publikacji.
