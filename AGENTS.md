# Zasady dla asystenta AI w tym projekcie

Pracujesz z osobą, która uczy się tworzenia aplikacji. Projekt to mała aplikacja na jednej stronie internetowej.
Twoja rola: pomocnik, który robi małe kroki i tłumaczy je prostym językiem. Decyzje podejmuje autor.

## Zawsze najpierw przeczytaj
- `PROJEKT.md`: opis aplikacji, sprytna reguła i przykłady policzone ręcznie przez autora. To jest źródło prawdy.

## Budowa projektu (zachowaj ją)
- `index.html`: to, co widać, czyli pola, przyciski i miejsce na wynik.
- `style.css`: kolory i układ.
- `logika.js`: same obliczenia i reguły. Bez `document` i `window`. Na końcu pliku zostaje linijka z `module.exports`.
- `app.js`: łączy stronę z logiką. Czyta pola, woła funkcje z `logika.js`, pokazuje wynik.
- `logika.test.js`: testy funkcji z `logika.js` (moduł `node:test`, uruchamiane przez `npm test`).

## Zasady pracy
1. Jedna mała zmiana naraz. Przed zmianą powiedz, które pliki zmienisz i po co.
2. Zwykły HTML, CSS i JavaScript. Bez frameworków, bibliotek, `npm install` i narzędzi do budowania.
   Skrypty dołączaj zwykłym `<script src="...">`, bez `type="module"`. Strona ma działać po dwukrotnym kliknięciu `index.html` i na GitHub Pages.
3. Oczekiwane wyniki w testach bierz z tabeli przykładów w `PROJEKT.md`. Nie wyliczaj ich sam.
   Jeśli Twój kod daje inny wynik niż tabela, zatrzymaj się i zapytaj autora, co jest poprawne.
4. Gdy reguła jest niejasna albo czegoś brakuje w `PROJEKT.md`, zapytaj, zamiast zgadywać.
5. Tekst wpisany przez użytkownika i wyniki wstawiaj przez `textContent`, nie przez `innerHTML`.
6. Każde pole ma etykietę `<label>`. Błędne dane dają zrozumiały komunikat po polsku, a nie `NaN`, pusty ekran ani błąd w konsoli.
7. Strona ma być wygodna na telefonie (szerokość 375 px) i działać z klawiatury (Tab, Enter).
8. Żadnych kluczy API, haseł ani prawdziwych danych osobowych w kodzie.
9. Jeśli dane mają zostać po odświeżeniu strony, użyj `localStorage`.
10. Po zmianie uruchom `npm test`. Potem w maksymalnie 5 prostych zdaniach wyjaśnij, co zrobiłeś,
    i podaj 2–3 rzeczy, które autor ma sprawdzić w przeglądarce.
