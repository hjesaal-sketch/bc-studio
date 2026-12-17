import { defineField, defineType } from "sanity";

export const work = defineType({
  name: "work",
  title: "Obra",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "object",
      fields: [
        { name: "es", type: "string", title: "Español" },
        { name: "en", type: "string", title: "English" },
        { name: "de", type: "string", title: "Deutsch" },
      ],
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title.es", maxLength: 96 },
    }),
    defineField({
      name: "chapter",
      title: "Capítulo",
      type: "string",
      options: {
        list: [
          { title: "Capítulo I", value: "a" },
          { title: "Capítulo II", value: "b" },
        ],
      },
      initialValue: "a",
    }),
    defineField({
      name: "technique",
      title: "Técnica",
      type: "object",
      fields: [
        { name: "es", type: "string", title: "Español" },
        { name: "en", type: "string", title: "English" },
        { name: "de", type: "string", title: "Deutsch" },
      ],
    }),
    defineField({
      name: "dimensions",
      title: "Medidas",
      type: "string",
      description: "Ej: 120 × 90 cm",
    }),
    defineField({
      name: "year",
      title: "Año",
      type: "number",
    }),
    defineField({
      name: "image",
      title: "Imagen de la obra",
      type: "image",
      options: { hotspot: true },
      fields: [{ name: "alt", type: "string", title: "Texto alternativo" }],
    }),
    defineField({
      name: "order",
      title: "Orden en catálogo",
      type: "number",
      initialValue: 0,
    }),
    defineField({
      name: "available",
      title: "Disponible",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: "title.es",
      media: "image",
      chapter: "chapter",
      year: "year",
    },
    prepare({ title, media, chapter, year }) {
      return {
        title: title || "Sin título",
        subtitle: `${chapter === "a" ? "Cap. I" : "Cap. II"} · ${year || ""}`,
        media,
      };
    },
  },
});