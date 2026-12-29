// CSS follows the device unless the visitor has chosen a palette.
(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch {
    // The toggle still works without storage.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : system.matches;
    const sync = () => button.setAttribute("aria-pressed", String(isDark()));

    sync();
    button.hidden = false;
    system.addEventListener("change", sync);
    button.addEventListener("click", () => {
      root.dataset.theme = isDark() ? "light" : "dark";
      sync();
      try {
        localStorage.setItem("theme", root.dataset.theme);
      } catch {
        // Keep the current selection in memory only.
      }
    });
  });
})();
