(() => {
  "use strict";

  const opening = document.getElementById("opening");
  const enterButton = document.getElementById("enterButton");
  const site = document.getElementById("conteudo");
  const video = document.getElementById("memoryVideo");
  const progress = document.getElementById("readingProgress");
  const poem = document.getElementById("poemFlow");

  if (!opening || !enterButton || !site) return;

  let opened = false;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function enterExperience() {
    if (opened) return;
    opened = true;

    opening.classList.add("is-leaving");
    site.classList.add("is-visible");
    site.removeAttribute("aria-hidden");
    site.inert = false;

    // O player só é carregado depois do toque no lírio, evitando tráfego na capa.
    if (video && video.dataset.src && !video.src) {
      video.src = video.dataset.src;
      video.loading = "eager";
    }

    const finish = () => {
      opening.hidden = true;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      updateProgress();
    };

    if (reduceMotion) finish();
    else window.setTimeout(finish, 760);
  }

  enterButton.addEventListener("click", enterExperience, { passive: true });

  let ticking = false;
  function updateProgress() {
    if (!progress || !poem) return;
    const rect = poem.getBoundingClientRect();
    const total = poem.offsetHeight;
    const viewport = window.innerHeight;
    const travelled = Math.min(total, Math.max(0, viewport - rect.top));
    const ratio = total > viewport ? travelled / total : (rect.top < viewport ? 1 : 0);
    progress.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
  }

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateProgress();
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });

  // Galeria estática: fotos adicionadas à pasta e ao gallery.js ficam no site.
  const items = Array.isArray(window.LIRIOS_GALLERY) ? window.LIRIOS_GALLERY : [];
  const gallerySection = document.getElementById("galeria");
  const galleryGrid = document.getElementById("galleryGrid");

  if (gallerySection && galleryGrid && items.length) {
    const fragment = document.createDocumentFragment();
    items.slice(0, 12).forEach((item) => {
      if (!item || typeof item.src !== "string" || !item.src.trim()) return;
      const figure = document.createElement("figure");
      figure.className = "gallery-card";
      const image = document.createElement("img");
      image.src = item.src;
      image.alt = typeof item.alt === "string" ? item.alt : "Lembrança";
      image.loading = "lazy";
      image.decoding = "async";
      figure.appendChild(image);

      if (typeof item.caption === "string" && item.caption.trim()) {
        const caption = document.createElement("figcaption");
        caption.textContent = item.caption;
        figure.appendChild(caption);
      }
      fragment.appendChild(figure);
    });

    if (fragment.childNodes.length) {
      galleryGrid.appendChild(fragment);
      gallerySection.hidden = false;
    }
  }
})();
