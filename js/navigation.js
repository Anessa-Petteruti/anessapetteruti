// Tab and Enter work natively. Arrow keys also move between navigation links.
const links = [...document.querySelectorAll("nav a")];

links.forEach((link, index) => {
  link.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const horizontal = getComputedStyle(link.parentElement).display === "grid";
    const arrows = horizontal ? { ArrowLeft: -1, ArrowRight: 1 } : { ArrowUp: -1, ArrowDown: 1 };
    const direction = arrows[event.key];
    if (!direction) return;
    event.preventDefault();
    links[(index + direction + links.length) % links.length].focus();
  });
});
