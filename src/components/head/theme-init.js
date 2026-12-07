(() => {
  let theme = "system";

  try {
    theme = localStorage.getItem("theme") || "system";
  } catch {}

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const isDark = theme === "dark" || (theme === "system" && prefersDark);

  document.documentElement.classList.toggle("dark", isDark);
})();
