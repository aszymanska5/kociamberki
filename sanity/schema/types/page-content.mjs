import { defineField, defineType } from "sanity";

export const pageContent = defineType({
  name: "pageContent",
  title: "Treść strony",
  type: "document",
  fields: [
    defineField({ name: "pageName", title: "Nazwa sekcji", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "slug", title: "Identyfikator sekcji", type: "slug", options: { source: "pageName" }, validation: (rule) => rule.required() }),
    defineField({ name: "eyebrow", title: "Pomarańczowy napis nad nagłówkiem", type: "string" }),
    defineField({ name: "heading", title: "Nagłówek", type: "string" }),
    defineField({ name: "intro", title: "Wprowadzenie", type: "text", rows: 5 }),
    defineField({ name: "images", title: "Zdjęcia strony", description: "Dodaj lub podmień zdjęcia używane w tej sekcji. Klucz zdjęcia łączy je z odpowiednim miejscem na stronie.", type: "array", of: [{ type: "object", name: "pageImage", title: "Zdjęcie", fields: [
      defineField({ name: "key", title: "Miejsce na stronie", type: "string", options: { list: [{ title: "Zdjęcie główne", value: "hero" }, { title: "Zdjęcie w sekcji pomocy", value: "support" }, { title: "Zdjęcie wolontariatu", value: "volunteer" }] }, validation: (rule) => rule.required() }),
      defineField({ name: "image", title: "Plik zdjęcia", type: "image", options: { hotspot: true }, validation: (rule) => rule.required() }),
      defineField({ name: "alt", title: "Opis zdjęcia (tekst alternatywny)", type: "string" }),
    ], preview: { select: { title: "key", media: "image" }, prepare({ title, media }) { const labels = { hero: "Zdjęcie główne", support: "Zdjęcie w sekcji pomocy", volunteer: "Zdjęcie wolontariatu" }; return { title: labels[title] || title, media }; } } }] }),
    defineField({ name: "contentFields", title: "Pozostałe teksty i listy", description: "Każda pozycja odpowiada podpisanemu polu treści tej sekcji.", type: "array", of: [{ type: "object", name: "contentField", title: "Pole treści", fields: [
      defineField({ name: "key", title: "Klucz danych (techniczny)", type: "string", readOnly: true }),
      defineField({ name: "label", title: "Co wyświetla strona", type: "string", readOnly: true }),
      defineField({ name: "kind", title: "Rodzaj", type: "string", options: { list: [{ title: "Tekst", value: "text" }, { title: "Lista", value: "list" }, { title: "Dane uporządkowane", value: "structured" }] }, readOnly: true }),
      defineField({ name: "value", title: "Tekst", type: "text", rows: 5 }),
      defineField({ name: "items", title: "Elementy listy", type: "array", of: [{ type: "text" }] }),
      defineField({ name: "structuredData", title: "Dane sekcji (JSON)", type: "text", rows: 10 }),
    ], preview: { select: { title: "label", subtitle: "kind" } } }] }),
    defineField({ name: "sections", title: "Sekcje i bloki treści", type: "array", of: [{ type: "object", name: "contentSection", title: "Sekcja", fields: [
      defineField({ name: "heading", title: "Nagłówek", type: "string" }),
      defineField({ name: "text", title: "Tekst", type: "array", of: [{ type: "block" }] }),
      defineField({ name: "items", title: "Lista tekstów", type: "array", of: [{ type: "string" }] }),
      defineField({ name: "image", title: "Zdjęcie", type: "image", options: { hotspot: true } }),
      defineField({ name: "imageAlt", title: "Opis zdjęcia", type: "string" }),
      defineField({ name: "buttonLabel", title: "Tekst przycisku", type: "string" }),
      defineField({ name: "buttonUrl", title: "Adres przycisku", type: "url" }),
    ] }] }),
    defineField({ name: "sortOrder", title: "Kolejność", type: "number" }),
  ],
  orderings: [{ title: "Kolejność", name: "sortOrder", by: [{ field: "sortOrder", direction: "asc" }] }],
  preview: { select: { title: "pageName", subtitle: "eyebrow" } },
});
