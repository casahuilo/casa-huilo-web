import "./style.css";
import { initCarousel } from "./carousel.js";
import { defaultCasaHuilo } from "./defaultContent.js";
import {
  escapeHtml,
  fetchSingleton,
  getCachedSingleton,
  normalizePhotos,
  normalizeVideos,
  safeUrl,
} from "./sanity.js";

function mergeCasaHuiloContent(remote) {
  if (!remote) return defaultCasaHuilo;

  const services =
    Array.isArray(remote.services) && remote.services.length > 0
      ? remote.services.filter(Boolean)
      : defaultCasaHuilo.services;

  const rooms =
    Array.isArray(remote.rooms) && remote.rooms.length > 0
      ? remote.rooms
          .filter((room) => room && (room.title || room.description))
          .map((room, index) => ({
            tabLabel: room.tabLabel || `Hab. ${index + 1}`,
            title: room.title || `Habitación ${index + 1}`,
            description: room.description || "",
            note: room.note || "",
          }))
      : defaultCasaHuilo.rooms;

  return {
    eyebrow: remote.eyebrow || defaultCasaHuilo.eyebrow,
    title: remote.title || defaultCasaHuilo.title,
    carouselEyebrow: remote.carouselEyebrow || defaultCasaHuilo.carouselEyebrow,
    carouselTitle: remote.carouselTitle || defaultCasaHuilo.carouselTitle,
    photos: normalizePhotos(remote.photos, defaultCasaHuilo.photos, 1200),
    videos: normalizeVideos(remote.videos),
    locationNote: remote.locationNote || defaultCasaHuilo.locationNote,
    googleMapsUrl: remote.googleMapsUrl || defaultCasaHuilo.googleMapsUrl,
    wazeUrl: remote.wazeUrl || defaultCasaHuilo.wazeUrl,
    servicesNote: remote.servicesNote || defaultCasaHuilo.servicesNote,
    services,
    rooms: rooms.length > 0 ? rooms : defaultCasaHuilo.rooms,
    contactNote: remote.contactNote || defaultCasaHuilo.contactNote,
    whatsappNumber: remote.whatsappNumber || defaultCasaHuilo.whatsappNumber,
    whatsappLink: remote.whatsappLink || defaultCasaHuilo.whatsappLink,
    instagramHandle: remote.instagramHandle || defaultCasaHuilo.instagramHandle,
    instagramUrl: remote.instagramUrl || defaultCasaHuilo.instagramUrl,
    email: remote.email || defaultCasaHuilo.email,
    galleryEyebrow: remote.galleryEyebrow || defaultCasaHuilo.galleryEyebrow,
    galleryTitle: remote.galleryTitle || defaultCasaHuilo.galleryTitle,
    footerTagline: remote.footerTagline || defaultCasaHuilo.footerTagline,
  };
}

