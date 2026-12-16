# Kontekst projektu dla Claude Code

## O co chodzi

Przebudowa strony łopienka.com (w DNS: xn--opienka-mjb.com) – Studenckiej Bazy Namiotowej PTTK „Łopienka” w Bieszczadach. Bazę prowadzi Klub PTTK „SBN Łopienka” przy Oddziale Międzyuczelnianym PTTK w Warszawie. Baza działa latem, nie ma prądu ani zasięgu, płatność tylko gotówką na miejscu. Dlatego strona jest jedynym „recepcjonistą”: wszystko, co gość ma wiedzieć, musi przeczytać przed wyjazdem.

Ten folder to prototyp do rozmowy z klubem, publikowany na GitHub Pages. Nie jest to jeszcze strona docelowa.

## Struktura

- `index.html` – start: sytuacja, pilne sprawy z domenami, nowa struktura, pytania do ustalenia (każde z kontekstem: o co chodzi i na co wpływa).
- `audyt.html` – pełny audyt obecnej strony.
- `prototyp/` – klikalna strona: `index.html` (główna z mapą-menu) + `baza`, `dojazd`, `przed-wyjazdem`, `okolica`, `grupy`, `o-nas`.
- `kierunki/` – cztery kierunki wizualne strony głównej + `index.html` z przełącznikiem komputer / telefon.
- `assets/mapa.js` – zachowanie mapy; dane mapy są w `<script type="application/json" class="map-data">` na każdej stronie z mapą.
- `assets/przejscia.css` i `assets/przejscia.js` – płynne przejścia między stronami `prototyp/` (View Transitions API). Kierunki wizualne celowo nie linkują do podstron (żeby nie myliły): mapa pokazuje w nich tylko opisy po najechaniu. Klik w punkt mapy: kółko działu rośnie w jego kolorze na cały ekran (splash), a z tego koloru wyłania się nowa strona. Obie strony przejścia muszą mieć podpięty CSS, a skrypt musi być w `<head>` bez `async`/`defer`. Nagłówek ma `view-transition-name`, więc na stronie może być tylko jeden `<header>`.
- `img/` – zdjęcia z obecnej strony bazy (niska rozdzielczość) i oficjalne logo PTTK (`pttk.png`).

Strony są samodzielnymi plikami HTML ze stylami w atrybutach `style` i w `<style>` w nagłówku. Nie ma kroku budowania. Edytuj HTML bezpośrednio. Elementy powtarzalne (nagłówek, stopka, mapa) są skopiowane w każdym pliku: zmiana w jednym miejscu wymaga zmiany we wszystkich.

## Decyzje, które już zapadły

- **Ton:** opisowo, jak opowieść dla ludzi, którzy lubią naturę, książki i chodzenie po górach. Bez krótkich haseł marketingowych, bez kafelków z liczbami i „korzyściami”.
- **Struktura:** 6 działów w kolejności decyzji gościa: Baza, Dojazd, Przed wyjazdem, Okolica, Grupy, O nas. Kontakt w stopce.
- **Mapa w nagłówku strony głównej** to menu: punkty w dolinie są aliasami działów. Nazwa działu jest główna, prawdziwe miejsce mniejszym pismem pod spodem:
  - Parking → Dojazd
  - Baza → Baza
  - Korbania → Przed wyjazdem
  - Sine Wiry → Okolica
  - Cerkiew → Grupy
  - Łopiennik → O nas
  Mapa jest poglądowa, nie w skali. Na hoverze kółko wypełnia się kolorem działu, szlaki się pogrubiają, reszta przygasa. Ruch ciągły: ludziki na szlakach, dym z ogniska. Na telefonie pod mapą jest lista działów. Inspiracja ruchem: tablica agentów na sentry.io/welcome (chodzi o ruch i interakcję, nie o styl).
- **Kierunek wizualny wybiera klub.** Cztery kierunki (A. Mapa, B. Noc, C. Zeszyt, D. Fotoreportaż) pokazujemy na równi: bez oznaczenia faworyta, bez domyślnego wyróżnienia któregoś z nich i bez opisów, które jeden stawiają nad innymi. Domyślnie w przełączniku jest zaznaczony pierwszy (A).
- **Język wizualny** pochodzi z koszulek bazy: kolory leśna `#24392D`, węgiel `#2B2B2A`, natural `#ECE5D6`, krem `#EFE6D2`, morela `#E8A87C`, teal `#5E9C98`, czerwień tabliczki `#C8322B`; kroje Archivo, Literata, IBM Plex Mono, Caveat; rysunki piórkiem (cerkiew, wiata, kubek, namiot).
- **Nie używać** jaskrawej palety „Kontra” z koszulek (to był eksperyment).
- **Logo PTTK** tylko z oficjalnego pliku (`img/pttk.png`), nigdy rysowane od nowa. Na stronie musi być informacja, że klub jest częścią PTTK. Rozmiar i dopisek do potwierdzenia według zasad ZG PTTK (uchwała nr 209/XIX/2021).
- **Prototyp ma `noindex` i `robots.txt` blokujący roboty.** Nie usuwaj tego, dopóki to nie jest strona docelowa pod łopienka.com.

## Zasady przy edycji treści

- Nie wymyślaj faktów o bazie. Czego nie wiemy, oznaczaj w nawiasach kwadratowych, np. `[ilu dni?]`, `[do potwierdzenia]`.
- Pisz po polsku, prostymi zdaniami, bez emoji.
- Stare domeny lopienka.com i lopienka.pl (bez „ł”) nie należą do klubu. lopienka.com prowadzi do kasyna. Nigdy do nich nie linkuj.
- Każda zmiana ma działać na telefonie (szerokość 390 px bez przewijania w poziomie).

## Następne kroki

1. Gdy klub wybierze kierunek wizualny, przenieść na niego podstrony prototypu.
2. Uzupełnić treści w nawiasach kwadratowych po rozmowie z klubem (lista pytań na `index.html`).
3. Podmienić zdjęcia na oryginały w dobrej rozdzielczości, dodać zdjęcia wnętrza namiotu, parkingu i archiwalne.
4. Na wersję docelową: hostować czcionki u siebie, dodać og:image, opisy stron i dane strukturalne miejsca, usunąć `noindex` i blokadę w `robots.txt`.
