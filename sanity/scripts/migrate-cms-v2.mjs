import { createClient } from "next-sanity";
import { createReadStream } from "node:fs";
import { resolve } from "node:path";
import CMS from "../../data/cms-data.mjs";

const {
  NEXT_PUBLIC_SANITY_PROJECT_ID: projectId = "jse6ou94",
  NEXT_PUBLIC_SANITY_DATASET: dataset = "production",
  SANITY_API_WRITE_TOKEN: token,
} = process.env;

if (!token) throw new Error("Set SANITY_API_WRITE_TOKEN locally before migrating draft content.");

const client = createClient({ projectId, dataset, apiVersion: "2026-01-01", useCdn: false, perspective: "raw", token });
const spendingTitle = "Na co przeznaczamy środki z 1,5% podatku?";
const spendingText = "Podobnie jak w przypadku większości organizacji pomagających zwierzętom, naszym największym wydatkiem są rachunki za leczenie weterynaryjne naszych podopiecznych. Środki z 1,5% podatku pomagają nam spłacać zadłużenie w lecznicy, dzięki czemu możemy nadal korzystać z jej usług i bez obaw przywozić tam koty, które potrzebują pomocy. Oprócz opłat za opiekę medyczną, środki te pomagają nam również w bieżącym utrzymaniu kociarni, możemy dzięki nimi w każdej nagłej potrzebie dokupić dla naszych podopiecznych żwirek czy też niezbędne do zdrowego funkcjonowania naszych kotków jedzonko.";

async function uploadLocalImage(relativePath, filename) {
  const absolutePath = resolve("public", relativePath.replace(/^\//, ""));
  const asset = await client.assets.upload("image", createReadStream(absolutePath), { filename });
  return { _type: "image", asset: { _type: "reference", _ref: asset._id } };
}

async function main() {
  const cats = await client.fetch('*[_type == "cat" && _id in path("drafts.**")] {_id, category, categories}');
  for (const cat of cats) {
    if (!cat.categories?.length && cat.category) {
      const categories = cat._id === "drafts.cat-teodor" ? ["urgent", "patronage"] : [cat.category];
      await client.patch(cat._id).set({ categories }).unset(["category", "ageMonths", "ageLabel"]).commit();
    } else if (cat.categories?.length) {
      await client.patch(cat._id).unset(["category", "ageMonths", "ageLabel"]).commit();
    }
  }

  const oldPatronPage = await client.getDocument("drafts.page-santa");
  const newPatronPage = await client.getDocument("drafts.page-patronat");
  if (oldPatronPage && !newPatronPage) {
    const { _rev, _createdAt, _updatedAt, ...pageData } = oldPatronPage;
    await client.createIfNotExists({
      ...pageData,
      _id: "drafts.page-patronat",
      pageName: "Patronat",
      slug: { ...(oldPatronPage.slug || {}), _type: "slug", current: "patronat" },
      eyebrow: "Patronat",
    });
  }
  if (oldPatronPage) await client.delete("drafts.page-santa");

  const taxPage = await client.getDocument("drafts.page-tax");
  if (taxPage) {
    const contentFields = taxPage.contentFields || [];
    const updates = [
      { key: "spendingTitle", label: "Nagłówek: na co przeznaczamy 1,5%", kind: "text", value: spendingTitle },
      { key: "spendingText", label: "Opis wykorzystania środków z 1,5%", kind: "text", value: spendingText },
    ];
    for (const field of updates) {
      const existing = contentFields.findIndex((item) => item.key === field.key);
      if (existing >= 0) contentFields[existing] = { ...contentFields[existing], ...field };
      else contentFields.push({ _key: field.key, ...field });
    }
    await client.patch("drafts.page-tax").set({ contentFields }).commit();
  }

  const homePage = await client.getDocument("drafts.page-home");
  if (homePage) {
    const currentImages = homePage.images || [];
    for (const [key, path, filename, alt] of [
      ["hero", "/assets/home-hero.jpg", "home-hero.jpg", "Kot w kocu, spoglądający w obiektyw"],
      ["support", "/assets/home-support.jpeg", "home-support.jpeg", "Kot wyciąga łapkę w stronę człowieka"],
    ]) {
      if (currentImages.some((image) => image.key === key)) continue;
      currentImages.push({ _key: key, _type: "pageImage", key, alt, image: await uploadLocalImage(path, filename) });
    }
    await client.patch("drafts.page-home").set({ images: currentImages }).commit();
  }

  console.log(JSON.stringify({ migratedCatDrafts: cats.length, patronPageRenamed: Boolean(oldPatronPage), taxPageUpdated: Boolean(taxPage), homeImagesReady: Boolean(homePage) }, null, 2));
}

main().catch((error) => {
  const code = typeof error?.code === "string" && /^[A-Z0-9_]+$/.test(error.code) ? ` (${error.code})` : "";
  console.error(`Migracja szkiców Sanity nie powiodła się${code}. Szczegóły błędu ukryto, aby nie wypisać tokenu.`);
  process.exitCode = 1;
});
