# Kociamberki — opis projektu i prompt do wdrożenia CMS

Stan repozytorium: 29 listopada 2026 (aktualizacja zmian CMS i treści). Dokument opisuje stan kodu widoczny lokalnie i wymagania przekazane przez właścicielkę strony. Nie jest potwierdzeniem, że ostatni commit jest już aktywny na domenie.

## 1. Projekt w skrócie

Kociamberki – Mrucząca Przystań to polska strona stowarzyszenia pomagającego kotom w Poznaniu. Serwis ma prezentować koty, ich status i profile, aktualne potrzeby, sposoby wsparcia, wolontariat, bazarek oraz informacje organizacyjne. Strona jest po polsku, responsywna i utrzymana w jasnej, ciepłej stylistyce.

## 2. Co jest już w repozytorium

- Aplikacja jest napisana w Next.js 16 z App Routerem, Reactem 19 i TypeScriptem.
- Główna strona oraz komponenty znajdują się w `app/`; wspólny interfejs strony jest w `app/components/site-app.tsx`.
- Dane zapasowe treści są wydzielone w `data/cms-data.mjs`. Sanity Studio jest osadzone pod `/panel`; publikowane treści są pobierane po stronie serwera, a szkice pozostają w Studio. Import istniejących profili i stron utworzył szkice.
- Profile kotów mają osobne adresy `/kot/[slug]`. Pozostałe sekcje strony są przełączane przez adresy z hashem, np. `/#adopcja`.
- W repozytorium jest 17 profili kotów i zdjęcia w `public/assets/cats/`. Część zdjęć jest już w galeriach wielozdjęciowych.
- Dostępne kategorie/statusy w danych to: pilnie do adopcji, do adopcji, dom tymczasowy, patronat, adoptowane i Za Tęczowym Mostem.
- Interfejs ma filtrowanie kotów, galerię zdjęć, profile, sekcje wsparcia, listy potrzeb, kontakt, stopkę i baner cookies.
- W aktualnym kodzie są dopracowane karty i statusy kotów, filtry z przyciskiem czyszczenia, galerie bez strzałek przy jednym zdjęciu, obsługa poziomych zdjęć, sekcje „Patronat” i „Za Tęczowym Mostem”, poprawki mobilnych list potrzeb, przycisków i stopki.
- Strona główna ma mobilny kadr zdjęcia widoczny przez sekcję „O nas”, jasny półprzezroczysty panel tekstu oraz tylko przycisk „Poznaj koty” w górnej sekcji.
- Link Facebooka do grupy jest przypisany wyłącznie do bazarku; w pozostałych sekcjach Facebook prowadzi do oficjalnej strony Kociamberków.
- Część danych profili nadal zawiera `Lorem ipsum`, puste opisy lub puste dane wieku/płci. Treści nieuzupełnionych nie wolno zgadywać.
- Strona ma już reguły wyświetlania zdjęć poziomych w galeriach profili. W CMS trzeba zachować je i dodać wygodne kadrowanie zdjęcia głównego używanego na kartach.
- `next.config.ts` włącza statyczny eksport i `basePath` tylko przy `GITHUB_PAGES=true`. Na Vercel tej zmiennej należy nie ustawiać, żeby aplikacja mogła korzystać z serwerowych możliwości Next.js.

## 3. Wdrożenie i domena

- Repozytorium GitHub: `aszymanska5/kociamberki`, gałąź produkcyjna `main`.
- Właścicielka kupiła domenę przez Vercel i pokazała zrzut projektu Vercel ze statusem „Ready” oraz przypiętym `www.kociamberki.me`.
- Zrzut potwierdzał działające wdrożenie dla commitu `adc2a83`. Po tym zrzucie wypchnięto kolejne commity, ostatni widoczny lokalnie to `2c35a9e`. Przed wdrożeniem CMS należy sprawdzić w Vercel, czy produkcja wskazuje najnowszy commit i czy domena nadal jest poprawnie przypisana.
- W repozytorium nadal działa GitHub Actions workflow publikujący statyczną kopię na GitHub Pages po każdym pushu do `main`. Vercel i GitHub Pages to dwa osobne miejsca wdrożenia. Produkcją pod domeną powinna być jedna ustalona usługa — docelowo Vercel. Nie wyłączaj ani nie usuwaj workflow bez uprzedniego sprawdzenia domeny, wdrożenia Vercel i potrzeby zachowania starego adresu `aszymanska5.github.io/kociamberki`.
- Ustal, czy `kociamberki.me` bez `www` ma przekierowywać na `www.kociamberki.me`, i skonfiguruj to w Vercel po sprawdzeniu obecnych ustawień DNS.

