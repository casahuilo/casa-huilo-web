export function initCarousel({
  container,
  image,
  caption,
  count,
  prevButton,
  nextButton,
  dots,
  photos,
}) {
  if (!container || !image || !photos || photos.length === 0) return;

  let currentPhoto = 0;

  function showPhoto(index) {
    currentPhoto = (index + photos.length) % photos.length;
    const item = photos[currentPhoto];

    image.src = item.src;
    image.alt = item.alt;
    if (caption) {
      caption.textContent = item.caption;
    }
    if (count) {
      count.textContent = `${String(currentPhoto + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
    }

    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === currentPhoto;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-pressed", String(isActive));
    });
  }

  prevButton?.addEventListener("click", () => showPhoto(currentPhoto - 1));
  nextButton?.addEventListener("click", () => showPhoto(currentPhoto + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => showPhoto(Number(dot.dataset.slide)));
  });

  // Soporte táctil (swipe horizontal en celular)
  let startX = 0;
  let startY = 0;

  container.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) return;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    },
    { passive: true }
  );

  container.addEventListener(
    "touchend",
    (event) => {
      if (event.changedTouches.length !== 1) return;
      const dx = event.changedTouches[0].clientX - startX;
      const dy = event.changedTouches[0].clientY - startY;

      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
        showPhoto(dx < 0 ? currentPhoto + 1 : currentPhoto - 1);
      }
    },
    { passive: true }
  );
}
