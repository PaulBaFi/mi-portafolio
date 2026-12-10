function initializeNavbar() {
  const navbar = document.querySelector("[data-navbar]");

  if (!navbar || navbar.dataset.initialized === "true") return;

  const toggle = navbar.querySelector("[data-menu-toggle]");
  const menu = navbar.querySelector("[data-mobile-menu]");
  const label = navbar.querySelector("[data-menu-label]");
  const links = navbar.querySelectorAll("[data-menu-link]");

  if (!toggle || !menu || !label) return;

  navbar.dataset.initialized = "true";

  const controller = new AbortController();
  const { signal } = controller;

  const desktop = window.matchMedia("(min-width: 640px)");

  let isOpen = false;
  let previousOverflow = "";

  function setMenuState(open, restoreFocus = false) {
    if (isOpen === open) return;

    isOpen = open;

    toggle.setAttribute("aria-expanded", String(open));

    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    menu.inert = !open;

    label.textContent = open ? "Cerrar" : "Menú";

    if (open) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = previousOverflow;

      if (restoreFocus) {
        toggle.focus();
      }
    }
  }

  // Abrir y cerrar
  toggle.addEventListener("click", () => setMenuState(!isOpen), { signal });

  // Cerrar al seleccionar una sección
  links.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false, true), { signal });
  });

  // Cerrar con Escape
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && isOpen) {
        setMenuState(false, true);
      }
    },
    { signal },
  );

  // Cerrar al cambiar a escritorio
  desktop.addEventListener(
    "change",
    (event) => {
      if (event.matches) {
        setMenuState(false);
      }
    },
    { signal },
  );

  // Limpieza para transiciones de Astro
  document.addEventListener(
    "astro:before-swap",
    () => {
      setMenuState(false);
      controller.abort();
      delete navbar.dataset.initialized;
    },
    { once: true, signal },
  );
}

initializeNavbar();

document.addEventListener("astro:page-load", initializeNavbar);
