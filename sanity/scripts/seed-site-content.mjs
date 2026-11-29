import { createClient } from "next-sanity";
import CMS from "../../data/cms-data.mjs";

const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId = "jse6ou94", NEXT_PUBLIC_SANITY_DATASET: dataset = "production", SANITY_API_WRITE_TOKEN: token } = process.env;
if (!token) throw new Error("Set SANITY_API_WRITE_TOKEN in your local environment before importing content.");
const client = createClient({ projectId, dataset, apiVersion: "2026-01-01", useCdn: false, token });

const labels = {
  trustLine: "Dodatkowa informacja na stronie głównej",
  supportEyebrow: "Napis nad panelem pomocy",
  supportTitle: "Nagłówek panelu pomocy",
  supportIntro: "Opis panelu pomocy",
  supportWays: "Formy pomocy",
  supportAction: "Tekst przycisku pomocy",
  urgentTitle: "Nagłówek pilnych adopcji",
  urgentIntro: "Opis pilnych adopcji",
  steps: "Kolejne kroki",
  requirements: "Warunki",
  lookingFor: "Jakich domów tymczasowych szukamy",
  procedure: "Procedura",
  provides: "Co zapewnia stowarzyszenie",
  important: "Ważne informacje",
  roles: "Role wolontariatu",
  needs: "Kategorie potrzeb rzeczowych",
  introText: "Dłuższy opis potrzeb rzeczowych",
  courierNote: "Informacja o wysyłce i odbiorze darów",
  processTitle: "Nagłówek procesu wsparcia",
  process: "Kroki procesu",
  packages: "Pakiety wsparcia",
  status: "Status bazarku",
  statusDetails: "Komunikaty statusu bazarku",
  bankTransfer: "Dane przelewu",
  fundraisers: "Zbiórki",
  manualUpdateNote: "Informacja przy zbiórkach",
  firstTitle: "Nagłówek 1,5%",
  firstText: "Opis 1,5%",
  spendingTitle: "Na co przeznaczamy środki z 1,5% podatku?",
  spendingText: "Opis wydatków pokrywanych z 1,5% podatku",
  whyTitle: "Dlaczego Młodzi-Młodym",
  whyText: "Opis współpracy z Fundacją",
  notice: "Ważna informacja podatkowa",
  krs: "Numer KRS",
  goal: "Cel szczegółowy",
  goalCode: "Kod celu szczegółowego",
  goalCodeConfirmed: "Czy kod celu potwierdzono",
  partner: "Partner rozliczenia 1,5%",
};

function makeField(key, value) {
  const base = { _key: key, key, label: labels[key] || key };
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return { ...base, kind: "list", items: value };
  }
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return { ...base, kind: "text", value: String(value) };
  }
  return { ...base, kind: "structured", structuredData: JSON.stringify(value, null, 2) };
}

async function main() {
for (const [key, content] of Object.entries(CMS.pagesContent)) {
  const _id = `drafts.page-${key}`;
  if (await client.getDocument(_id)) {
    console.log(`Pomijam istniejący szkic treści: ${key}`);
    continue;
  }
  const { title, eyebrow, intro, ...fields } = content;
  await client.createIfNotExists({
    _id,
    _type: "pageContent",
    pageName: key,
    slug: { _type: "slug", current: key },
    eyebrow,
    heading: title,
    intro,
    contentFields: Object.entries(fields).map(([field, value]) => makeField(field, value)),
  });
  console.log(`Utworzono szkic treści: ${key}`);
}

const { siteSettings } = CMS;
const settingsId = "drafts.siteSettings";
if (!(await client.getDocument(settingsId))) {
  await client.createIfNotExists({
    _id: settingsId,
    _type: "siteSettings",
    ...siteSettings,
    footerTagline: "Pomagamy kotom bezdomnym, zmieniając ich życia na lepsze. Bo bezdomne nie znaczy niekochane.",
    email: "kociambrypoznan1@gmail.com",
    socialLinks: siteSettings.socialLinks.map((item) => ({ _key: item.label.toLowerCase(), ...item })),
    dropPoints: siteSettings.dropPoints.map((item, index) => ({ _key: `drop-${index + 1}`, ...item })),
    links: Object.entries(siteSettings.links).map(([key, url]) => ({ _key: key, key, label: key, url })),
  });
  console.log("Utworzono szkic ustawień strony");
} else {
  console.log("Pomijam istniejący szkic ustawień strony");
}

console.log("Gotowe. Treści pozostają szkicami do sprawdzenia i opublikowania w Studio.");
}

main().catch((error) => {
  const code = typeof error?.code === "string" && /^[A-Z0-9_]+$/.test(error.code) ? ` (${error.code})` : "";
  console.error(`Import treści nie powiódł się${code}. Szczegóły błędu ukryto, aby nie wypisać tokenu.`);
  process.exitCode = 1;
});