## 4. Docelowy CMS

Rekomendacja robocza: Sanity jako zarządzany CMS z Studio dostępnym pod `www.kociamberki.me/panel`, jeśli osadzenie go w tej aplikacji jest bezpieczne i zgodne z aktualną wersją Next.js. W przeciwnym razie użyj hostowanego Sanity Studio i opisz, dlaczego panel ma osobny adres. Nie twórz własnego systemu haseł ani własnej bazy użytkowników.

Panel ma być prosty dla wolontariuszki, po polsku, wygodny na komputerze i telefonie. Edycja treści i zdjęć ma się odbywać bez edycji kodu. Zapisanie szkicu nie może od razu zmieniać strony publicznej; redaktor ma widzieć wyraźny przycisk publikacji. Po publikacji zmiany mają pojawiać się na stronie Vercel bez ręcznego wdrożenia kodu.

### Koty i kategorie

Przy edycji każdego kota ma być wyraźny, prosty wybór kategorii/statusu — najlepiej lista/select z przyciskiem „Zapisz” lub „Opublikuj”, a nie ręczne wpisywanie technicznego statusu. Kategorie muszą być wielokrotnego wyboru i sterować listami: kot przypisany do pilnej adopcji oraz patronatu ma pojawiać się w obu sekcjach. Bez ustawionych filtrów lista adopcyjna pokazuje wszystkie koty z kategorią adopcyjną, także gdy część ich cech jest pusta:

1. Pilnie do adopcji
2. Do adopcji
3. Szukam domu tymczasowego / Dom tymczasowy
4. Koty w potrzebie / Patronat
5. Adoptowane
6. Za Tęczowym Mostem

Wszystkie pola opisowe profilu muszą być edytowalne: imię, przyjazny adres profilu, krótki opis, dłuższa biografia, płeć, przybliżona data urodzenia (wiek wyliczany automatycznie), FIV/FeLV, informacja o towarzystwie innych kotów, lista potrzeb/życzeń, teksty i etykiety widoczne w profilu. Puste i niepotwierdzone informacje mają pozostać puste albo widoczne jako „do uzupełnienia”; nie wpisuj wymyślonych danych medycznych, wieku ani charakteru.

### Zdjęcia i kadrowanie

- Pozwól przesyłać wiele zdjęć do profilu, zmieniać ich kolejność, usuwać zdjęcia i wybrać zdjęcie główne używane na karcie.
- Dodaj kadrowanie z wyborem punktu skupienia (focal point/hotspot) dla zdjęcia głównego i miniatur.
- Zachowaj oryginał zdjęcia. Kadrowanie ma dotyczyć prezentacji obrazu, a nie niszczyć oryginalny plik.
- Obsługuj zdjęcia pionowe i poziome. Galeria profilu ma pokazywać zdjęcie w całości, z estetycznym tłem/polem obrazu, bez rozciągania. Karta listy może mieć własną miniaturę z kadrowaniem i punktem skupienia.
- Dodaj tekst alternatywny do zdjęć. Podczas zmiany zdjęcia głównego sprawdź podgląd karty i profilu na telefonie i komputerze.

### Zdjęcia stron głównych i treści mają być edytowalne w CMS; przewidziane są pola dla zdjęcia głównego, sekcji pomocy i zdjęcia wolontariatu.

Pozostałe edytowalne treści

Przenieś do CMS wszystkie teksty i konfigurowalne treści strony, które dziś siedzą w `data/cms-data.mjs` lub są wpisane bezpośrednio w JSX. Obejmuje to stronę główną, nagłówki/etykiety sekcji, opisy, teksty przycisków, treści zasad adopcji i domu tymczasowego, listy potrzeb i przykłady produktów, wolontariat, dane kontaktowe i społecznościowe, punkty dostawy, bazarek, wsparcie finansowe, zbiórki, 1,5% podatku, tekst stopki i politykę prywatności.

