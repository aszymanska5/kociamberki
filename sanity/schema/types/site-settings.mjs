import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Ustawienia strony",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Pełna nazwa", type: "string" }),
    defineField({ name: "shortName", title: "Krótka nazwa", type: "string" }),
    defineField({ name: "city", title: "Miasto", type: "string" }),
    defineField({ name: "tagline", title: "Hasło w stopce", type: "text", rows: 2 }),
    defineField({ name: "footerTagline", title: "Widoczny tekst stopki", type: "text", rows: 2 }),
    defineField({ name: "email", title: "E-mail kontaktowy", type: "email" }),
    defineField({ name: "nip", title: "NIP", type: "string" }),
    defineField({ name: "regon", title: "REGON", type: "string" }),
    defineField({ name: "socialLinks", title: "Profile społecznościowe", type: "array", of: [{ type: "object", name: "socialLink", fields: [
      defineField({ name: "label", title: "Nazwa", type: "string" }),
      defineField({ name: "handle", title: "Nazwa profilu", type: "string" }),
      defineField({ name: "url", title: "Adres", type: "url" }),
    ] }] }),
    defineField({ name: "links", title: "Linki zewnętrzne", type: "array", of: [{ type: "object", name: "siteLink", fields: [
      defineField({ name: "key", title: "Do czego prowadzi (wewnętrzny klucz)", type: "string" }),
      defineField({ name: "label", title: "Etykieta", type: "string" }),
      defineField({ name: "url", title: "Adres", type: "url" }),
    ] }] }),
    defineField({ name: "dropPoints", title: "Punkty odbioru darów", type: "array", of: [{ type: "object", name: "dropPoint", fields: [
      defineField({ name: "name", title: "Nazwa", type: "string" }),
      defineField({ name: "address", title: "Adres", type: "string" }),
      defineField({ name: "detail", title: "Dodatkowa informacja", type: "string" }),
    ] }] }),
  ],
  preview: { prepare: () => ({ title: "Ustawienia strony" }) },
});
