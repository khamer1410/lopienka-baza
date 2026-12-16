# Przebudowa łopienka.com: prototyp do rozmowy

Prototyp nowej strony Studenckiej Bazy Namiotowej PTTK „Łopienka” (Bieszczady), przygotowany do omówienia z klubem. To zwykłe pliki HTML, bez budowania i bez zależności: działają z dysku, z dowolnego hostingu i z GitHub Pages.

## Co tu jest

| Plik | Co pokazuje |
| --- | --- |
| `index.html` | Start: sytuacja obecnej strony, pilne sprawy z domenami, nowa struktura i pytania do ustalenia z kontekstem |
| `audyt.html` | Pełny audyt: mapa obecnej strony, problemy, plan naprawy domen, dobre praktyki |
| `prototyp/` | Klikalna strona: główna z mapą-menu i 6 podstron (Baza, Dojazd, Przed wyjazdem, Okolica, Grupy, O nas) |
| `kierunki/index.html` | Cztery kierunki wizualne strony głównej z przełącznikiem komputer / telefon |
| `kierunki/a-mapa.html` … `d-fotoreportaz.html` | Każdy kierunek osobno, na pełnym ekranie |
| `assets/mapa.js` | Zachowanie interaktywnej mapy (hover, karta z opisem) |
| `img/` | Zdjęcia z obecnej strony bazy i logo PTTK |

## Publikacja na GitHub Pages

1. Utwórz repozytorium na GitHubie (może być prywatne, jeśli plan na to pozwala; na darmowym koncie Pages działa z publicznych repozytoriów).
2. Wrzuć zawartość tego folderu do repozytorium, tak żeby `index.html` był w jego głównym katalogu:
   ```bash
   git init
   git add .
   git commit -m "Prototyp przebudowy łopienka.com"
   git branch -M main
   git remote add origin https://github.com/<konto>/<repozytorium>.git
   git push -u origin main
   ```
3. Na GitHubie: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, gałąź `main`, folder `/ (root)`, **Save**.
4. Po minucie–dwóch strona będzie pod `https://<konto>.github.io/<repozytorium>/`.

Plik `.nojekyll` wyłącza przetwarzanie przez Jekyll, więc wszystko jest serwowane tak, jak leży.

## Prototyp nie trafi do Google

Każda strona ma `<meta name="robots" content="noindex, nofollow">`, a `robots.txt` blokuje roboty. To celowe: prototyp nie może konkurować w wynikach z prawdziwą stroną łopienka.com, która i tak walczy o pozycję z kasynem pod starą domeną. Przy wdrożeniu wersji docelowej oba zabezpieczenia trzeba usunąć.

Uwaga: noindex nie ukrywa strony. Każdy, kto ma link, może ją otworzyć.

## Podgląd lokalnie

Wystarczy otworzyć `index.html` w przeglądarce. Jeśli coś nie działa z dysku, uruchom prosty serwer:

```bash
python3 -m http.server 8000
```

i wejdź na http://localhost:8000.

## Czego tu jeszcze brakuje

- Miejsca w nawiasach kwadratowych, np. `[ilu dni?]`, to informacje, których nie znamy. Lista pytań jest na stronie startowej.
- Zdjęcia są w niskiej rozdzielczości (zrzuty z obecnej strony). Na wersję docelową trzeba wziąć oryginały.
- Podstrony prototypu mają jeszcze wspólny, jasny wygląd. Po wyborze kierunku wizualnego przejdą na niego.