Nie zmieniaj faktów, kwot, numerów, danych organizacji ani linków. Zachowaj wskazany link grupy Facebook tylko dla bazarku, a w pozostałych sekcjach link do oficjalnego profilu. Treści wymagające potwierdzenia pozostaw oznaczone `do uzupełnienia` i wypisz w raporcie.

## 5. Wymagania architektoniczne i bezpieczeństwo

- Publiczna strona czyta wyłącznie opublikowane treści; szkice i podglądy mają być dostępne wyłącznie po autoryzacji.
- Tokeny zapisu CMS oraz sekrety przechowuj wyłącznie w zmiennych środowiskowych Vercel. Nie umieszczaj ich w kodzie klienta, repozytorium ani odpowiedzi API dla gości.
- Użyj oficjalnego klienta Sanity/Next.js i mechanizmu aktualizacji cache/live content wspieranego przez bieżące wersje Next.js i Sanity. Po publikacji sprawdź, że Vercel nie serwuje starych danych.
- Dane pobieraj po stronie serwera tam, gdzie to możliwe. Komponenty interaktywne (filtry, galeria) mogą dostawać potrzebne publiczne dane jako props; nie umieszczaj w nich tokenów.
- Sprawdź trasę dynamiczną `/kot/[slug]`, tak aby nowe profile z CMS działały bez edycji listy slugów w kodzie.
- Zachowaj Vercel jako hosting produkcyjny i GitHub jako źródło kodu. Zmiana treści w CMS nie powinna wymagać pushu do repozytorium.
- Sprawdź aktualne role/użytkowników w wybranym planie Sanity; nie obiecuj funkcji ról ani kosztów bez weryfikacji. Dostęp tylko dla zaproszonych osób, w zakresie potrzebnym do pracy.
- Nie przebudowuj wyglądu strony bez potrzeby. Nie wdrażaj formularzy adopcyjnych, systemu płatności, bazy medycznej ani publicznych kont użytkowników — nie są wymagane w tym zadaniu.

## 6. Co pozostaje do zrobienia

Podstawowa integracja i pliki konfiguracyjne są przygotowane. Przed użyciem CMS i wdrożeniem zostało:

1. Dostęp publiczny datasetu `production` i CORS dla `http://localhost:3000` oraz `https://www.kociamberki.me` zostały skonfigurowane i potwierdzone. W razie zmiany hosta trzeba dopisać dokładny nowy origin.
2. Potwierdzić bieżący deployment i adresy domen w Vercel, w tym czy domena bez `www` przekierowuje na kanoniczny adres.
3. Import istniejących profili, zdjęć i treści do szkiców został wykonany. Uruchomić `sanity/scripts/migrate-cms-v2.mjs` z nowym tokenem, aby przenieść kategorie, zmienić nazwę szkicu sekcji Patronat, dodać opis 1,5% i ustawić zdjęcia strony głównej. Następnie przejrzeć szkice; migracja niczego nie publikuje.
4. Ulepszyć edycję treści o złożonej strukturze: obecnie część jest w polu JSON, co nie jest wygodnym edytorem dla wolontariuszki.
5. Dokończyć walidację pól/slugów, wygodny podgląd szkiców i obsługę odświeżania po publikacji.
6. Sprawdzić pełny przepływ: dodanie i kategoryzacja kota, edycja opisu, zdjęcia poziome/pionowe, kadrowanie, publikacja, karta/profil/filtry, mobile/desktop oraz brak ujawnienia sekretów.
7. Skonfigurować i sprawdzić Preview Vercel, uzyskać akceptację właścicielki, wdrożyć na produkcję i sprawdzić domeny. Dopiero później uzgodnić, czy wyłączyć GitHub Pages workflow.
8. Uzupełnić krótki przewodnik dla wolontariuszki i zweryfikować dostęp/r role oraz ograniczenia bieżącego planu Sanity.

### Postęp przygotowania CMS — 29 listopada 2026

