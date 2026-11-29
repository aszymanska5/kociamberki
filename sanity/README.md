# Sanity CMS — przygotowanie

W tym katalogu są schematy, panel Studio pod `/panel` oraz skrypty jednorazowego importu. Projekt ma ID `jse6ou94`, a dataset to `production`.

## Panel i środowisko

Zainstalowane paczki: `next-sanity`, `sanity` i `styled-components`. Uruchom stronę poleceniem `npm run dev`, a lokalny panel będzie dostępny pod `http://localhost:3000/panel`. Zalogowanie do Studio używa konta Sanity; nie twórz osobnego hasła do strony.

Dataset musi pozwalać stronie na publiczny odczyt opublikowanych dokumentów. Dodaj do Sanity CORS originy `http://localhost:3000` i `https://www.kociamberki.me`. Wdrożenie CMS korzysta z Vercel; statyczny eksport GitHub Pages zachowuje obecną zawartość awaryjną.

## Import obecnej treści

Skrypty tworzą **szkice** i można je ponawiać: istniejące szkice są pomijane. `seed-cats.mjs` importuje 17 profili i przesyła ich zdjęcia do biblioteki Sanity. Puste pola i `Lorem ipsum` nie są zamieniane na wymyślone dane. `seed-site-content.mjs` importuje pozostałe sekcje i ustawienia. Złożone obiekty zachowuje jako dane JSON, a proste teksty i listy jako edytowalne pola.

Do jednorazowego importu utwórz w **Manage → projekt → Settings → API → Tokens** token z prawem zapisu. Nie myl tokenu importowego z rolą członkini Studio. Dostępność ról zależy od planu: według aktualnej dokumentacji Sanity rola Editor (może publikować, bez zarządzania ustawieniami projektu) i Contributor (może tworzyć szkice, ale nie publikować) są dostępne w planach Growth i Enterprise; Administrator jest dostępny na wszystkich planach i ma pełny dostęp do ustawień, więc nie dawaj go wolontariuszce bez potrzeby. W katalogu głównym skopiuj `.env.example` do `.env.local`, a następnie wpisz token w `SANITY_API_WRITE_TOKEN`. Ten plik jest ignorowany przez Git. Nie umieszczaj tokenu w kodzie, Vercel ani czacie.

Uruchom z katalogu głównego repozytorium w PowerShell:

```powershell
node --env-file=.env.local sanity/scripts/seed-cats.mjs
node --env-file=.env.local sanity/scripts/seed-site-content.mjs
```

Po imporcie otwórz `http://localhost:3000/panel` albo Studio projektu i sprawdź szkice. Skrypty nie publikują dokumentów. Publikuj tylko dane sprawdzone i uzupełnione o zatwierdzone informacje. Po sprawdzonym imporcie usuń token w Manage. Dokumentacja Sanity opisuje role tokenów [tutaj](https://www.sanity.io/docs/content-lake/roles-concepts).

Do kontroli liczby utworzonych szkiców, zdjęć i kategorii służy `sanity/scripts/verify-import.mjs`; usuwa on niczego i pokazuje wyłącznie podsumowanie. Skrypt `clean-cat-draft-placeholders.mjs` usuwa z list potrzeb tylko puste wpisy i dokładne placeholdery `Lorem ipsum` ze szkiców.

## Profile kotów

Kategorie można łączyć: jeden kot może być równocześnie pilnie do adopcji i objęty patronatem. Kategoria jest wybierana z listy: pilnie do adopcji, do adopcji, dom tymczasowy, koty w potrzebie/patronat, adoptowane i Za Tęczowym Mostem. Profil ma edytowalne imię, slug, krótką i dłuższą treść, płeć, przybliżoną datę urodzenia, FIV/FeLV, towarzystwo, listę potrzeb oraz widoczność przycisku adopcji. Wiek widoczny na stronie i używany przez filtry jest obliczany na bieżąco z daty urodzenia, więc nie wpisuje się go ręcznie.

Galeria obsługuje wiele zdjęć, kolejność, usuwanie, wybór zdjęcia głównego, alt text i podpis. W treści strony można też dodawać zdjęcia główne, zdjęcie sekcji pomocy i zdjęcie wolontariatu; oryginalne zdjęcie zostaje zachowane, a redaktor może ustawić kadr. Crop/hotspot ustawia prezentację bez niszczenia oryginału; zdjęcia pionowe i poziome zostają zachowane.

## Publikowanie

Strona odczytuje tylko dokumenty opublikowane. Zmiany kategorii, opisu, zdjęć i treści pojawiają się na Vercel po publikacji. Szkice wymagają logowania do Sanity Studio. Token zapisu nie jest używany przez frontend.

## Aktualizacja istniejących szkiców

Po dodaniu obsługi wielu kategorii, automatycznego wieku z daty urodzenia, zdjęć stron i zmiany sekcji Patronat uruchom migrację istniejących szkiców. Ustaw lokalnie nowy token Editor w `.env.local`, a potem wykonaj `node --env-file=.env.local sanity/scripts/migrate-cms-v2.mjs`. Skrypt nie publikuje dokumentów. Po migracji unieważnij token w Sanity Manage i sprawdź szkice przed publikacją.

## Dostęp wolontariuszki

Jeśli wolontariuszka ma samodzielnie dodawać koty, edytować treści i publikować, najlepsza jest rola **Editor**. Jeśli ma przygotowywać szkice do Twojej akceptacji, użyj **Contributor**. Sprawdź dostępność w Sanity Manage dla planu projektu; nie nadawaj roli Administrator tylko po to, by odblokować edycję treści. Aktualne zestawienie ról: https://www.sanity.io/docs/user-guides/roles.
