import { createClient } from "next-sanity";

const {
  NEXT_PUBLIC_SANITY_PROJECT_ID: projectId,
  NEXT_PUBLIC_SANITY_DATASET: dataset = "production",
  SANITY_API_WRITE_TOKEN: token,
} = process.env;

if (!projectId || !token) {
  throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN first.");
}

const client = createClient({ projectId, dataset, apiVersion: "2026-01-01", useCdn: false, token, perspective: "raw" });

async function main() {
  const cats = await client.fetch('*[_type == "cat" && _id in path("drafts.**") && count(needs[]) > 0]{_id, needs}');
  let updated = 0;

  for (const cat of cats) {
    const needs = (cat.needs || []).filter((item) => typeof item === "string" && item.trim() && item.trim().toLowerCase() !== "lorem ipsum");
    if (needs.length === cat.needs.length) continue;
    await client.patch(cat._id).set({ needs }).commit();
    updated += 1;
  }

  console.log(`Oczyszczono placeholdery list potrzeb w ${updated} szkicach.`);
}

main().catch((error) => {
  const code = typeof error?.code === "string" && /^[A-Z0-9_]+$/.test(error.code) ? ` (${error.code})` : "";
  console.error(`Czyszczenie szkiców nie powiodło się${code}. Szczegóły błędu ukryto, aby nie wypisać tokenu.`);
  process.exitCode = 1;
});
