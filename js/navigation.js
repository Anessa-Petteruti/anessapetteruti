// Tab and Enter work natively. Arrow keys also move between piano keys.
const keys = [...document.querySelectorAll("nav a")];

keys.forEach((link, index) => {
  link.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const horizontal = getComputedStyle(link.parentElement).display === "grid";
    const arrows = horizontal ? { ArrowLeft: -1, ArrowRight: 1 } : { ArrowUp: -1, ArrowDown: 1 };
    const direction = arrows[event.key];
    if (!direction) return;
    event.preventDefault();
    keys[(index + direction + keys.length) % keys.length].focus();
  });
});
