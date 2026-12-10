function initializeHeroAnimation() {
  const button = document.querySelector("#inicio [data-whatsapp-animation]");

  if (!button || button.dataset.initialized === "true") return;

  button.dataset.initialized = "true";

  const observer = new IntersectionObserver(
    ([entry]) => {
      button.classList.toggle("is-visible", entry.isIntersecting);
    },
    {
      threshold: 0.9,
    },
  );

  observer.observe(button);

  document.addEventListener(
    "astro:before-swap",
    () => {
      observer.disconnect();
      delete button.dataset.initialized;
    },
    { once: true },
  );
}

initializeHeroAnimation();

document.addEventListener("astro:page-load", initializeHeroAnimation);
