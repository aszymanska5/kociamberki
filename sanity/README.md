# Sanity CMS — przygotowanie

W tym katalogu są schematy, panel Studio pod `/panel` oraz skrypty jednorazowego importu. Projekt ma ID `jse6ou94`, a dataset to `production`.

## Panel i środowisko

Zainstalowane paczki: `next-sanity`, `sanity` i `styled-components`. Uruchom stronę poleceniem `npm run dev`, a lokalny panel będzie dostępny pod `http://localhost:3000/panel`. Zalogowanie do Studio używa konta Sanity; nie twórz osobnego hasła do strony.

Dataset musi pozwalać stronie na publiczny odczyt opublikowanych dokumentów. Dodaj do Sanity CORS originy `http://localhost:3000` i `https://www.kociamberki.me`. Wdrożenie CMS korzysta z Vercel; statyczny eksport GitHub Pages zachowuje obecną zawartość awaryjną.

## Import obecnej treści

Skrypty tworzą **szkice** i można je ponawiać: istniejące szkice są pomijane. `seed-cats.mjs` importuje 17 profili i przesyła ich zdjęcia do biblioteki Sanity. Puste pola i `Lorem ipsum` nie są zamieniane na wymyślone dane. `seed-site-content.mjs` importuje pozostałe sekcje i ustawienia. Złożone obiekty zachowuje jako dane JSON, a proste teksty i listy jako edytowalne pola.

Do jednorazowego importu utwórz w **Manage → projekt → Settings → API → Tokens** token z rolą **Editor**. W katalogu głównym skopiuj `.env.example` do `.env.local`, a następnie wpisz token w `SANITY_API_WRITE_TOKEN`. Ten plik jest ignorowany przez Git. Nie umieszczaj tokenu w kodzie, Vercel ani czacie.

Uruchom z katalogu głównego repozytorium w PowerShell:

```powershell
node --env-file=.env.local sanity/scripts/seed-cats.mjs
node --env-file=.env.local sanity/scripts/seed-site-content.mjs
```

Po imporcie otwórz `http://localhost:3000/panel` albo Studio projektu i sprawdź szkice. Skrypty nie publikują dokumentów. Publikuj tylko dane sprawdzone i uzupełnione o zatwierdzone informacje. Po sprawdzonym imporcie usuń token w Manage. Dokumentacja Sanity opisuje role tokenów [tutaj](https://www.sanity.io/docs/content-lake/roles-concepts).

Do kontroli liczby utworzonych szkiców, zdjęć i kategorii służy `sanity/scripts/verify-import.mjs`; usuwa on niczego i pokazuje wyłącznie podsumowanie. Skrypt `clean-cat-draft-placeholders.mjs` usuwa z list potrzeb tylko puste wpisy i dokładne placeholdery `Lorem ipsum` ze szkiców.

## Profile kotów

Kategoria jest listą wyboru: pilnie do adopcji, do adopcji, dom tymczasowy, koty w potrzebie/patronat, adoptowane i Za Tęczowym Mostem. Profil ma edytowalne imię, slug, krótką i dłuższą treść, płeć, wiek, FIV/FeLV, towarzystwo, listę potrzeb oraz widoczność przycisku adopcji.

Galeria obsługuje wiele zdjęć, kolejność, usuwanie, wybór zdjęcia głównego, alt text i podpis. Crop/hotspot ustawia prezentację bez niszczenia oryginału; zdjęcia pionowe i poziome zostają zachowane.

## Publikowanie

Strona odczytuje tylko dokumenty opublikowane. Zmiany kategorii, opisu, zdjęć i treści pojawiają się na Vercel po publikacji. Szkice wymagają logowania do Sanity Studio. Token zapisu nie jest używany przez frontend.
