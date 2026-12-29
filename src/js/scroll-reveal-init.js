const revealSelector = "[data-reveal]";

function initializeScrollReveal() {
  const elements = document.querySelectorAll(revealSelector);

  if (!elements.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-revealed"));
    document.documentElement.classList.remove("has-scroll-reveal");
    return;
  }

  document.documentElement.classList.add("has-scroll-reveal");

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-revealed");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -48px 0px",
    },
  );

  elements.forEach((element) => observer.observe(element));

  document.addEventListener(
    "astro:before-swap",
    () => observer.disconnect(),
    { once: true },
  );
}

initializeScrollReveal();
document.addEventListener("astro:page-load", initializeScrollReveal);
