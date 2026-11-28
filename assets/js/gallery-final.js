(() => {
  "use strict";

  const findGallery = () => {
    let root = document.querySelector("#galeria, #gallery, .gallery-section, [data-gallery]");
    if (root) return root;

    return [...document.querySelectorAll("section, main, div")].find(el =>
      /nossas lembranças/i.test(el.innerText || "") && el.querySelector("img")
    ) || null;
  };

  const root = findGallery();
  if (!root) {
    console.warn("Galeria: seção não localizada; acabamento não aplicado.");
    return;
  }

  root.classList.add("lirios-gallery-final");

  function enhance() {
    const images = [...root.querySelectorAll("img")];
    const cards = new Set();

    images.forEach(img => {
      let node = img;
      let card = null;

      while (node && node.parentElement) {
        const parent = node.parentElement;
        const imageChildren = [...parent.children].filter(child =>
          child.matches("img") || child.querySelector("img")
        );

        if (imageChildren.length >= 2) {
          card = node;
          const track = parent;
          track.classList.add("lirios-final-track");
          if (track.parentElement && track.parentElement !== root) {
            track.parentElement.classList.add("lirios-final-viewport");
          }
          break;
        }

        if (parent === root) break;
        node = parent;
      }

      if (!card) {
        card = img.closest("figure, article, .gallery-card, .carousel-card, .gallery-slide, [data-gallery-card]");
      }

      if (card && card !== root) cards.add(card);
    });

    cards.forEach(card => {
      card.classList.add("lirios-final-card");

      card.querySelectorAll("img").forEach(img =>
        img.classList.add("lirios-final-image")
      );

      card.querySelectorAll('figcaption, [class*="caption"], [data-caption]').forEach(caption =>
        caption.classList.add("lirios-final-caption")
      );

      card.querySelectorAll('[class*="counter"], [class*="slide-number"], [class*="photo-number"]').forEach(el =>
        el.classList.add("lirios-card-counter")
      );
    });

    // Remove somente os pequenos rótulos numéricos do carrossel.
    root.querySelectorAll("*").forEach(el => {
      if (el === root || el.querySelector("img, button, a")) return;

      const clean = (el.textContent || "")
        .replace(/[✧✦☆★♡♥⋆]/gu, "")
        .replace(/\s+/g, " ")
        .trim();

      if (/^\d{1,2}(?:\s*[—–-]\s*\d{1,2})?$/.test(clean)) {
        el.classList.add("lirios-card-counter");
      }

      try {
        const before = getComputedStyle(el, "::before").content || "";
        if (/^["']?\d{1,2}\s/.test(before)) {
          el.classList.add("lirios-card-counter");
        }
      } catch (_) {}
    });

    // Mantém as setas, mas harmoniza o acabamento.
    root.querySelectorAll("button, a").forEach(control => {
      const label = [
        control.getAttribute("aria-label"),
        control.getAttribute("title"),
        control.className
      ].join(" ").toLowerCase();

      if (/prev|next|anterior|próxim|proxim|arrow|seta/.test(label)) {
        control.classList.add("lirios-final-control");
      }
    });

    // Textos mais curtos, sem mudar o sentido da seção.
    root.querySelectorAll("p").forEach(p => {
      const t = (p.textContent || "").trim();

      if (/alguns instantes merecem ser guardados com delicadeza/i.test(t)) {
        p.textContent = "Pequenos momentos que ainda guardo.";
      }

      if (/deslize para conhecer cada lembrança/i.test(t)) {
        p.textContent = "Deslize para recordar.";
      }
    });
  }

  enhance();

  const observer = new MutationObserver(() => enhance());
  observer.observe(root, { childList: true, subtree: true });

  window.setTimeout(() => observer.disconnect(), 5000);
  window.addEventListener("load", enhance, { once: true });
})();
