import { createReadStream } from "node:fs";
import { basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { getCliClient } from "sanity/cli";

const studioDir = fileURLToPath(new URL(".", import.meta.url));
const publicDir = resolve(studioDir, "..", "public");

const client = getCliClient({ apiVersion: "2025-01-01" });

async function uploadPhoto(fileName, caption, alt, key) {
  const filePath = resolve(publicDir, fileName);
  const asset = await client.assets.upload("image", createReadStream(filePath), {
    filename: basename(filePath),
  });

  return {
    _type: "photoItem",
    _key: key,
    caption,
    alt,
    image: {
      _type: "image",
      asset: {
        _type: "reference",
        _ref: asset._id,
      },
    },
  };
}

async function seed() {
  console.log("Subiendo fotos de Casa Huilo...");
  const casaHuiloPhotos = [
    await uploadPhoto(
      "casa-huilo-hostal-1.jpg",
      "Nuestro hostal en la naturaleza",
      "Vista frontal del hostal de madera rodeado de montañas y árboles",
      "ch-photo-1"
    ),
    await uploadPhoto(
      "casa-huilo-hostal-2.jpg",
      "Habitaciones acogedoras",
      "Habitación del hostal preparada con dos camas individuales",
      "ch-photo-2"
    ),
    await uploadPhoto(
      "casa-huilo-hostal-3.jpg",
      "Un lugar para descansar en Puerto Fuy",
      "Vista lateral del hostal de madera junto al bosque",
      "ch-photo-3"
    ),
  ];

  console.log("Guardando documento Hostal Casa Huilo...");
  await client.createOrReplace({
    _id: "casaHuilo",
    _type: "casaHuilo",
    eyebrow: "Tranquilidad, respeto y conexión con la naturaleza.",
    title: "Casa Huilo",
    carouselEyebrow: "Conócenos",
    carouselTitle: "Un vistazo a Casa Huilo",
    photos: casaHuiloPhotos,
    galleryEyebrow: "Momentos para recordar",
    galleryTitle: "Galería",
    locationNote: "Ubicación indicada para Casa Huilo.",
    googleMapsUrl: "https://maps.app.goo.gl/hPSwc15GGVJUstCE9",
    wazeUrl: "https://waze.com/ul?ll=-39.8270494%2C-71.9800103&navigate=yes",
    servicesNote: "Servicios incluidos con todas las habitaciones.",
    services: [
      "Desayuno",
      "Estacionamiento",
      "Wi-Fi",
      "Toallas",
      "Hervidor",
      "Calefacción",
      "Vasos",
    ],
    rooms: [
      {
        _type: "room",
        _key: "room-1",
        tabLabel: "Hab. 1",
        title: "Habitación 1",
        description: "Cama matrimonial (2 plazas).",
      },
      {
        _type: "room",
        _key: "room-2",
        tabLabel: "Hab. 2",
        title: "Habitación 2",
        description: "Cama matrimonial king + cama individual.",
        note: "La cama king se puede separar y dejar como dos camas individuales.",
      },
      {
        _type: "room",
        _key: "room-3",
        tabLabel: "Hab. 3",
        title: "Habitación 3",
        description: "Cama king matrimonial.",
        note: "Se puede separar y dejar como dos camas individuales.",
      },
      {
        _type: "room",
        _key: "room-4",
        tabLabel: "Hab. 4",
        title: "Habitación 4",
        description: "Cama king matrimonial.",
        note: "Se puede separar y dejar como dos camas individuales.",
      },
    ],
    contactNote: "Escríbenos por WhatsApp o síguenos en Instagram.",
    whatsappNumber: "+56 9 5638 4092",
    whatsappLink: "https://wa.me/56956384092",
    instagramHandle: "@casa_huilo",
    instagramUrl: "https://www.instagram.com/casa_huilo/",
    footerTagline: "Un espacio para disfrutar la naturaleza.",
  });

  console.log("Subiendo fotos de Cafetería Amulén...");
  const amulenPhotos = [
    await uploadPhoto(
      "amulen-local-1.jpg",
      "La entrada de Amulén",
      "Entrada de madera de la Cafetería Amulén",
      "am-photo-1"
    ),
    await uploadPhoto(
      "amulen-local-2.jpg",
      "Nuestro local en Puerto Fuy",
      "Vista del local de Amulén y el camino de Puerto Fuy",
      "am-photo-2"
    ),
    await uploadPhoto(
      "amulen-producto-1.jpg",
      "Un antojo para disfrutar",
      "Bebida fría con crema y chocolate servida en Amulén",
      "am-photo-3"
    ),
  ];

  console.log("Guardando documento Cafetería Amulén...");
  await client.createOrReplace({
    _id: "amulen",
    _type: "amulen",
    eyebrow: "Cafetería · Puerto Fuy",
    title: "Cafetería Amulén",
    introText: "Te esperamos en Puerto Fuy.",
    hoursLabel: "Horario de atención",
    openTime: "09:00",
    closeTime: "18:30",
    galleryEyebrow: "Conoce Amulén",
    galleryTitle: "Local y productos",
    galleryDescription: "Un espacio acogedor y algo rico para disfrutar en Puerto Fuy.",
    photos: amulenPhotos,
    locationEyebrow: "Cómo llegar",
    locationTitle: "Estamos en Puerto Fuy",
    address:
      "Camino Internacional s/n, 5210000 Puerto Fuy, Panguipulli, Región de Los Ríos.",
    mapNote:
      "El marcador muestra Puerto Fuy como referencia. Usa los botones para buscar la dirección en tu aplicación de mapas.",
    googleMapsUrl: "https://maps.app.goo.gl/ZUhvc7kJuGyfEVP49",
    wazeUrl:
      "https://waze.com/ul?q=Camino%20Internacional%20s%2Fn%2C%205210000%20Puerto%20Fuy%2C%20Panguipulli%2C%20Los%20R%C3%ADos&navigate=yes",
  });

  console.log("¡Contenido inicial cargado y publicado en Sanity!");
}

seed().catch((error) => {
  console.error("Error al cargar el contenido inicial:", error);
  process.exit(1);
});
