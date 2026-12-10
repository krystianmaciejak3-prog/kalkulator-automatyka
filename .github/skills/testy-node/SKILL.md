---
name: testy-node
description: Pisze i uruchamia testy sprytnej reguły z logika.js na podstawie przykładów z PROJEKT.md. Użyj, gdy autor prosi o testy, o sprawdzenie obliczeń albo o odtworzenie błędu.
---
1. Przeczytaj PROJEKT.md. Wypisz przykłady z tabeli: dane wejściowe i oczekiwany wynik z jednostką.
2. W logika.test.js dopisz po jednym teście na przykład: A, B, błędne dane oraz jeden przypadek graniczny (np. dokładnie na progu reguły).
   Używaj `const test = require('node:test')` i `const assert = require('node:assert/strict')`. Nazwa testu ma mówić po polsku, co sprawdza, np. „10 osób ze średnim apetytem to 4 pizze”.
3. Oczekiwane wartości przepisz z tabeli w PROJEKT.md. Nie wyliczaj ich sam. Przypadek graniczny zaproponuj autorowi razem z wynikiem i poczekaj na potwierdzenie.
4. Nie zmieniaj logika.js. Uruchom `npm test`.
5. Przy porażce podaj: nazwę testu, wynik oczekiwany, wynik otrzymany i jedno zdanie o możliwej przyczynie. Decyzję, czy poprawić kod, czy tabelę, zostaw autorowi.
