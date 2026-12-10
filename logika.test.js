// logika.test.js = automatyczna kontrola obliczeń. Uruchom w terminalu: npm test
// Oczekiwane wyniki bierzemy z tabeli przykładów w PROJEKT.md, czyli z rachunku zrobionego ręcznie.

const test = require('node:test');
const assert = require('node:assert/strict');
const { naOsobe, przeliczSygnal, przeliczWartoscNaPrad, procentSygnalu, dodajDoHistorii } = require('./logika.js');

test('100 zł na 4 osoby to 25 zł', () => {
  assert.equal(naOsobe(100, 4), 25);
});

test('100 zł na 3 osoby to 33,34 zł (zaokrąglenie w górę)', () => {
  assert.equal(naOsobe(100, 3), 33.34);
});

test('0 osób daje czytelny komunikat zamiast wyniku', () => {
  assert.throws(() => naOsobe(100, 0), /co najmniej 1/);
});

test('przykład A z PROJEKT.md', () => {
  assert.deepEqual(przeliczSygnal({ prad: 12, minimum: 0, maksimum: 100, jednostka: '°C' }), {
    wartosc: 50,
    tekst: '50,00 °C',
    jednostka: '°C',
    prad: 12,
    minimum: 0,
    maksimum: 100,
  });
});

test('przykład B z PROJEKT.md', () => {
  const wynik = przeliczSygnal({ prad: 8, minimum: 0, maksimum: 10, jednostka: 'bar' });
  assert.equal(wynik.tekst, '2,50 bar');
});

test('4 i 20 mA odpowiadają granicom ujemnego zakresu', () => {
  const zakres = { minimum: '-25,125', maksimum: '-10.5', jednostka: '°C' };
  const dolnyWynik = przeliczSygnal({ ...zakres, prad: '4,0' });
  const gornyWynik = przeliczSygnal({ ...zakres, prad: '20.0' });
  assert.equal(dolnyWynik.wartosc, dolnyWynik.minimum);
  assert.equal(dolnyWynik.tekst, '-25,13 °C');
  assert.equal(gornyWynik.wartosc, gornyWynik.maksimum);
  assert.equal(gornyWynik.tekst, '-10,50 °C');
});

test('opcja Inna używa wpisanej jednostki', () => {
  const wynik = przeliczSygnal({
    prad: '8', minimum: '0', maksimum: '10', jednostka: 'Inna', innaJednostka: ' kPa ',
  });
  assert.equal(wynik.tekst, '2,50 kPa');
});

const dane = { prad: 12, minimum: 0, maksimum: 100, jednostka: '°C' };

test('puste pola, w tym własna jednostka, dają komunikat i nazwę pola', () => {
  assert.throws(() => przeliczSygnal({ ...dane, minimum: ' ' }), {
    message: 'Uzupełnij wszystkie wymagane pola.',
    pole: 'minimum',
  });
  assert.throws(() => przeliczSygnal({ ...dane, jednostka: 'Inna' }), {
    message: 'Uzupełnij wszystkie wymagane pola.',
    pole: 'innaJednostka',
  });
});

test('niepoprawny zapis i wartości nieskończone dają komunikat o liczbie', () => {
  for (const prad of ['12 mA', '1,2.3', NaN, Infinity]) {
    assert.throws(() => przeliczSygnal({ ...dane, prad }), {
      message: 'Wprowadź poprawną liczbę.',
      pole: 'prad',
    });
  }
});

test('prąd poza zakresem daje komunikat z PROJEKT.md', () => {
  for (const prad of ['3,99', '20.01', 25]) {
    assert.throws(() => przeliczSygnal({ ...dane, prad }), {
      message: 'Prąd musi mieścić się w zakresie 4–20 mA.',
      pole: 'prad',
    });
  }
});

test('górna granica musi być większa od dolnej', () => {
  for (const maksimum of [0, -1]) {
    assert.throws(() => przeliczSygnal({ ...dane, maksimum }), {
      message: 'Górna granica musi być większa od dolnej.',
      pole: 'maksimum',
    });
  }
});

test('przeliczenie odwrotne odtwarza prąd z przykładów A i B', () => {
  assert.equal(przeliczWartoscNaPrad({ ...dane, wartoscFizyczna: '50,00' }).tekst, '12,00 mA');
  assert.equal(przeliczWartoscNaPrad({
    minimum: 0, maksimum: 10, jednostka: 'Inna', innaJednostka: 'bar', wartoscFizyczna: '2.50',
  }).tekst, '8,00 mA');
});

test('granice ujemnego zakresu odpowiadają 0% i 100% sygnału', () => {
  const zakres = { minimum: '-25,125', maksimum: '-10.5', jednostka: '°C' };
  for (const [wartoscFizyczna, prad, procent] of [[zakres.minimum, 4, 0], [zakres.maksimum, 20, 100]]) {
    const wynik = przeliczWartoscNaPrad({ ...zakres, wartoscFizyczna });
    assert.equal(wynik.prad, prad);
    assert.equal(procentSygnalu(wynik.prad), procent);
  }
  assert.equal(procentSygnalu(dane.prad), 50);
});

test('przeliczenie odwrotne wskazuje brak, zły zapis i przekroczenie zakresu', () => {
  const przypadki = [
    ['', 'Uzupełnij wszystkie wymagane pola.'],
    ['50 °C', 'Wprowadź poprawną liczbę.'],
    [-1, 'Wartość fizyczna musi mieścić się w zakresie pomiarowym.'],
    [101, 'Wartość fizyczna musi mieścić się w zakresie pomiarowym.'],
  ];
  for (const [wartoscFizyczna, message] of przypadki) {
    assert.throws(() => przeliczWartoscNaPrad({ ...dane, wartoscFizyczna }), {
      message, pole: 'wartoscFizyczna',
    });
  }
});

test('historia zachowuje dziesięć najnowszych wpisów, zaczynając od ostatniego', () => {
  const historia = Array.from({ length: 10 }, (_, indeks) => indeks);
  assert.deepEqual(dodajDoHistorii(historia, 10), [10, 0, 1, 2, 3, 4, 5, 6, 7, 8]);
  assert.equal(historia.length, 10);
  assert.deepEqual(dodajDoHistorii([], 10), [10]);
});
