import { defineField, defineType } from "sanity";

const catCategories = [
  { title: "Pilnie do adopcji", value: "urgent" },
  { title: "Do adopcji", value: "adoption" },
  { title: "Dom tymczasowy", value: "foster" },
  { title: "Koty w potrzebie / Patronat", value: "patronage" },
  { title: "Adoptowane", value: "adopted" },
  { title: "Za Tęczowym Mostem", value: "rainbow" },
];

export const cat = defineType({
  name: "cat",
  title: "Kot",
  type: "document",
  groups: [
    { name: "profile", title: "Profil", default: true },
    { name: "photos", title: "Zdjęcia" },
    { name: "adoption", title: "Adopcja i potrzeby" },
  ],
  fields: [
    defineField({ name: "name", title: "Imię", type: "string", group: "profile", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Adres profilu", type: "slug", group: "profile", options: { source: "name", maxLength: 80 }, validation: (rule) => rule.required() }),
    defineField({ name: "categories", title: "Kategorie", description: "Kot może należeć do kilku kategorii jednocześnie.", type: "array", group: "profile", of: [{ type: "string", options: { list: catCategories } }], validation: (rule) => rule.min(1).required() }),
    defineField({ name: "shortDescription", title: "Krótki opis", type: "text", rows: 3, group: "profile" }),
    defineField({ name: "description", title: "Opis profilu", type: "array", of: [{ type: "block" }], group: "profile" }),
    defineField({ name: "sex", title: "Płeć", type: "string", options: { list: [{ title: "Kotka", value: "Kotka" }, { title: "Kocur", value: "Kocur" }] }, group: "profile" }),
    defineField({ name: "birthDate", title: "Przybliżona data urodzenia", description: "Wpisz przybliżoną datę. Wiek na stronie i w filtrach będzie obliczany automatycznie.", type: "date", group: "profile" }),
    defineField({ name: "fivfelv", title: "FIV / FeLV", type: "string", group: "profile" }),
    defineField({ name: "company", title: "Towarzystwo innych kotów", type: "text", rows: 2, group: "profile" }),
    defineField({ name: "photos", title: "Galeria zdjęć", type: "array", group: "photos", of: [{ type: "object", name: "catPhoto", title: "Zdjęcie", fields: [
      defineField({ name: "image", title: "Plik zdjęcia", type: "image", options: { hotspot: { previews: [{ title: "Karta kota", aspectRatio: 1 }, { title: "Podgląd poziomy", aspectRatio: 4 / 3 }, { title: "Podgląd pionowy", aspectRatio: 3 / 4 }] } }, validation: (rule) => rule.required() }),
      defineField({ name: "alt", title: "Opis zdjęcia (tekst alternatywny)", type: "string" }),
      defineField({ name: "caption", title: "Podpis", type: "string" }),
      defineField({ name: "isCover", title: "Główne zdjęcie na karcie", type: "boolean", initialValue: false }),
    ], preview: { select: { title: "caption", media: "image" }, prepare({ title, media }) { return { title: title || "Zdjęcie kota", media }; } } }], validation: (rule) => rule.min(1) }),
    defineField({ name: "needs", title: "Lista potrzeb / życzeń", type: "array", group: "adoption", of: [{ type: "string" }] }),
    defineField({ name: "showAdoptionButton", title: "Pokaż przycisk adopcji", type: "boolean", initialValue: true, group: "adoption" }),
    defineField({ name: "sortOrder", title: "Kolejność na liście", type: "number", group: "profile" }),
  ],
  orderings: [{ title: "Kolejność na stronie", name: "sortOrder", by: [{ field: "sortOrder", direction: "asc" }, { field: "name", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "categories.0", media: "photos.0.image" } },
});
