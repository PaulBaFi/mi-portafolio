function initializeProjectFilters() {
  const sections = document.querySelectorAll("[data-projects-section]");

  sections.forEach((section) => {
    if (section.dataset.initialized === "true") return;

    section.dataset.initialized = "true";

    const filters = section.querySelectorAll("[data-project-filter]");

    const cards = section.querySelectorAll("[data-project-card]");

    const counter = section.querySelector("[data-project-count]");

    filters.forEach((filter) => {
      filter.addEventListener("click", () => {
        const category = filter.dataset.projectFilter;
        let visibleProjects = 0;

        filters.forEach((button) => {
          button.setAttribute("aria-pressed", String(button === filter));
        });

        cards.forEach((card) => {
          const isVisible =
            category === "all" || card.dataset.category === category;

          card.hidden = !isVisible;

          if (isVisible) visibleProjects++;
        });

        if (counter) {
          counter.textContent = `${visibleProjects} ${
            visibleProjects === 1 ? "proyecto" : "proyectos"
          }`;
        }
      });
    });
  });
}

initializeProjectFilters();

document.addEventListener("astro:page-load", initializeProjectFilters);
