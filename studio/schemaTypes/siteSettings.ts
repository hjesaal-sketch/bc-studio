import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Ajustes del sitio",
  type: "document",
  fields: [
    defineField({
      name: "artistName",
      title: "Nombre de la artista",
      type: "string",
      initialValue: "Breidy Cobo",
    }),
    defineField({
      name: "instagram",
      title: "Instagram URL",
      type: "url",
      initialValue: "https://www.instagram.com/breidy_cobo/",
    }),
    defineField({
      name: "tiktok",
      title: "TikTok URL",
      type: "url",
      initialValue: "https://www.tiktok.com/@breidycobo",
    }),
    defineField({
      name: "email",
      title: "Email de contacto (opcional)",
      type: "string",
    }),
    defineField({
      name: "heroImage",
      title: "Imagen principal del hero",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "studioPortrait",
      title: "Retrato en sección Estudio",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "spaceImage",
      title: "Imagen de obra en espacio",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "bio",
      title: "Biografía corta",
      type: "object",
      fields: [
        { name: "es", type: "text", title: "Español", rows: 5 },
        { name: "en", type: "text", title: "English", rows: 5 },
        { name: "de", type: "text", title: "Deutsch", rows: 5 },
      ],
    }),
    defineField({
      name: "formation",
      title: "Formación",
      type: "object",
      fields: [
        { name: "es", type: "string", title: "Español" },
        { name: "en", type: "string", title: "English" },
        { name: "de", type: "string", title: "Deutsch" },
      ],
    }),
    defineField({
      name: "collections",
      title: "Colecciones",
      type: "object",
      fields: [
        { name: "es", type: "string", title: "Español" },
        { name: "en", type: "string", title: "English" },
        { name: "de", type: "string", title: "Deutsch" },
      ],
    }),
  ],
});