function renderApp(content) {
  const { photos, services, rooms } = content;
  const videos = content.videos || [];
  const totalCount = String(photos.length).padStart(2, "0");
  const galleryPageSize = 4;
  const galleryItems = [
    ...photos.map(
      (photo) => `
          <figure class="gallery-item">
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" loading="lazy" />
            <figcaption>${escapeHtml(photo.caption)}</figcaption>
          </figure>`
    ),
    ...videos.map((video) => {
      const mediaHtml = video.fileUrl
        ? `<video class="gallery-video-player" controls playsinline preload="metadata"${video.poster ? ` poster="${escapeHtml(video.poster)}"` : ""}>
            <source src="${escapeHtml(video.fileUrl)}"${video.mimeType ? ` type="${escapeHtml(video.mimeType)}"` : ""} />
            Tu navegador no soporta la reproducción de video.
          </video>`
        : `<div class="video-embed">
            <iframe
              src="${escapeHtml(video.embedUrl)}"
              title="${escapeHtml(video.title || "Video de Casa Huilo")}"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>`;
      return `
          <figure class="gallery-item gallery-video">
            ${mediaHtml}
            ${video.title ? `<figcaption>${escapeHtml(video.title)}</figcaption>` : ""}
          </figure>`;
    }),
  ];

  if (videos.length === 0) {
    galleryItems.push(`
        <div class="video-placeholder">
          <span class="video-icon" aria-hidden="true">▶</span>
          <strong>Videos de Casa Huilo</strong>
          <span>Espacio para agregar videos</span>
        </div>`);
  }

  const galleryPageCount = Math.ceil(galleryItems.length / galleryPageSize);

  const emailItem = content.email
    ? `
          <li>
            <span>
              <svg class="contact-icon email-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8" />
                <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
              </svg>
              Correo
            </span>
            <a class="contact-value" href="mailto:${escapeHtml(content.email)}">${escapeHtml(content.email)}</a>
          </li>`
    : "";

  document.querySelector("#app").innerHTML = `
  <header class="site-header">
    <a class="brand" href="#" aria-label="Casa Huilo, inicio">
      <img class="brand-logo" src="/logo-casa-huilo.jpg" alt="" />
      <span class="brand-name">casa huilo<span class="brand-dot">.</span></span>
    </a>
    <nav class="site-nav" aria-label="Navegación principal">
      <a href="#ubicacion">Ubicación</a>
      <a href="#habitaciones">Habitaciones</a>
      <a href="#contacto">Contacto</a>
    </nav>
  </header>

  <main class="page-shell">
    <section class="layout-grid" aria-label="Información de Casa Huilo">
      <div class="property-title">
        <p class="eyebrow">${escapeHtml(content.eyebrow)}</p>
        <h1>${escapeHtml(content.title)}</h1>
      </div>

      <section class="panel carousel-panel" aria-labelledby="photos-title">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">${escapeHtml(content.carouselEyebrow)}</p>
            <h2 id="photos-title">${escapeHtml(content.carouselTitle)}</h2>
          </div>
          <span class="reference-tag">Fotos del hostal</span>
        </div>
        <div class="carousel" role="group" aria-roledescription="carrusel" aria-label="Fotos de Casa Huilo">
          <img
            class="carousel-image"
            src="${escapeHtml(photos[0].src)}"
            alt="${escapeHtml(photos[0].alt)}"
          />
          <button class="carousel-control previous" type="button" aria-label="Foto anterior">‹</button>
          <button class="carousel-control next" type="button" aria-label="Foto siguiente">›</button>
        </div>
        <p class="carousel-caption" aria-live="polite">${escapeHtml(photos[0].caption)}</p>
        <div class="carousel-footer">
          <div class="carousel-dots" aria-label="Seleccionar foto">
            ${photos
              .map(
                (_, index) =>
                  `<button class="carousel-dot${index === 0 ? " is-active" : ""}" type="button" aria-label="Mostrar foto ${index + 1}" aria-pressed="${index === 0}" data-slide="${index}"></button>`
              )
              .join("")}
          </div>
          <span class="carousel-count" aria-live="polite">01 / ${totalCount}</span>
        </div>
      </section>

      <section class="panel location-panel" id="ubicacion" aria-labelledby="location-title">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">Encuéntranos</p>
            <h2 id="location-title">Ubicación</h2>
          </div>
          <span class="map-pin" aria-hidden="true">⌖</span>
        </div>
        <p class="panel-note">${escapeHtml(content.locationNote)}</p>
        <iframe
          class="map-frame"
          title="Mapa de Casa Huilo"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-72.00%2C-39.847%2C-71.96%2C-39.807&layer=mapnik&marker=-39.8270494%2C-71.9800103"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
        <div class="map-actions" aria-label="Abrir ubicación de Casa Huilo">
          <a
            class="map-action google-map-link"
            href="${escapeHtml(safeUrl(content.googleMapsUrl, defaultCasaHuilo.googleMapsUrl))}"
            target="_blank"
            rel="noreferrer"
          >Google Maps <span aria-hidden="true">↗</span></a>
          <a
            class="map-action waze-map-link"
            href="${escapeHtml(safeUrl(content.wazeUrl, defaultCasaHuilo.wazeUrl))}"
            target="_blank"
            rel="noreferrer"
          >Waze <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <div class="gallery-action">
        <a class="primary-link" href="#galeria">Ir a la galería <span aria-hidden="true">↓</span></a>
      </div>

      <section class="panel rooms-panel" id="habitaciones" aria-labelledby="rooms-title">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">Tu estadía</p>
            <h2 id="rooms-title">Habitaciones</h2>
          </div>
          <span class="panel-icon" aria-hidden="true">⌂</span>
        </div>
        <div class="room-tabs" role="tablist" aria-label="Servicios y habitaciones">
          <button class="room-tab" id="room-tab-services" type="button" role="tab" aria-selected="true" aria-controls="room-panel-services" tabindex="0">Servicios</button>
          ${rooms
            .map(
              (room, index) =>
                `<button class="room-tab" id="room-tab-${index + 1}" type="button" role="tab" aria-selected="false" aria-controls="room-panel-${index + 1}" tabindex="-1">${escapeHtml(room.tabLabel)}</button>`
            )
            .join("")}
        </div>
        <div class="room-tabpanel" id="room-panel-services" role="tabpanel" aria-labelledby="room-tab-services" tabindex="0">
          <p class="panel-note">${escapeHtml(content.servicesNote)}</p>
          <ul class="amenity-list">
            ${services.map((service) => `<li>${escapeHtml(service)}</li>`).join("")}
          </ul>
        </div>
        ${rooms
          .map(
            (room, index) => `
        <div class="room-tabpanel" id="room-panel-${index + 1}" role="tabpanel" aria-labelledby="room-tab-${index + 1}" tabindex="0" hidden>
          <h3 class="room-panel-title">${escapeHtml(room.title)}</h3>
          <p class="room-description">${escapeHtml(room.description)}</p>
          ${room.note ? `<p class="room-note">${escapeHtml(room.note)}</p>` : ""}
        </div>`
          )
          .join("")}
      </section>

      <section class="panel contact-panel" id="contacto" aria-labelledby="contact-title">
        <div class="panel-heading">
          <div>
            <p class="eyebrow">Estamos para ayudarte</p>
            <h2 id="contact-title">Contacto</h2>
          </div>
          <span class="panel-icon" aria-hidden="true">↗</span>
        </div>
        <p class="panel-note">${escapeHtml(content.contactNote)}</p>
        <ul class="info-list contact-list">
          <li>
            <span>
              <svg class="contact-icon whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M20.1 11.7a8.1 8.1 0 0 1-12 7l-4.2 1.1 1.1-4.1a8.1 8.1 0 1 1 15.1-4Z" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" />
                <path d="M9 8.2c.2-.4.4-.5.7-.5h.5c.2 0 .3.1.4.3l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.3-.1.5.6 1.2 1.5 2.1 2.7 2.7.2.1.4.1.5-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .3-.2 1.2-.8 1.6-.5.4-1.3.6-2.1.3-1.2-.4-2.6-1.1-3.9-2.4-1.2-1.2-2-2.6-2.3-3.7-.2-.8 0-1.5.4-1.9.3-.3.6-.4 1-.4Z" fill="currentColor" />
              </svg>
              WhatsApp
            </span>
            <a class="contact-value" href="${escapeHtml(safeUrl(content.whatsappLink, defaultCasaHuilo.whatsappLink))}" target="_blank" rel="noreferrer">${escapeHtml(content.whatsappNumber)}</a>
          </li>
          <li>
            <span>
              <svg class="contact-icon instagram-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" fill="none" stroke="currentColor" stroke-width="1.8" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8" />
                <circle cx="17.6" cy="6.8" r="1.1" fill="currentColor" />
              </svg>
              Instagram
            </span>
            <a class="contact-value" href="${escapeHtml(safeUrl(content.instagramUrl, defaultCasaHuilo.instagramUrl))}" target="_blank" rel="noreferrer">${escapeHtml(content.instagramHandle)}</a>
          </li>${emailItem}
        </ul>
      </section>
    </section>

    <section class="gallery-section" id="galeria" aria-labelledby="gallery-title">
      <div class="section-heading">
        <div>
          <p class="eyebrow">${escapeHtml(content.galleryEyebrow)}</p>
          <h2 id="gallery-title">${escapeHtml(content.galleryTitle)}</h2>
        </div>
        <span class="reference-tag">${videos.length > 0 ? "Fotos y videos del hostal" : "Fotos del hostal · videos por agregar"}</span>
      </div>
      <div class="gallery-grid">
        ${galleryItems.slice(0, galleryPageSize).join("")}
      </div>
      ${
        galleryPageCount > 1
          ? `<nav class="gallery-pagination" aria-label="Paginación de galería">
              <button class="gallery-page-button gallery-page-previous" type="button">Anterior</button>
              <span class="gallery-page-status" aria-live="polite" aria-atomic="true">Página 1 de ${galleryPageCount}</span>
              <button class="gallery-page-button gallery-page-next" type="button">Siguiente</button>
            </nav>`
          : ""
      }
    </section>
  </main>

  <a
    class="page-switch"
    href="/amulen.html"
    aria-label="Ir a Cafetería Amulén"
    title="Ir a Cafetería Amulén"
  >
    <img src="/logo-amulen.jpeg" alt="" />
  </a>

  <footer class="site-footer">
    <span>${escapeHtml(content.title)}</span>
    <span>${escapeHtml(content.footerTagline)}</span>
  </footer>
`;

if (galleryPageCount > 1) {
  const galleryGrid = document.querySelector(".gallery-grid");
  const pageStatus = document.querySelector(".gallery-page-status");
  const previousButton = document.querySelector(".gallery-page-previous");
  const nextButton = document.querySelector(".gallery-page-next");
  let currentGalleryPage = 0;

  function updateGalleryPage() {
    const start = currentGalleryPage * galleryPageSize;
    galleryGrid.innerHTML = galleryItems
      .slice(start, start + galleryPageSize)
      .join("");
    pageStatus.textContent = `Página ${currentGalleryPage + 1} de ${galleryPageCount}`;
    previousButton.disabled = currentGalleryPage === 0;
    nextButton.disabled = currentGalleryPage === galleryPageCount - 1;
  }

  previousButton.addEventListener("click", () => {
    currentGalleryPage -= 1;
    updateGalleryPage();
  });
  nextButton.addEventListener("click", () => {
    currentGalleryPage += 1;
    updateGalleryPage();
  });
  updateGalleryPage();
}

  initCarousel({
    container: document.querySelector(".carousel"),
    image: document.querySelector(".carousel-image"),
    caption: document.querySelector(".carousel-caption"),
    count: document.querySelector(".carousel-count"),
    prevButton: document.querySelector(".previous"),
    nextButton: document.querySelector(".next"),
    dots: [...document.querySelectorAll(".carousel-dot")],
    photos,
  });

  const roomTabs = [...document.querySelectorAll(".room-tab")];
  const roomPanels = [...document.querySelectorAll(".room-tabpanel")];

  function selectRoomTab(tab, moveFocus = false) {
    roomTabs.forEach((roomTab) => {
      const isSelected = roomTab === tab;
      roomTab.setAttribute("aria-selected", String(isSelected));
      roomTab.tabIndex = isSelected ? 0 : -1;
    });

    roomPanels.forEach((panel) => {
      panel.hidden = panel.id !== tab.getAttribute("aria-controls");
    });

    if (moveFocus) {
      tab.focus();
    }
  }

  roomTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectRoomTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex;
      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % roomTabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + roomTabs.length) % roomTabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = roomTabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      selectRoomTab(roomTabs[nextIndex], true);
    });
  });
}

async function init() {
  const cached = getCachedSingleton("casaHuilo");
  let lastRenderedSignature = "";

  if (cached) {
    lastRenderedSignature = JSON.stringify(cached);
    renderApp(mergeCasaHuiloContent(cached));
  }

  const remote = await fetchSingleton("casaHuilo");
  const remoteSignature = remote ? JSON.stringify(remote) : "";

  if (!cached || (remote && remoteSignature !== lastRenderedSignature)) {
    renderApp(mergeCasaHuiloContent(remote));
  }
}

init();
