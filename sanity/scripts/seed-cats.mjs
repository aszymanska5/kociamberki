import { createClient } from "next-sanity";
import { createReadStream, existsSync } from "node:fs";
import { resolve } from "node:path";
import CMS from "../../data/cms-data.mjs";

const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset = "production", SANITY_API_WRITE_TOKEN: token } = process.env;
if (!projectId || !token) throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN first.");

const client = createClient({ projectId, dataset, apiVersion: "2026-01-01", useCdn: false, token });
const blank = (value) => !value || value === "Lorem ipsum";

async function main() {
for (const source of CMS.cats) {
  const _id = `drafts.cat-${source.id}`;
  if (await client.getDocument(_id)) {
    console.log(`Pomijam istniejący szkic: ${source.name}`);
    continue;
  }

  const sourcePhotos = source.photos?.length ? source.photos : [source.photo].filter(Boolean);
  const photos = [];
  for (let index = 0; index < sourcePhotos.length; index += 1) {
    const localPath = resolve("public", sourcePhotos[index].replace(/^\//, ""));
    if (!existsSync(localPath)) {
      console.warn(`Brak pliku ${localPath}; pomijam zdjęcie ${source.name}.`);
      continue;
    }
    const asset = await client.assets.upload("image", createReadStream(localPath), { filename: localPath.split(/[\\/]/).pop() });
    photos.push({
      _key: `${source.id}-photo-${index + 1}`,
      _type: "catPhoto",
      image: { _type: "image", asset: { _type: "reference", _ref: asset._id } },
      alt: `Kot ${source.name}`,
      isCover: index === 0,
    });
  }

  const doc = {
    _id,
    _type: "cat",
    name: source.name,
    slug: { _type: "slug", current: source.id },
    category: source.status,
    ageMonths: Number.isFinite(source.ageMonths) ? source.ageMonths : undefined,
    ageLabel: blank(source.ageLabel) ? undefined : source.ageLabel,
    sex: ["Kotka", "Kocur"].includes(source.sex) ? source.sex : undefined,
    fivfelv: blank(source.fivfelv) ? undefined : source.fivfelv,
    company: blank(source.company) ? undefined : source.company,
    shortDescription: source.shortDescription || undefined,
    description: source.description || undefined,
    photos,
    needs: (source.wishes || []).filter((wish) => !blank(wish)),
    showAdoptionButton: ["urgent", "adoption", "foster"].includes(source.status),
    sortOrder: CMS.cats.indexOf(source),
  };
  await client.createIfNotExists(doc);
  console.log(`Utworzono szkic kota: ${source.name}`);
}

console.log("Gotowe. Zaimportowane profile są szkicami — opublikuj je po sprawdzeniu w Studio.");
}

main().catch((error) => {
  const code = typeof error?.code === "string" && /^[A-Z0-9_]+$/.test(error.code) ? ` (${error.code})` : "";
  console.error(`Import kotów nie powiódł się${code}. Szczegóły błędu ukryto, aby nie wypisać tokenu.`);
  process.exitCode = 1;
});