- Projekt Sanity `jse6ou94` i dataset `production` zostały wskazane przez właścicielkę. Nie twórz drugiego projektu ani datasetu.
- Zainstalowano `next-sanity`, `sanity` i `styled-components`. Dodano osadzone Sanity Studio pod `/panel` oraz schematy kotów, treści strony i ustawień w `sanity/schema/`.
- Schemat kota ma pole wyboru sześciu kategorii, edytowalne opisy i fakty, galerię zdjęć, tekst alternatywny, wybór zdjęcia głównego oraz crop/hotspot i podglądy różnych proporcji, w tym poziomej.
- Dodano odczyt opublikowanych danych Sanity po stronie Next.js z lokalnymi danymi zapasowymi, mapowanie treści strony oraz trasę profilu `/kot/[slug]`. W Vercel trasa profilu jest renderowana dynamicznie, a nowe slugi nie wymagają listy kodowanej na stałe. GitHub Pages pozostaje statycznym hostingiem i nie dostaje dynamicznej integracji z CMS.
- Dodano `sanity/scripts/seed-cats.mjs` i `sanity/scripts/seed-site-content.mjs` do idempotentnego importu lokalnych profili, zdjęć oraz tekstów jako szkiców. Utworzono 17 szkiców kotów z 27 zdjęciami, 15 szkiców treści stron i 1 szkic ustawień; niczego nie opublikowano.
- Dodano `.env.example`, `sanity/.env.example` oraz instrukcję konfiguracji w `sanity/README.md`. Token API był użyty wyłącznie do importu i weryfikacji; jego wpis usunięto z lokalnego `.env.local`. Właścicielka powinna teraz unieważnić ten token w Sanity Manage.
- Build Vercel i build statyczny GitHub Pages przeszły kompilację, TypeScript i generowanie stron. Vercel renderuje stronę główną i profile dynamicznie z `cache: no-store`; GitHub Pages zachowuje lokalny fallback. Długi opis kota jest mapowany do profilu, a puste fakty są ukrywane zamiast renderować Lorem ipsum.
- Commit `3daaca4` został wysłany na `main`. Workflow GitHub Pages zakończył się sukcesem i opublikował statyczny wariant z lokalnym fallbackiem; zmiany treści CMS nadal nie są widoczne na GitHub Pages.
- Po pushu strona główna `https://www.kociamberki.me/` zwraca 200, ale `/panel` na tej domenie zwraca 404. Bezpośredni adres deploymentu Vercel wymaga zalogowania do Vercel. Nie potwierdzono więc, że najnowszy commit został przypisany do production deploymentu tej domeny; sprawdzić Deployment w Vercel.
- Zaimportowane dokumenty pozostają szkicami, więc nie są jeszcze widoczne publicznie.
- Dodano `sanity/scripts/verify-import.mjs`; odczyt z perspektywą raw potwierdził wszystkie szkice, poprawny podział kategorii, 27 zdjęć, brak kotów bez zdjęć oraz brak placeholderów w listach potrzeb. Dodano też `clean-cat-draft-placeholders.mjs` i oczyszczono dwa szkice z „Lorem ipsum”.
- Właścicielka potwierdziła wykonanie konfiguracji CORS i dostępu datasetu. Publiczny odczyt bez tokenu potwierdził, że dataset działa; opublikowanych kotów nadal jest zero, bo import pozostawił profile jako szkice.
- Pierwsza próba importu nie wykonała żadnych zmian, ponieważ ograniczone środowisko nie rozwiązało hosta API. SDK wypisał szczegóły żądania wraz z nagłówkiem autoryzacji; token został zgłoszony do natychmiastowego unieważnienia, a jego linia usunięta z lokalnego `.env.local`. Importery poprawiono, by wypisywały wyłącznie bezpieczny kod błędu.
- Po imporcie podłączono długie opisy profilu do publicznej strony i ukryto puste fakty zamiast renderowania „Lorem ipsum”.
- Następny krok właścicielki: unieważnić token importowy w Sanity Manage (jego wpis usunięto już z lokalnego `.env.local`). Otworzyć `/panel`, przejrzeć szkice kotów i stron, uzupełnić zatwierdzone opisy/fakty, a dopiero potem publikować. Przed pełnym użyciem CMS trzeba poprawić edytor złożonych treści (część nadal jest JSON), zalogować się i przetestować Studio, zrobić Preview Vercel oraz sprawdzić pełną ścieżkę publikacji i odczytu. Produkcja nie była wdrażana.

### Aktualizacja zmian CMS i treści — 29 listopada 2026

