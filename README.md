# Kociamberki — Mrucząca Przystań

Serwis działa na Next.js App Router i jest przygotowany do wdrożenia na Vercel. Treści są wydzielone od komponentów, aby można je było później przenieść do panelu administracyjnego.

## Uruchomienie

```bash
npm install
npm run dev
```

Otwórz `http://localhost:3000`.

## Edycja treści i zdjęć

Przykładowe treści oraz ustawienia znajdują się w `data/cms-data.mjs`. Profile kotów mają obecnie uzupełnione imiona i statusy, a pozostałe dane są oznaczone jako `Lorem ipsum` lub `do uzupełnienia`. Filtry wieku i płci zaczną zwracać wyniki po wpisaniu tych pól w rekordach kotów. Zdjęcia profilowe są zaślepkami w `public/assets/cat-photo-placeholder.svg`. Grafikę dla pustego opisu kota można podmienić w `public/assets/description-placeholder.jpg`.

## Wdrożenie

Repozytorium można podłączyć do Vercel. Vercel rozpozna aplikację Next.js i uruchomi skrypt `build`. Panel administracyjny nie jest częścią tej iteracji; struktura danych i routy profili są wydzielone z myślą o późniejszym podłączeniu CMS.
