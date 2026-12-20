import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID?.trim();
const dataset = import.meta.env.VITE_SANITY_DATASET?.trim() || "production";

export const isSanityConfigured = Boolean(
  projectId && projectId !== "tu_project_id"
);

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion: "2025-01-01",
      useCdn: true,
    })
  : null;

const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function buildImageUrl(source, width = 1200) {
  if (!source) return "";
  if (typeof source === "string") return source;
  if (!builder) return "";
  return builder.image(source).width(width).auto("format").quality(82).url();
}

export function normalizePhotos(sanityPhotos, fallbackPhotos, width = 1200) {
  if (!Array.isArray(sanityPhotos) || sanityPhotos.length === 0) {
    return fallbackPhotos;
  }

  const mapped = sanityPhotos
    .map((photo) => {
      const src = buildImageUrl(photo?.image, width);
      if (!src) return null;
      return {
        src,
        alt: photo?.alt || photo?.caption || "",
        caption: photo?.caption || "",
      };
    })
    .filter(Boolean);

  return mapped.length > 0 ? mapped : fallbackPhotos;
}

export function getYouTubeEmbedUrl(url) {
  if (!url || typeof url !== "string") return "";
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.replace(/^www\./, "");
    let videoId = "";

    if (host === "youtu.be") {
      videoId = parsed.pathname.slice(1).split("/")[0];
    } else if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname === "/watch") {
        videoId = parsed.searchParams.get("v") || "";
      } else if (parsed.pathname.startsWith("/shorts/")) {
        videoId = parsed.pathname.split("/shorts/")[1]?.split("/")[0] || "";
      } else if (parsed.pathname.startsWith("/embed/")) {
        videoId = parsed.pathname.split("/embed/")[1]?.split("/")[0] || "";
      }
    }

    if (!/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) return "";
    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  } catch {
    return "";
  }
}

export function normalizeVideos(sanityVideos) {
  if (!Array.isArray(sanityVideos) || sanityVideos.length === 0) {
    return [];
  }

  return sanityVideos
    .map((video) => {
      const fileUrl = safeUrl(video?.fileUrl, "");
      const embedUrl = getYouTubeEmbedUrl(video?.youtubeUrl);
      if (!fileUrl && !embedUrl) return null;

      return {
        title: video?.title || "",
        fileUrl,
        mimeType: video?.mimeType || "",
        embedUrl,
        poster: buildImageUrl(video?.poster, 1200),
      };
    })
    .filter(Boolean);
}

const CACHE_PREFIX = "casa-huilo-sanity:";

export function getCachedSingleton(typeName) {
  if (!isSanityConfigured) return null;
  try {
    const raw = window.sessionStorage.getItem(`${CACHE_PREFIX}${typeName}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function fetchSingleton(typeName) {
  if (!sanityClient) return null;

  try {
    const query = `*[_type == $typeName][0]{
      ...,
      videos[]{
        title,
        youtubeUrl,
        poster,
        "fileUrl": videoFile.asset->url,
        "mimeType": videoFile.asset->mimeType
      }
    }`;
    const data = await sanityClient.fetch(query, { typeName });
    if (data) {
      try {
        window.sessionStorage.setItem(`${CACHE_PREFIX}${typeName}`, JSON.stringify(data));
      } catch {
        // Ignorar si sessionStorage no está disponible
      }
    }
    return data;
  } catch (error) {
    console.warn(`[Sanity] No se pudo cargar "${typeName}", usando contenido local.`, error);
    return null;
  }
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function safeUrl(url, fallback = "#") {
  if (!url || typeof url !== "string") return fallback;
  const trimmed = url.trim();
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }
  return fallback;
}
