import "./amulen.css";
import { initCarousel } from "./carousel.js";
import { defaultAmulen } from "./defaultContent.js";
import {
  escapeHtml,
  fetchSingleton,
  getCachedSingleton,
  normalizePhotos,
  safeUrl,
} from "./sanity.js";

function mergeAmulenContent(remote) {
  if (!remote) return defaultAmulen;

  return {
    eyebrow: remote.eyebrow || defaultAmulen.eyebrow,
    title: remote.title || defaultAmulen.title,
    introText: remote.introText || defaultAmulen.introText,
    hoursLabel: remote.hoursLabel || defaultAmulen.hoursLabel,
    openTime: remote.openTime || defaultAmulen.openTime,
    closeTime: remote.closeTime || defaultAmulen.closeTime,
    galleryEyebrow: remote.galleryEyebrow || defaultAmulen.galleryEyebrow,
    galleryTitle: remote.galleryTitle || defaultAmulen.galleryTitle,
    galleryDescription: remote.galleryDescription || defaultAmulen.galleryDescription,
    photos: normalizePhotos(remote.photos, defaultAmulen.photos, 1400),
    locationEyebrow: remote.locationEyebrow || defaultAmulen.locationEyebrow,
    locationTitle: remote.locationTitle || defaultAmulen.locationTitle,
    address: remote.address || defaultAmulen.address,
    mapNote: remote.mapNote || defaultAmulen.mapNote,
    googleMapsUrl: remote.googleMapsUrl || defaultAmulen.googleMapsUrl,
    wazeUrl: remote.wazeUrl || defaultAmulen.wazeUrl,
  };
}

function renderCafe(content) {
  const cafePhotos = content.photos;
  const totalCount = String(cafePhotos.length).padStart(2, "0");

  document.querySelector("#app").innerHTML = `
  <header class="cafe-header">
    <a class="home-link" href="/" aria-label="Volver a Casa Huilo">
      <img src="/logo-casa-huilo.jpg" alt="" />
      <span>Casa Huilo</span>
    </a>
    <span class="header-location">Puerto Fuy · Chile</span>
  </header>

  <main class="cafe-page">
    <section class="cafe-hero" aria-labelledby="cafe-title">
      <div class="cafe-logo-wrap">
        <img class="cafe-logo" src="/logo-amulen.jpeg" alt="Logo de Cafetería Amulén, Puerto Fuy" />
      </div>
      <div class="cafe-intro">
        <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
        <h1 id="cafe-title">${escapeHtml(content.title)}</h1>
        <p class="intro-text">${escapeHtml(content.introText)}</p>
        <div class="hours-card">
          <span class="hours-icon" aria-hidden="true">◷</span>
          <div>
            <p class="hours-label">${escapeHtml(content.hoursLabel)}</p>
            <p class="hours-time">${escapeHtml(content.openTime)} <span>a</span> ${escapeHtml(content.closeTime)}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="cafe-gallery" id="local-y-productos" aria-labelledby="gallery-title">
      <div class="gallery-heading">
        <div>
          <p class="eyebrow">${escapeHtml(content.galleryEyebrow)}</p>
          <h2 id="gallery-title">${escapeHtml(content.galleryTitle)}</h2>
        </div>
        <p class="gallery-description">${escapeHtml(content.galleryDescription)}</p>
      </div>
      <div class="cafe-carousel" role="group" aria-roledescription="carrusel" aria-label="Local y productos de Amulén">
        <img
          class="cafe-carousel-image"
          src="${escapeHtml(cafePhotos[0].src)}"
          alt="${escapeHtml(cafePhotos[0].alt)}"
        />
        <p class="cafe-carousel-caption" aria-live="polite">${escapeHtml(cafePhotos[0].caption)}</p>
        <button class="cafe-carousel-control previous" type="button" aria-label="Foto anterior">‹</button>
        <button class="cafe-carousel-control next" type="button" aria-label="Foto siguiente">›</button>
      </div>
      <div class="cafe-carousel-footer">
        <div class="cafe-carousel-dots" aria-label="Seleccionar foto">
          ${cafePhotos
            .map(
              (_, index) =>
                `<button class="cafe-carousel-dot${index === 0 ? " is-active" : ""}" type="button" aria-label="Mostrar foto ${index + 1}" aria-pressed="${index === 0}" data-slide="${index}"></button>`
            )
            .join("")}
        </div>
        <span class="cafe-carousel-count" aria-live="polite">01 / ${totalCount}</span>
      </div>
    </section>

    <section class="location-section" aria-labelledby="location-title">
      <div class="location-copy">
        <p class="eyebrow">${escapeHtml(content.locationEyebrow)}</p>
        <h2 id="location-title">${escapeHtml(content.locationTitle)}</h2>
        <p>${escapeHtml(content.address)}</p>
        <p class="map-note">${escapeHtml(content.mapNote)}</p>
        <div class="map-actions" aria-label="Cómo llegar a Cafetería Amulén">
          <a
            class="map-action google-map-link"
            href="${escapeHtml(safeUrl(content.googleMapsUrl, defaultAmulen.googleMapsUrl))}"
            target="_blank"
            rel="noreferrer"
          >Google Maps <span aria-hidden="true">↗</span></a>
          <a
            class="map-action waze-map-link"
            href="${escapeHtml(safeUrl(content.wazeUrl, defaultAmulen.wazeUrl))}"
            target="_blank"
            rel="noreferrer"
          >Waze <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <iframe
        class="cafe-map"
        title="Mapa de referencia de Puerto Fuy"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-71.93%2C-39.90%2C-71.86%2C-39.85&layer=mapnik&marker=-39.8732995%2C-71.8944513"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </section>
  </main>

  <a
    class="page-switch"
    href="/"
    aria-label="Ir a Casa Huilo"
    title="Ir a Casa Huilo"
  >
    <img src="/logo-casa-huilo.jpg" alt="" />
  </a>

  <footer class="cafe-footer">
    <span>${escapeHtml(content.title)}</span>
    <a href="/">Volver a Casa Huilo</a>
  </footer>
`;

  initCarousel({
    container: document.querySelector(".cafe-carousel"),
    image: document.querySelector(".cafe-carousel-image"),
    caption: document.querySelector(".cafe-carousel-caption"),
    count: document.querySelector(".cafe-carousel-count"),
    prevButton: document.querySelector(".cafe-carousel-control.previous"),
    nextButton: document.querySelector(".cafe-carousel-control.next"),
    dots: [...document.querySelectorAll(".cafe-carousel-dot")],
    photos: cafePhotos,
  });
}

async function init() {
  const cached = getCachedSingleton("amulen");
  let lastRenderedSignature = "";

  if (cached) {
    lastRenderedSignature = JSON.stringify(cached);
    renderCafe(mergeAmulenContent(cached));
  }

  const remote = await fetchSingleton("amulen");
  const remoteSignature = remote ? JSON.stringify(remote) : "";

  if (!cached || (remote && remoteSignature !== lastRenderedSignature)) {
    renderCafe(mergeAmulenContent(remote));
  }
}

init();
