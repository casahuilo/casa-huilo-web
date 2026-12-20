import { defineField, defineType } from "sanity";

export const photoItem = defineType({
  name: "photoItem",
  title: "Foto",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Imagen",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required().error("Debes subir una imagen."),
    }),
    defineField({
      name: "caption",
      title: "Pie de foto",
      description: "Texto visible debajo de la foto.",
      type: "string",
    }),
    defineField({
      name: "alt",
      title: "Descripción breve (accesibilidad)",
      description: "Describe brevemente qué se ve en la foto.",
      type: "string",
    }),
  ],
  preview: {
    select: {
      title: "caption",
      subtitle: "alt",
      media: "image",
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "Foto sin título",
        subtitle: subtitle || "",
        media,
      };
    },
  },
});
