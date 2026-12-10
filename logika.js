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
  const { liczby, skala, miejsca } = sprowadzDoWspolnejSkali([wejscie, minimum, maksimum]);
  const [wejscieDokladne, minimumDokladne, maksimumDokladne] = liczby;
  if (maksimumDokladne <= minimumDokladne) {
    zglosBladPola('maksimum', 'Górna granica musi być większa od dolnej.');
  }
  const zakres = { jednostka: jednostkaWyniku.trim(), minimum: dolnaGranica, maksimum: gornaGranica };
  return { odczyt, zakres, skala, miejsca, wejscieDokladne, minimumDokladne, maksimumDokladne };
}

function sprowadzDoWspolnejSkali(wartosci) {
  // Zachowujemy cyfry wpisane w formularzu, również gdy Number traci ich część.
  const zapisy = wartosci.map(wartosc => {
    const [mantysa, wykladnik = '0'] = String(wartosc).trim().replace(',', '.').split('e');
    const [calosc, ulamek = ''] = mantysa.split('.');
    return { cyfry: BigInt(calosc + ulamek), miejsca: ulamek.length - Number(wykladnik) };
  });
  const miejsca = Math.max(0, ...zapisy.map(zapis => zapis.miejsca));
  const liczby = zapisy.map(zapis => zapis.cyfry * 10n ** BigInt(miejsca - zapis.miejsca));
  return { liczby, miejsca, skala: 10n ** BigInt(miejsca) };
}

function formatujUlamek(licznik, mianownik, jednostka) {
  const ujemny = licznik < 0n;
  const setne = (ujemny ? -licznik : licznik) * 100n;
  // Połówki zaokrąglamy od zera, porównując dokładną resztę z połową mianownika.
  const zaokraglone = (setne + mianownik / 2n) / mianownik;
  const cyfry = String(zaokraglone).padStart(3, '0');
  return (ujemny ? '-' : '') + cyfry.slice(0, -2) + ',' + cyfry.slice(-2) + ' ' + jednostka;
}

function procentSygnalu(prad) {
  return ((prad - 4) / 16) * 100;
}

function przeliczSygnal(dane = {}) {
  const { odczyt: prad, zakres, skala, miejsca, wejscieDokladne, minimumDokladne, maksimumDokladne } =
    odczytajDanePomiarowe('prad', dane.prad, dane);
  if (wejscieDokladne < 4n * skala || wejscieDokladne > 20n * skala) {
    zglosBladPola('prad', 'Prąd musi mieścić się w zakresie 4–20 mA.');
  }
  const krok = wejscieDokladne - 4n * skala;
  const licznik = 16n * skala * minimumDokladne + krok * (maksimumDokladne - minimumDokladne);
  const mianownik = 16n * skala * skala;
  // 16 × 625 = 10 000, więc ułamek można zamienić na dokładny zapis dziesiętny.
  const wartosc = Number(`${licznik * 625n}e-${2 * miejsca + 4}`);
  return {
    ...zakres, prad, wartosc,
    tekst: formatujUlamek(licznik, mianownik, zakres.jednostka),
    tekstProcentu: formatujUlamek(krok * 100n, 16n * skala, '%'),
  };
}

function przeliczWartoscNaPrad(dane = {}) {
  const { odczyt: wartosc, zakres, wejscieDokladne, minimumDokladne, maksimumDokladne } =
    odczytajDanePomiarowe('wartoscFizyczna', dane.wartoscFizyczna, dane);
  if (wejscieDokladne < minimumDokladne || wejscieDokladne > maksimumDokladne) {
    zglosBladPola('wartoscFizyczna', 'Wartość fizyczna musi mieścić się w zakresie pomiarowym.');
  }
  const rozpietosc = maksimumDokladne - minimumDokladne;
  const krok = wejscieDokladne - minimumDokladne;
  const licznik = 4n * rozpietosc + 16n * krok;
  const prad = Number(`${licznik * 10n ** 20n / rozpietosc}e-20`);
  return {
    ...zakres, prad, wartosc,
    tekst: formatujUlamek(licznik, rozpietosc, 'mA'),
    tekstProcentu: formatujUlamek(krok * 100n, rozpietosc, '%'),
  };
}

function dodajDoHistorii(historia, wpis) {
  return [wpis, ...historia].slice(0, 10);
}

// Dzięki tej linijce testy w Node.js mogą użyć funkcji. Przeglądarka ją pomija.
if (typeof module !== 'undefined') module.exports = { naOsobe, przeliczSygnal, przeliczWartoscNaPrad, procentSygnalu, dodajDoHistorii };
