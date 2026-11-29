import { createClient } from "next-sanity";
import CMS_SOURCE from "../data/cms-data.mjs";
import { normalizePolishTypography } from "./typography";

const fallback = normalizePolishTypography(CMS_SOURCE);
fallback.cats = fallback.cats.map((cat: any) => ({
  ...cat,
  categories: cat.categories || (cat.seasonal ? [cat.status, "patronage"].filter((category: string, index: number, all: string[]) => all.indexOf(category) === index) : [cat.status]),
  ageMonths: Number.isFinite(cat.ageMonths) ? cat.ageMonths : null,
  ageLabel: typeof cat.ageLabel === "string" && cat.ageLabel !== "Lorem ipsum" ? cat.ageLabel : "",
}));
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "jse6ou94";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const client = createClient({ projectId, dataset, apiVersion: "2026-01-01", useCdn: false });

const publishedCatsQuery = `*[_type == "cat" && !(_id in path("drafts.**"))] | order(sortOrder asc, name asc) {
  _id, name, "id": slug.current, categories, category, shortDescription,
  description[]{_type, children[]{text}},
  birthDate, sex, fivfelv, company, needs,
  photos[]{_key, alt, caption, isCover, "url": image.asset->url}
}`;
const publishedPagesQuery = `*[_type == "pageContent" && !(_id in path("drafts.**"))] {
  "slug": slug.current, eyebrow, heading, intro, contentFields[]{key, kind, value, items, structuredData}, images[]{key, alt, "url": image.asset->url}
}`;
const publishedSettingsQuery = `*[_type == "siteSettings" && !(_id in path("drafts.**"))][0] {
  name, shortName, city, tagline, footerTagline, email, nip, regon, socialLinks, dropPoints, links[]{key, label, url}
}`;

function toCat(record: any) {
  const gallery = (record.photos || []).filter((photo: any) => photo.url);
  const cover = gallery.find((photo: any) => photo.isCover) || gallery[0];
  const longDescription = Array.isArray(record.description)
    ? record.description
        .filter((block: any) => block?._type === "block")
        .map((block: any) => (block.children || []).map((child: any) => child.text || "").join(""))
        .filter(Boolean)
        .join("\n\n")
    : typeof record.description === "string" ? record.description : "";
  const description = longDescription || record.shortDescription || "";
  const age = getCatAge(record.birthDate);
  const categories = record.categories?.length ? record.categories : record.category ? [record.category] : [];
  const status = ["urgent", "adoption", "foster", "patronage", "adopted", "rainbow"].find((category) => categories.includes(category)) || "adoption";
  return {
    id: record.id || record._id.replace(/^cat-/, ""),
    name: record.name,
    status,
    categories,
    birthDate: record.birthDate || "",
    ageMonths: age.months,
    sex: record.sex || "",
    sexLabel: record.sex || "",
    ageLabel: age.label,
    fivfelv: record.fivfelv || "",
    company: record.company || "",
    photo: cover?.url || "/assets/cat-photo-placeholder.svg",
    photos: gallery.map((photo: any) => photo.url),
    description,
    wishes: record.needs || [],
    seasonal: categories.includes("patronage"),
  };
}

function getCatAge(birthDate?: string, now = new Date()) {
  if (!birthDate || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) return { months: null, label: "" };
  const birth = new Date(`${birthDate}T00:00:00Z`);
  if (!Number.isFinite(birth.getTime()) || birth.toISOString().slice(0, 10) !== birthDate) return { months: null, label: "" };

  const todayParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const today = Object.fromEntries(todayParts.map(({ type, value }) => [type, Number(value)]));
  let months = (today.year - birth.getUTCFullYear()) * 12 + (today.month - (birth.getUTCMonth() + 1));
  if (today.day < birth.getUTCDate()) months -= 1;
  if (months < 0) return { months: null, label: "" };
  if (months === 0) return { months, label: "poniżej miesiąca" };

  const plural = (value: number, one: string, few: string, many: string) => {
    if (value % 10 === 1 && value % 100 !== 11) return one;
    if (value % 10 >= 2 && value % 10 <= 4 && (value % 100 < 12 || value % 100 > 14)) return few;
    return many;
  };
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  if (years === 0) return { months, label: `${months} ${plural(months, "miesiąc", "miesiące", "miesięcy")}` };
  const yearLabel = `${years} ${plural(years, "rok", "lata", "lat")}`;
  const label = remainder ? `${yearLabel} i ${remainder} ${plural(remainder, "miesiąc", "miesiące", "miesięcy")}` : yearLabel;
  return { months, label };
}

export async function getSiteContent() {
  if (process.env.GITHUB_PAGES === "true") return fallback;
  try {
    const [records, pageRecords, settings] = await Promise.all([
      client.fetch(publishedCatsQuery, {}, { cache: "no-store" }),
      client.fetch(publishedPagesQuery, {}, { cache: "no-store" }),
      client.fetch(publishedSettingsQuery, {}, { cache: "no-store" }),
    ]);
    if (!records?.length && !pageRecords?.length && !settings) return fallback;

    const pagesContent = { ...fallback.pagesContent };
    for (const page of pageRecords || []) {
      if (!page.slug || !pagesContent[page.slug]) continue;
      const current = { ...pagesContent[page.slug] };
      if (page.eyebrow !== undefined) current.eyebrow = page.eyebrow;
      if (page.heading !== undefined) current.title = page.heading;
      if (page.intro !== undefined) current.intro = page.intro;
      if (page.images?.length) current.images = page.images.filter((image: any) => image.key && image.url);
      for (const field of page.contentFields || []) {
        if (!field.key) continue;
        if (field.kind === "list") current[field.key] = field.items || [];
        else if (field.kind === "structured") {
          try { current[field.key] = JSON.parse(field.structuredData || "null"); } catch { /* keep the current value until the JSON is corrected */ }
        } else if (field.value !== undefined) {
          const oldValue = current[field.key];
          current[field.key] = typeof oldValue === "boolean" ? field.value === "true" : typeof oldValue === "number" ? Number(field.value) : field.value;
        }
      }
      pagesContent[page.slug] = current;
    }

    let siteSettings = fallback.siteSettings;
    if (settings) {
      const links = Object.fromEntries((settings.links || []).filter((link: any) => link.key).map((link: any) => [link.key, link.url]));
      siteSettings = {
        ...fallback.siteSettings,
        ...settings,
        links: { ...fallback.siteSettings.links, ...links },
      };
    }
    return {
      ...fallback,
      cats: records?.length ? records.map(toCat) : fallback.cats,
      pagesContent,
      siteSettings,
    };
  } catch (error) {
    const errorCode = (error as { code?: unknown; digest?: unknown })?.digest || (error as { code?: unknown })?.code;
    const safeCode = typeof errorCode === "string" && /^[A-Z0-9_]+$/.test(errorCode) ? ` (${errorCode})` : "";
    console.warn(`Nie udało się pobrać opublikowanych treści z Sanity; używam danych lokalnych${safeCode}.`);
    return fallback;
  }
}

export async function getCatSlugs() {
  const content = await getSiteContent();
  return content.cats.map((cat: { id: string }) => ({ slug: cat.id }));
}
