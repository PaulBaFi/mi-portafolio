function initializeTechnologyFilters() {
  const sections = document.querySelectorAll("[data-technologies-section]");

  sections.forEach((section) => {
    if (section.dataset.initialized === "true") return;

    const grid = section.querySelector("[data-honeycomb-grid]");

    if (!grid) return;

    section.dataset.initialized = "true";

    const cards = Array.from(grid.querySelectorAll("[data-technology-card]"));

    const filters = section.querySelectorAll("[data-technology-filter]");

    const counter = section.querySelector("[data-technology-count]");

    let activeCategory = "all";
    let previousWidth = 0;

    function renderHoneycomb() {
      const visibleCards = cards.filter(
        (card) =>
          activeCategory === "all" || card.dataset.category === activeCategory,
      );

      const styles = getComputedStyle(grid);

      const hexSize = parseFloat(styles.getPropertyValue("--hex-size"));

      const hexGap = parseFloat(styles.getPropertyValue("--hex-gap"));

      const availableWidth = grid.clientWidth;

      const columns = Math.max(
        1,
        Math.floor((availableWidth + hexGap) / (hexSize + hexGap)),
      );

      const fragment = document.createDocumentFragment();

      let offset = 0;
      let rowIndex = 0;

      while (offset < visibleCards.length) {
        const row = document.createElement("div");

        row.className = "hex-row";

        const rowCapacity =
          rowIndex % 2 === 0 ? Math.max(1, columns - 1) : columns;

        const rowCards = visibleCards.slice(offset, offset + rowCapacity);

        rowCards.forEach((card) => {
          row.appendChild(card);
        });

        fragment.appendChild(row);

        offset += rowCards.length;
        rowIndex++;
      }

      grid.replaceChildren(fragment);
      grid.dataset.ready = "true";

      if (counter) {
        counter.textContent = `${visibleCards.length} ${
          visibleCards.length === 1 ? "herramienta" : "herramientas"
        }`;
      }
    }

    filters.forEach((filter) => {
      filter.addEventListener("click", () => {
        activeCategory = filter.dataset.technologyFilter || "all";

        filters.forEach((button) => {
          button.setAttribute("aria-pressed", String(button === filter));
        });

        renderHoneycomb();
      });
    });

    const observer = new ResizeObserver((entries) => {
      const width = entries[0].contentRect.width;

      if (Math.abs(width - previousWidth) < 1) return;

      previousWidth = width;

      renderHoneycomb();
    });

    observer.observe(grid);

    document.addEventListener(
      "astro:before-swap",
      () => observer.disconnect(),
      { once: true },
    );

    renderHoneycomb();
  });
}

initializeTechnologyFilters();

document.addEventListener("astro:page-load", initializeTechnologyFilters);
