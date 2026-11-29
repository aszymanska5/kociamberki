# Kociamberki — Mrucząca Przystań

Serwis działa na Next.js App Router. Vercel jest hostingiem produkcyjnym, a osadzone Sanity Studio jest dostępne pod `/panel`. Publiczna strona pobiera opublikowane treści z Sanity, a przy braku połączenia korzysta z lokalnych danych zapasowych.

## Uruchomienie

```bash
npm install
npm run dev
```

Otwórz `http://localhost:3000`.

## Edycja treści i zdjęć

Panel CMS i jego konfiguracja są opisane w [sanity/README.md](sanity/README.md). Projekt Sanity używa ID `jse6ou94` i datasetu `production`. Przy uruchomieniu lokalnym Studio otwórz pod `http://localhost:3000/panel`. Import profili i treści wykonują skrypty przygotowujące szkice; przed publikacją należy sprawdzić je w Studio.

## Wdrożenie

Vercel uruchamia aplikację Next.js skryptem `build`. Zmiany treści publikowane w Sanity nie wymagają ponownego wdrożenia kodu. GitHub Pages pozostaje wariantem statycznym i nie odświeża się dynamicznie z CMS.