- Wiek kota jest wyliczany z przybliżonej daty urodzenia. Filtry traktują cechy puste jako brak kryterium, gdy odpowiedni filtr nie jest ustawiony.
- Kategorie kota są wielokrotnego wyboru; np. kot pilnie szukający domu może być równocześnie objęty patronatem i występować w obu sekcjach.
- Publiczna nazwa sekcji i adres hash to „Patronat” / `#patronat`. Kod strony nie wyświetla starej nazwy. W istniejącym szkicu Sanity pozostała stara nazwa identyfikatora; skrypt migracji przygotowuje jej zmianę.
- Edytowalne zdjęcia stron są obsługiwane w schemacie: zdjęcie główne, sekcja pomocy i wolontariat. Zdjęcia domyślne głównej są dodawane do szkicu przez migrację.
- W sekcji 1,5% dodano podany opis przeznaczenia środków. Migracja aktualizuje go również w szkicu Sanity.
- Migracja istniejących szkiców wymaga lokalnego tokenu Editor i nie publikuje treści. Tokena nie ma w repozytorium.

## 7. Kryteria odbioru

- Właścicielka może zalogować się do panelu i bez kodu dodać kota, edytować wszystkie opisy, przypisać go do jednej lub kilku kategorii i opublikować.
- Po zmianie kategorii kot pojawia się na wszystkich właściwych listach; istniejące zasady dla kart, filtrów i profili nadal działają.
- Można załadować zdjęcie pionowe i poziome, ustawić zdjęcie główne, zmienić kolejność, wykadrować miniaturę i obejrzeć pełne zdjęcie w profilu bez rozciągania.
- Szkic nie jest publiczny; publikacja odświeża stronę Vercel bez ręcznego kodowego wdrożenia.
- Istniejące strony, linki, responsywność i treści zatwierdzone przez stowarzyszenie pozostają poprawne.
- Żaden sekret ani szkic nie jest widoczny dla niezalogowanego gościa.
- Build produkcyjny przechodzi, testy wymagane w repozytorium przechodzą, a wdrożenie Preview i Production ma czytelny status.

## 8. Prompt do wklejenia w innym narzędziu

