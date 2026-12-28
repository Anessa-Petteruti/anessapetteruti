// Apply the saved palette before the stylesheet paints the page.
(() => {
  const root = document.documentElement;
  try {
    if (localStorage.getItem("theme") === "light") root.dataset.theme = "light";
  } catch {
    // Storage may be disabled. The toggle still works on this page.
  }

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    button.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
    button.hidden = false;
    button.addEventListener("click", () => {
      const dark = root.dataset.theme !== "dark";
      root.dataset.theme = dark ? "dark" : "light";
      button.setAttribute("aria-pressed", String(dark));
      try {
        localStorage.setItem("theme", root.dataset.theme);
      } catch {
        // Keep the current selection in memory only.
      }
    });
  });
})();
