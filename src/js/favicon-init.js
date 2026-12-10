const root = document.documentElement;

const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function updateFavicon() {
  const favicon = document.getElementById("favicon");

  if (!favicon) return;

  const theme = root.getAttribute("data-theme");

  const isDark = theme
    ? theme === "dark"
    : root.classList.contains("dark") ||
      (!root.classList.contains("light") && systemTheme.matches);

  const href = isDark ? "/favicon-dark.svg" : "/favicon.svg";

  if (favicon.getAttribute("href") !== href) {
    favicon.setAttribute("href", href);
  }
}

const observer = new MutationObserver(updateFavicon);

observer.observe(root, {
  attributes: true,
  attributeFilter: ["class", "data-theme"],
});

systemTheme.addEventListener("change", updateFavicon);

document.addEventListener("astro:page-load", updateFavicon);

updateFavicon();
