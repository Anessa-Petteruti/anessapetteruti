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

// Preview on press, then follow the link once on release.
const shortcuts = new Map();
for (const link of links) {
  const key = link.querySelector("sup")?.textContent.trim();
  if (!key) continue;
  shortcuts.set(key, link);
  link.setAttribute("aria-keyshortcuts", key);
}

let heldLink;

function clearShortcut() {
  heldLink?.classList.remove("shortcut-held");
  heldLink = null;
}

function canNavigate(event) {
  return !event.defaultPrevented && !event.isComposing &&
    !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey &&
    !event.target.isContentEditable &&
    !event.target.closest("input, textarea, select, [role='textbox']");
}

document.addEventListener("keydown", (event) => {
  if (event.repeat) return;
  clearShortcut();
  const link = shortcuts.get(event.key);
  if (!link || !canNavigate(event)) return;
  event.preventDefault();
  heldLink = link;
  link.classList.add("shortcut-held");
});

document.addEventListener("keyup", (event) => {
  if (!heldLink || shortcuts.get(event.key) !== heldLink) return;
  const link = heldLink;
  clearShortcut();
  if (canNavigate(event)) link.click();
});

window.addEventListener("blur", clearShortcut);
document.addEventListener("visibilitychange", clearShortcut);
