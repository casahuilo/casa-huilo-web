import { defineArrayMember, defineField, defineType } from "sanity";

export const amulen = defineType({
  name: "amulen",
  title: "Cafetería Amulén",
  type: "document",
  groups: [
    { name: "portada", title: "Portada y horario", default: true },
    { name: "fotos", title: "Fotos" },
    { name: "ubicacion", title: "Ubicación" },
  ],
  fields: [
    defineField({
      name: "eyebrow",
      title: "Etiqueta superior",
      type: "string",
      group: "portada",
      initialValue: "Cafetería · Puerto Fuy",
    }),
    defineField({
      name: "title",
      title: "Nombre de la cafetería",
      type: "string",
      group: "portada",
      initialValue: "Cafetería Amulén",
    }),
    defineField({
      name: "introText",
      title: "Texto de bienvenida",
      type: "string",
      group: "portada",
      initialValue: "Te esperamos en Puerto Fuy.",
    }),
    defineField({
      name: "hoursLabel",
      title: "Título del horario",
      type: "string",
      group: "portada",
      initialValue: "Horario de atención",
    }),
    defineField({
      name: "openTime",
      title: "Hora de apertura",
      description: "Ejemplo: 09:00",
      type: "string",
      group: "portada",
      initialValue: "09:00",
    }),
    defineField({
      name: "closeTime",
      title: "Hora de cierre",
      description: "Ejemplo: 18:30",
      type: "string",
      group: "portada",
      initialValue: "18:30",
    }),
    defineField({
      name: "galleryEyebrow",
      title: "Subtítulo de la galería",
      type: "string",
      group: "fotos",
      initialValue: "Conoce Amulén",
    }),
    defineField({
      name: "galleryTitle",
      title: "Título de la galería",
      type: "string",
      group: "fotos",
      initialValue: "Local y productos",
    }),
    defineField({
      name: "galleryDescription",
      title: "Descripción de la galería",
      type: "string",
      group: "fotos",
      initialValue: "Un espacio acogedor y algo rico para disfrutar en Puerto Fuy.",
    }),
    defineField({
      name: "photos",
      title: "Fotos del local y productos",
      description: "Puedes subir, borrar o arrastrar las fotos para cambiar su orden.",
      type: "array",
      group: "fotos",
      of: [defineArrayMember({ type: "photoItem" })],
    }),
    defineField({
      name: "locationEyebrow",
      title: "Subtítulo de ubicación",
      type: "string",
      group: "ubicacion",
      initialValue: "Cómo llegar",
    }),
    defineField({
      name: "locationTitle",
      title: "Título de ubicación",
      type: "string",
      group: "ubicacion",
      initialValue: "Estamos en Puerto Fuy",
    }),
    defineField({
      name: "address",
      title: "Dirección",
      type: "text",
      rows: 2,
      group: "ubicacion",
      initialValue:
        "Camino Internacional s/n, 5210000 Puerto Fuy, Panguipulli, Región de Los Ríos.",
    }),
    defineField({
      name: "mapNote",
      title: "Nota del mapa",
      type: "text",
      rows: 2,
      group: "ubicacion",
      initialValue:
        "El marcador muestra Puerto Fuy como referencia. Usa los botones para buscar la dirección en tu aplicación de mapas.",
    }),
    defineField({
      name: "googleMapsUrl",
      title: "Enlace de Google Maps",
      type: "url",
      group: "ubicacion",
      initialValue: "https://maps.app.goo.gl/ZUhvc7kJuGyfEVP49",
    }),
    defineField({
      name: "wazeUrl",
      title: "Enlace de Waze",
      type: "url",
      group: "ubicacion",
      initialValue:
        "https://waze.com/ul?q=Camino%20Internacional%20s%2Fn%2C%205210000%20Puerto%20Fuy%2C%20Panguipulli%2C%20Los%20R%C3%ADos&navigate=yes",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Cafetería Amulén" };
    },
  },
});
