import { defineField, defineType } from "sanity";

export const exhibition = defineType({
  name: "exhibition",
  title: "Exposición / Prensa",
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
      name: "year",
      title: "Año",
      type: "number",
    }),
    defineField({
      name: "venue",
      title: "Lugar / Medio",
      type: "string",
    }),
    defineField({
      name: "type",
      title: "Tipo",
      type: "string",
      options: {
        list: [
          { title: "Individual", value: "solo" },
          { title: "Colectiva", value: "group" },
          { title: "Prensa", value: "press" },
        ],
      },
    }),
    defineField({
      name: "url",
      title: "Enlace (opcional)",
      type: "url",
    }),
  ],
  preview: {
    select: { title: "title.es", year: "year", type: "type" },
    prepare({ title, year, type }) {
      return {
        title: title || "Sin título",
        subtitle: `${year || ""} · ${type || ""}`,
      };
    },
  },
});