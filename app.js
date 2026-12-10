const formularz = document.querySelector('#formularz');
const pola = formularz.elements;
const poleInnejJednostki = document.querySelector('#pole-innej-jednostki');
const komunikat = document.querySelector('#komunikat');
const wynik = document.querySelector('#wynik');
const podpowiedz = document.querySelector('#podpowiedz');
const wartosc = document.querySelector('#wartosc');
const etykietaWejscia = document.querySelector('#etykieta-wejscia');
const wynikWejscie = document.querySelector('#wynik-wejscie');
const wynikMinimum = document.querySelector('#wynik-minimum');
const wynikMaksimum = document.querySelector('#wynik-maksimum');
const polePradu = document.querySelector('#pole-pradu');
const poleWartosci = document.querySelector('#pole-wartosci');
const wskaznik = document.querySelector('#wskaznik');
const procent = document.querySelector('#procent');
const listaHistorii = document.querySelector('#lista-historii');
const statusHistorii = document.querySelector('#status-historii');
const przyciskHistorii = document.querySelector('#wyczysc-historie');
const kluczHistorii = 'kalkulator-automatyka-historia';
let blednePole;
let historia = odczytajHistorie() ?? [];

function odczytajHistorie() {
  let tekst;
  try {
    tekst = localStorage.getItem(kluczHistorii);
  } catch {
    return null;
  }
  try {
    const zapis = JSON.parse(tekst);
    if (Array.isArray(zapis)) {
      return zapis.filter(wpis => typeof wpis === 'string').slice(0, 10);
    }
  } catch {
    // Uszkodzoną historię traktujemy jak pustą.
  }
  return [];
}

function pokazHistorie() {
  const elementy = historia.map(wpis => {
    const element = document.createElement('li');
    element.textContent = wpis;
    return element;
  });
  listaHistorii.replaceChildren(...elementy);
  listaHistorii.hidden = historia.length === 0;
  przyciskHistorii.disabled = historia.length === 0;
  statusHistorii.textContent = historia.length ? '' : 'Brak zapisanych obliczeń.';
}

function zapiszHistorie(zmienHistorie) {
  historia = zmienHistorie(odczytajHistorie() ?? historia);
  pokazHistorie();
  try {
    if (historia.length) {
      localStorage.setItem(kluczHistorii, JSON.stringify(historia));
    } else {
      localStorage.removeItem(kluczHistorii);
    }
  } catch {
    statusHistorii.textContent = 'Zapis lokalny jest niedostępny w tej przeglądarce.';
  }
}

function aktualizujHistorie(zmienHistorie) {
  const zapisz = () => zapiszHistorie(zmienHistorie);
  // Blokada obejmuje odczyt i zapis, by równoczesne operacje nie nadpisywały się.
  if (navigator.locks) {
    return navigator.locks.request(kluczHistorii, zapisz).catch(zapisz);
  }
  return zapisz();
}

window.addEventListener('storage', (zdarzenie) => {
  if (zdarzenie.key === kluczHistorii || zdarzenie.key === null) {
    const aktualnaHistoria = odczytajHistorie();
    if (aktualnaHistoria !== null) {
      historia = aktualnaHistoria;
      pokazHistorie();
    }
  }
});

function ustawPoleJednostki(wlasnaJednostka) {
  poleInnejJednostki.hidden = !wlasnaJednostka;
  pola.innaJednostka.disabled = !wlasnaJednostka;
}

function wyczyscBlad() {
  blednePole?.removeAttribute('aria-invalid');
  blednePole?.removeAttribute('aria-describedby');
  blednePole = undefined;
  komunikat.textContent = '';
}

function ustawKierunek(naPrad) {
  polePradu.hidden = naPrad;
  pola.prad.disabled = naPrad;
  poleWartosci.hidden = !naPrad;
  pola.wartoscFizyczna.disabled = !naPrad;
}

function pokazWynik(obliczenie, naPrad) {
  wartosc.textContent = obliczenie.tekst;
  // Zachowujemy dokładność danych wpisanych przez użytkownika.
  const poleWejscia = naPrad ? pola.wartoscFizyczna : pola.prad;
  const jednostkaWejscia = naPrad ? obliczenie.jednostka : 'mA';
  etykietaWejscia.textContent = naPrad ? 'Podana wartość fizyczna' : 'Natężenie prądu';
  wynikWejscie.textContent = poleWejscia.value.trim().replace('.', ',') + ' ' + jednostkaWejscia;
  wynikMinimum.textContent = pola.minimum.value.trim().replace('.', ',') + ' ' + obliczenie.jednostka;
  wynikMaksimum.textContent = pola.maksimum.value.trim().replace('.', ',') + ' ' + obliczenie.jednostka;
  wskaznik.value = procentSygnalu(obliczenie.prad);
  procent.textContent = obliczenie.tekstProcentu;
  wskaznik.setAttribute('aria-valuetext', procent.textContent);
  podpowiedz.hidden = true;
  wynik.hidden = false;
}

pola.kierunek.addEventListener('change', () => {
  ustawKierunek(pola.kierunek.value === 'na-prad');
  wyczyscBlad();
  wynik.hidden = true;
  podpowiedz.hidden = false;
});

pola.jednostka.addEventListener('change', () => {
  ustawPoleJednostki(pola.jednostka.value === 'Inna');
  if (blednePole === pola.innaJednostka && pola.innaJednostka.disabled) {
    wyczyscBlad();
  }
});

formularz.addEventListener('submit', (zdarzenie) => {
  zdarzenie.preventDefault();
  wyczyscBlad();

  const naPrad = pola.kierunek.value === 'na-prad';
  const przelicz = naPrad ? przeliczWartoscNaPrad : przeliczSygnal;
  let obliczenie;
  try {
    obliczenie = przelicz({
      prad: pola.prad.value,
      wartoscFizyczna: pola.wartoscFizyczna.value,
      minimum: pola.minimum.value,
      maksimum: pola.maksimum.value,
      jednostka: pola.jednostka.value,
      innaJednostka: pola.innaJednostka.value,
    });
  } catch (blad) {
    wynik.hidden = true;
    podpowiedz.hidden = true;
    komunikat.textContent = blad.message;
    blednePole = pola.namedItem(blad.pole);
    blednePole?.setAttribute('aria-invalid', 'true');
    blednePole?.setAttribute('aria-describedby', 'komunikat');
    blednePole?.focus();
    return;
  }
  pokazWynik(obliczenie, naPrad);
  const zakres = wynikMinimum.textContent + ' – ' + wynikMaksimum.textContent;
  const wpis = wynikWejscie.textContent + ' → ' + obliczenie.tekst + ' (zakres ' + zakres + ')';
  return aktualizujHistorie(aktualna => dodajDoHistorii(aktualna, wpis));
});

formularz.addEventListener('reset', () => {
  wyczyscBlad();
  ustawPoleJednostki(false);
  ustawKierunek(false);
  wynik.hidden = true;
  podpowiedz.hidden = false;
  pola.prad.focus();
});

przyciskHistorii.addEventListener('click', async () => {
  await aktualizujHistorie(() => []);
  statusHistorii.setAttribute('tabindex', '-1');
  statusHistorii.focus();
});

ustawKierunek(pola.kierunek.value === 'na-prad');
ustawPoleJednostki(pola.jednostka.value === 'Inna');
pokazHistorie();