```text
Pracujesz nad stroną Stowarzyszenia Kociamberki – Mrucząca Przystań. Twoim zadaniem jest wdrożyć CMS i prosty, polskojęzyczny panel do zarządzania treściami strony.

Zanim zmienisz kod:
1. Przeczytaj ten plik w całości: CMS_PROJECT_BRIEF.md.
2. Sprawdź AGENTS.md/instrukcje repozytorium, aktualny git status, README, istniejące komponenty i pełny najnowszy PDF wymagań wolontariuszy z .codex-attachments/. Traktuj późniejsze instrukcje właścicielki jako nadrzędne wobec starych treści.
3. Nie nadpisuj istniejących lokalnych zmian. Nie zgaduj brakujących danych kotów ani informacji organizacyjnych.
4. Zrób krótki audyt i zaproponuj kolejność prac. Następnie wykonuj zadanie; jeśli potrzebny jest dostęp do konta/sekret, przygotuj kod i poproś tylko o dokładnie brakujący krok konfiguracyjny.

Stan: Next.js 16 App Router, React 19, TypeScript. Treści są obecnie w data/cms-data.mjs i część jest hardkodowana w app/components/site-app.tsx. Sanity Studio jest osadzone pod `/panel`. Repozytorium: aszymanska5/kociamberki, main. Właścicielka ma projekt Vercel i domenę www.kociamberki.me; przed uznaniem produkcji za aktualną sprawdź Vercel Deployment i przypisanie domeny. Next.js ustawia output: export tylko przy GITHUB_PAGES=true; Vercel ma działać bez tej zmiennej. W repo nadal jest workflow GitHub Pages, więc nie zakładaj, że oba hostingi są tym samym.

Rekomendowany kierunek: Sanity + Sanity Studio pod /panel na Vercel, jeśli da się to bezpiecznie osadzić w tym App Routerze; w przeciwnym razie uzasadnij prostszy, hostowany adres Studio. Używaj oficjalnej integracji Sanity z Next.js, publikowanych danych dla gości, autoryzacji Sanity do edycji i wspieranego mechanizmu live/revalidation. Nie pisz własnego systemu haseł ani bazy użytkowników.

Wymagania funkcjonalne:
- CMS ma zarządzać wszystkimi widocznymi opisami, nagłówkami/etykietami i konfigurowalnymi tekstami strony: strona główna, koty, potrzeby rzeczowe, patronat/Koty w potrzebie, dom stały, dom tymczasowy, wolontariat, kontakt, bazarek, wsparcie finansowe/zbiórki, 1,5%, Ocalone Łapki, stopka i polityka prywatności. Sprawdź komponenty, żeby przenieść też istotne teksty z JSX, nie tylko obiekt danych.
- Kot musi mieć łatwe pole wielokrotnego wyboru kategorii i akcję zapisu/publikacji: Pilnie do adopcji, Do adopcji, Dom tymczasowy, Koty w potrzebie/Patronat, Adoptowane, Za Tęczowym Mostem. Kategorie sterują listami; ten sam kot może być równocześnie w pilnej adopcji i patronacie.
- Edytowalne mają być wszystkie opisowe dane profilu: nazwa, slug, opisy, płeć, przybliżona data urodzenia (wiek wyliczany automatycznie), FIV/FeLV, towarzystwo, lista potrzeb/życzeń oraz teksty widoczne w profilu. Nie publikuj placeholderów Lorem ipsum jako prawdziwych faktów; zachowuj puste pola/do uzupełnienia tam, gdzie brak potwierdzonych danych.
- Obsłuż wiele zdjęć profilu, upload, zmianę kolejności, usuwanie, wybór głównego zdjęcia, alt text i kadrowanie/focal point. Zachowaj oryginał. Karty mogą mieć własne kadrowane miniatury. Profil ma pokazywać całe zdjęcie poziome i pionowe bez rozciągania; sprawdź, że poziome ujęcia nie powodują chaosu w galerii ani kartach.
- Migracja obejmuje 17 istniejących kotów i wszystkie wspierane obecne treści/ustawienia. Nie zgub zdjęć public/assets/cats, linków ani statusów.
- CMS ma wspierać szkic/publikację. Szkice i preview widzi tylko zalogowana osoba. Zmiana treści ma aktualizować Vercel bez pushu kodu.
- Panel ma być prosty, po polsku, dostępny i responsywny. Dodaj czytelną walidację, sensowne wartości domyślne i ochronę przed przypadkowym usunięciem.

Bezpieczeństwo i wdrożenie:
- Sekrety i tokeny tylko w środowisku serwerowym/Vercel Environment Variables; nigdy w kliencie, repozytorium, logach publicznych ani wygenerowanym HTML.
- Nie usuwaj workflow GitHub Pages ani nie zmieniaj DNS/domeny przed sprawdzeniem produkcyjnego Vercel, Preview, przekierowania apex/www i skutków dla starego adresu GitHub Pages. Opisz zalecaną migrację hostingu.
- Zachowaj design, obecne linki i decyzje stowarzyszenia. Nie dodawaj formularzy adopcyjnych, płatności, rejestracji publicznych użytkowników ani medycznego systemu ewidencji.
- Nie wdrażaj na produkcję bez wcześniejszego sprawdzenia builda i podglądu Vercel oraz akceptacji właścicielki, jeśli zmiana zmienia publiczne treści, domenę lub sposób działania produkcji. Nie wypisuj sekretów do promptu ani raportu.

Sprawdź kryteria odbioru z sekcji 7 tego briefu. W szczególności przetestuj pełny cykl: nowy szkic kota → wybór kategorii → dodanie zdjęcia poziomego i pionowego → ustawienie kadru i kolejności → publikacja → aktualizacja karty, profilu i filtrów na stronie Vercel. Sprawdź również mobile/desktop, brak wycieku draftów i tokenów, działanie nowych slugów oraz wdrożenie preview. Na końcu podaj: co wdrożono, co wymaga konta/sekretu od właścicielki, co pozostaje do uzupełnienia oraz aktualny status Vercel i domeny.
```

## 9. Dokumentacja techniczna do sprawdzenia przy wdrożeniu

- [Sanity + Next.js](https://www.sanity.io/docs/nextjs/introduction)
- [Sanity: typ zdjęcia, upload i kadrowanie](https://www.sanity.io/docs/studio/image-type)
- [Sanity: role i uprawnienia](https://www.sanity.io/docs/user-guides/roles)
- [Next.js: ograniczenia statycznego eksportu](https://nextjs.org/docs/app/guides/static-exports)
- [Vercel: domeny i DNS](https://vercel.com/docs/domains/working-with-domains)
