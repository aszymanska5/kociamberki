import { createClient } from "next-sanity";

const {
  NEXT_PUBLIC_SANITY_PROJECT_ID: projectId,
  NEXT_PUBLIC_SANITY_DATASET: dataset = "production",
  SANITY_API_WRITE_TOKEN: token,
} = process.env;

if (!projectId || !token) {
  throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN first.");
}

const client = createClient({ projectId, dataset, apiVersion: "2026-01-01", useCdn: false, perspective: "raw", token });

async function main() {
  const [cats, pages, settings] = await Promise.all([
    client.fetch('*[_type == "cat" && _id in path("drafts.**")] | order(sortOrder asc) {name, categories, category, needs, "photoCount": count(photos[])}'),
    client.fetch('count(*[_type == "pageContent" && _id in path("drafts.**")])'),
    client.fetch('count(*[_type == "siteSettings" && _id == "drafts.siteSettings"])'),
  ]);

  console.log(JSON.stringify({
    draftCats: cats.length,
    totalDraftPhotos: cats.reduce((sum, cat) => sum + cat.photoCount, 0),
    catsWithoutPhotos: cats.filter((cat) => !cat.photoCount).map((cat) => cat.name),
    categories: Object.fromEntries([...new Set(cats.flatMap((cat) => cat.categories || (cat.category ? [cat.category] : [])))].sort().map((category) => [category, cats.filter((cat) => (cat.categories || [cat.category]).includes(category)).length])),
    remainingNeedPlaceholders: cats.flatMap((cat) => cat.needs || []).filter((need) => need.trim().toLowerCase() === "lorem ipsum").length,
    draftPages: pages,
    draftSiteSettings: settings,
  }, null, 2));
}

main().catch((error) => {
  const code = typeof error?.code === "string" && /^[A-Z0-9_]+$/.test(error.code) ? ` (${error.code})` : "";
  console.error(`Weryfikacja importu nie powiodła się${code}. Szczegóły błędu ukryto, aby nie wypisać tokenu.`);
  process.exitCode = 1;
});
