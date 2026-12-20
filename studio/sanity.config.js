import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schemaTypes";

const SINGLETON_TYPES = new Set(["casaHuilo", "amulen"]);

const structure = (S) =>
  S.list()
    .title("Contenido del sitio")
    .items([
      S.listItem()
        .title("Hostal Casa Huilo")
        .id("casaHuilo")
        .child(
          S.document()
            .schemaType("casaHuilo")
            .documentId("casaHuilo")
            .title("Hostal Casa Huilo")
        ),
      S.listItem()
        .title("Cafetería Amulén")
        .id("amulen")
        .child(
          S.document()
            .schemaType("amulen")
            .documentId("amulen")
            .title("Cafetería Amulén")
        ),
    ]);

export default defineConfig({
  name: "default",
  title: "Casa Huilo y Amulén",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "yxe8qmov",
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
  },
  document: {
    actions: (input, context) =>
      SINGLETON_TYPES.has(context.schemaType)
        ? input.filter(({ action }) =>
            ["publish", "discardChanges", "restore"].includes(action)
          )
        : input,
  },
});
