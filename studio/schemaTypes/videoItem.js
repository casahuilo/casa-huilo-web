import { defineField, defineType } from "sanity";

export const videoItem = defineType({
  name: "videoItem",
  title: "Video",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Título o descripción del video",
      description: "Texto visible debajo del video en la galería.",
      type: "string",
    }),
    defineField({
      name: "videoFile",
      title: "Archivo de video (MP4 / MOV / WebM)",
      description:
        "Sube un video corto directo desde tu celular o computador (idealmente menor a 30 MB).",
      type: "file",
      options: {
        accept: "video/*",
      },
    }),
    defineField({
      name: "youtubeUrl",
      title: "O enlace de YouTube (opcional)",
      description:
        "Para videos más largos, puedes pegarlo desde YouTube (incluye YouTube Shorts).",
      type: "url",
    }),
    defineField({
      name: "poster",
      title: "Imagen de portada (opcional)",
      description: "Foto que se muestra antes de presionar reproducir en un video subido.",
      type: "image",
      options: { hotspot: true },
    }),
  ],
  validation: (Rule) =>
    Rule.custom((value) => {
      if (!value) return true;
      if (!value.videoFile && !value.youtubeUrl) {
        return "Debes subir un archivo de video o pegar un enlace de YouTube.";
      }
      return true;
    }),
  preview: {
    select: {
      title: "title",
      hasFile: "videoFile.asset._ref",
      youtubeUrl: "youtubeUrl",
      media: "poster",
    },
    prepare({ title, hasFile, youtubeUrl, media }) {
      const sourceLabel = hasFile
        ? "Video subido"
        : youtubeUrl
          ? "Enlace de YouTube"
          : "Sin video";
      return {
        title: title || "Video sin título",
        subtitle: sourceLabel,
        media,
      };
    },
  },
});
