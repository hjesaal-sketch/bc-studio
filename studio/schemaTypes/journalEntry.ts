import { defineField, defineType } from "sanity";

export const journalEntry = defineType({
  name: "journalEntry",
  title: "Entrada de Journal",
  type: "document",
  fields: [
    defineField({
      name: "date",
      title: "Fecha",
      type: "date",
      options: { dateFormat: "DD MMM YYYY" },
    }),
    defineField({
      name: "quote",
      title: "Cita / Texto",
      type: "object",
      fields: [
        { name: "es", type: "text", title: "Español", rows: 3 },
        { name: "en", type: "text", title: "English", rows: 3 },
        { name: "de", type: "text", title: "Deutsch", rows: 3 },
      ],
    }),
    defineField({
      name: "order",
      title: "Orden",
      type: "number",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { title: "quote.es", date: "date" },
    prepare({ title, date }) {
      return {
        title: title ? title.slice(0, 60) + "…" : "Sin texto",
        subtitle: date,
      };
    },
  },
});