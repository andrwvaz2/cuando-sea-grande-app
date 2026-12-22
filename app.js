/* Interacciones ligeras y efectos suaves de scroll para Cuando sea grande */
(function () {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Selector de capturas reales en el hero (solo responde a acción del usuario)
  const previewImage = document.getElementById("preview-image");
  const previewCaption = document.getElementById("preview-caption");
  const stepButtons = document.querySelectorAll(".step-btn");

  if (previewImage && previewCaption && stepButtons.length) {
    stepButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.dataset.src;
        const alt = btn.dataset.alt || "";
        const caption = btn.dataset.caption || "";

        if (src) {
          previewImage.src = src;
          previewImage.alt = alt;
        }
        previewCaption.textContent = caption;

        stepButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      });
    });
  }

  // 2. Pestañas de instalación por dispositivo (con soporte de teclado)
  const tabList = document.querySelector(".tab-list");
  const tabs = tabList ? Array.from(tabList.querySelectorAll('[role="tab"]')) : [];

  function activateTab(targetTab) {
    tabs.forEach((tab) => {
      const selected = tab === targetTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panelId = tab.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;
      if (panel) {
        panel.hidden = !selected;
      }
    });
  }

  if (tabs.length) {
    const ua = navigator.userAgent || "";
    if (/Android/i.test(ua)) {
      const androidTab = document.getElementById("tab-android");
      if (androidTab) activateTab(androidTab);
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = tabs.length - 1;

        if (nextIndex !== null) {
          event.preventDefault();
          activateTab(tabs[nextIndex]);
          tabs[nextIndex].focus();
        }
      });
    });
  }

  // 3. Menú móvil accesible
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
      );
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Abrir menú de navegación");
      });
    });
  }

  // Si el usuario prefiere movimiento reducido, todos los efectos de scroll quedan apagados
  if (prefersReducedMotion) {
    return;
  }

  document.documentElement.classList.add("has-motion");

  // 4. Revelado suave por sección (una sola vez, sin repetir)
  const revealTargets = Array.from(
    document.querySelectorAll("main > section:not(#inicio), footer.site-footer")
  );

  if (revealTargets.length && "IntersectionObserver" in window) {
    revealTargets.forEach((el) => el.classList.add("reveal"));

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  // 5. Latido único del corazón de la dedicatoria al hacerse visible
  const dedicationHeart = document.querySelector(".dedication-heart");
  if (dedicationHeart && "IntersectionObserver" in window) {
    const heartObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            dedicationHeart.classList.add("is-pulsed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    heartObserver.observe(dedicationHeart);
  }

  // 6. Crayón verde que sube como regla de estatura hasta la marca de la mano (y=158)
  //    + paralaje muy sutil en el fondo punteado de papel crema
  const heroLogoImg = document.querySelector(".hero-logo");
  const heroSection = document.getElementById("inicio");
  let crayonClipRect = null;

  const CRAYON_BOTTOM = 470;
  const CRAYON_START_Y = 330; // ~43% lleno al inicio, nunca vacío
  const CRAYON_HAND_MARK_Y = 154; // coincide con la marca de estatura de la mano (y=158)

  function updateScrollEffects() {
    const scrollY = window.scrollY || window.pageYOffset || 0;

    // Paralaje ligero: el fondo punteado se mueve ligeramente más lento que el contenido
    document.body.style.setProperty("--bg-parallax", `${Math.round(scrollY * 0.24)}px`);

    // Progreso de llenado del crayón al recorrer el hero (completa antes de que el logo toque el encabezado)
    if (crayonClipRect) {
      const heroRange = 130;
      const progress = Math.max(0, Math.min(1, scrollY / heroRange));
      const topY = CRAYON_START_Y - (CRAYON_START_Y - CRAYON_HAND_MARK_Y) * progress;
      crayonClipRect.setAttribute("y", topY.toFixed(1));
      crayonClipRect.setAttribute("height", (CRAYON_BOTTOM - topY).toFixed(1));
    }
  }

  let scrollTicking = false;
  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        updateScrollEffects();
        scrollTicking = false;
      });
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  updateScrollEffects();

  // Inyecta el SVG oficial del logotipo en línea para animar únicamente el relleno del crayón
  if (heroLogoImg && heroLogoImg.tagName === "IMG" && window.fetch && window.DOMParser) {
    const logoSrc = heroLogoImg.getAttribute("src");
    if (logoSrc) {
      fetch(logoSrc)
        .then((res) => (res.ok ? res.text() : null))
        .then((svgText) => {
          if (!svgText) return;
          const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
          const svg = doc.querySelector("svg");
          if (!svg || doc.querySelector("parsererror")) return;

          const SVG_NS = "http://www.w3.org/2000/svg";
          // Localiza el cuerpo verde del crayón (#a3d998 más largo, y hasta ~462)
          const greenPaths = Array.from(svg.querySelectorAll('path[fill="#a3d998"]'));
          const bodyFill = greenPaths.find((p) => (p.getAttribute("d") || "").includes("462"));
          const bodyHatch = bodyFill ? bodyFill.nextElementSibling : null;

          if (bodyFill && bodyHatch && bodyHatch.tagName.toLowerCase() === "g") {
            const clipPath = document.createElementNS(SVG_NS, "clipPath");
            clipPath.setAttribute("id", "crayon-measure-clip");
            const rect = document.createElementNS(SVG_NS, "rect");
            rect.setAttribute("x", "300");
            rect.setAttribute("y", String(CRAYON_START_Y));
            rect.setAttribute("width", "160");
            rect.setAttribute("height", String(CRAYON_BOTTOM - CRAYON_START_Y));
            clipPath.appendChild(rect);
            svg.insertBefore(clipPath, bodyFill);

            // Base muy suave para que la parte superior del crayón conserve su silueta de papel
            const ghost = bodyFill.cloneNode(false);
            ghost.setAttribute("fill", "#eef5e8");
            svg.insertBefore(ghost, bodyFill);

            const fillGroup = document.createElementNS(SVG_NS, "g");
            fillGroup.setAttribute("clip-path", "url(#crayon-measure-clip)");
            svg.insertBefore(fillGroup, bodyFill);
            fillGroup.appendChild(bodyFill);
            fillGroup.appendChild(bodyHatch);

            crayonClipRect = rect;
          }

          svg.setAttribute("class", "hero-logo");
          svg.removeAttribute("width");
          svg.removeAttribute("height");
          heroLogoImg.replaceWith(svg);
          updateScrollEffects();
        })
        .catch(() => {
          // Si falla la carga, se conserva el <img> original intacto
        });
    }
  }
})();
