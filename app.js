/* Interacciones ligeras para la página de Cuando sea grande */
(function () {
  "use strict";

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
    // Detección discreta de plataforma inicial (solo Android -> abre pestaña Android)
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
})();
