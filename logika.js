// logika.js = „MÓZG” aplikacji: same obliczenia i reguły.
// Nie ma tu pól ani przycisków, więc te funkcje sprawdzisz testem (npm test) bez klikania.

// Funkcja używana przez formularz startowy.
// Dzieli kwotę po równo i zaokrągla w górę do pełnego grosza, żeby rachunek się domknął.
function naOsobe(kwotaZl, liczbaOsob) {
  if (!Number.isInteger(liczbaOsob) || liczbaOsob < 1) {
    throw new Error('Wpisz liczbę osób: co najmniej 1.');
  }
  if (!Number.isFinite(kwotaZl) || kwotaZl < 0) {
    throw new Error('Wpisz kwotę: 0 zł albo więcej.');
  }
  // Liczymy w groszach, bo komputer nie przechowuje dokładnie ułamków (0,1 + 0,2 daje 0,30000000000000004).
  const grosze = Math.round(kwotaZl * 100);
  return Math.ceil(grosze / liczbaOsob) / 100;
}

function zglosBladPola(pole, komunikat) {
  const blad = new Error(komunikat);
  blad.pole = pole;
  throw blad;
}

function czyBrakWartosci(wartosc) {
  return wartosc == null || (typeof wartosc === 'string' && wartosc.trim() === '');
}

function odczytajLiczbe(wartosc, pole) {
  if (typeof wartosc === 'string' && /^[+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(wartosc.trim())) {
    wartosc = Number(wartosc.trim().replace(',', '.'));
  }
  if (!Number.isFinite(wartosc)) {
    zglosBladPola(pole, 'Wprowadź poprawną liczbę.');
  }
  return wartosc;
}

function odczytajDanePomiarowe(poleWejscia, wejscie, { minimum, maksimum, jednostka, innaJednostka }) {
  const poleJednostki = jednostka === 'Inna' ? 'innaJednostka' : 'jednostka';
  const jednostkaWyniku = jednostka === 'Inna' ? innaJednostka : jednostka;
  const pola = { [poleWejscia]: wejscie, minimum, maksimum, [poleJednostki]: jednostkaWyniku };
  for (const [pole, wartosc] of Object.entries(pola)) {
    if (czyBrakWartosci(wartosc)) {
      zglosBladPola(pole, 'Uzupełnij wszystkie wymagane pola.');
    }
  }
  if (typeof jednostkaWyniku !== 'string') {
    zglosBladPola(poleJednostki, 'Wprowadź poprawną jednostkę.');
  }

  const odczyt = odczytajLiczbe(wejscie, poleWejscia);
  const dolnaGranica = odczytajLiczbe(minimum, 'minimum');
  const gornaGranica = odczytajLiczbe(maksimum, 'maksimum');
  if (gornaGranica <= dolnaGranica) {
    zglosBladPola('maksimum', 'Górna granica musi być większa od dolnej.');
  }
  return { odczyt, jednostka: jednostkaWyniku.trim(), minimum: dolnaGranica, maksimum: gornaGranica };
}

function formatujWynik(liczba, jednostka) {
  return liczba.toLocaleString('pl-PL', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: false,
  }) + ' ' + jednostka;
}

function procentSygnalu(prad) {
  return ((prad - 4) / 16) * 100;
}

function przeliczSygnal(dane = {}) {
  const { odczyt: prad, ...zakres } = odczytajDanePomiarowe('prad', dane.prad, dane);
  if (prad < 4 || prad > 20) {
    zglosBladPola('prad', 'Prąd musi mieścić się w zakresie 4–20 mA.');
  }
  const udzial = (prad - 4) / 16;
  // Średnia ważona daje dokładne granice i nie wymaga odejmowania ich od siebie.
  const wartosc = (1 - udzial) * zakres.minimum + udzial * zakres.maksimum;
  return { ...zakres, prad, wartosc, tekst: formatujWynik(wartosc, zakres.jednostka) };
}

function przeliczWartoscNaPrad(dane = {}) {
  const { odczyt: wartosc, ...zakres } = odczytajDanePomiarowe('wartoscFizyczna', dane.wartoscFizyczna, dane);
  const { minimum, maksimum } = zakres;
  if (wartosc < minimum || wartosc > maksimum) {
    zglosBladPola('wartoscFizyczna', 'Wartość fizyczna musi mieścić się w zakresie pomiarowym.');
  }
  const rozpietosc = maksimum - minimum;
  // Dla bardzo szerokiego zakresu dzielenie granic przez dwa zapobiega przepełnieniu.
  const udzial = Number.isFinite(rozpietosc)
    ? (wartosc - minimum) / rozpietosc
    : (wartosc / 2 - minimum / 2) / (maksimum / 2 - minimum / 2);
  const prad = 4 + 16 * udzial;
  return { ...zakres, prad, wartosc, tekst: formatujWynik(prad, 'mA') };
}

function dodajDoHistorii(historia, wpis) {
  return [wpis, ...historia].slice(0, 10);
}

// Dzięki tej linijce testy w Node.js mogą użyć funkcji. Przeglądarka ją pomija.
if (typeof module !== 'undefined') module.exports = { naOsobe, przeliczSygnal, przeliczWartoscNaPrad, procentSygnalu, dodajDoHistorii };
