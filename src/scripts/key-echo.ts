/*
 * A key pressed on the visitor's keyboard lights the same key wherever the page
 * shows it, so a shortcut can be tried while reading about it.
 */
const KEYCAPS = ".home-keys kbd, .home-kbd";
const NAMES: Record<string, string> = {
  Meta: "⌘",
  Control: "Ctrl",
  Escape: "Esc",
  ArrowUp: "↑",
  ArrowDown: "↓",
  ArrowLeft: "←",
  ArrowRight: "→",
};
const MAC_NAMES: Record<string, string> = { ...NAMES, Control: "⌃", Shift: "⇧", Alt: "⌥", Enter: "↩" };

const mac = document.documentElement.dataset.platform === "mac";
const held = new Set<string>();

// Letters and digits by their place on the keyboard: with ⌥ held a letter types another character.
const nameOf = ({ code, key }: KeyboardEvent) =>
  /^(?:Key|Digit)(.)$/.exec(code)?.[1] ?? (mac ? MAC_NAMES : NAMES)[key] ?? key;

const show = () => {
  document.querySelectorAll<HTMLElement>(KEYCAPS).forEach((keycap) => {
    const label = keycap.querySelector(mac ? "[data-key-mac]" : "[data-key-other]") ?? keycap;
    keycap.toggleAttribute("data-held", held.has(label.textContent?.replace("\uFE0E", "").trim() ?? ""));
  });
};

const release = () => {
  if (!held.size) return;
  held.clear();
  show();
};

document.addEventListener("keydown", (event) => {
  const name = nameOf(event);
  if (event.repeat || event.isComposing || held.has(name)) return;
  held.add(name);
  show();
});
document.addEventListener("keyup", (event) => {
  // macOS doesn't report the letting go of keys pressed together with ⌘.
  if (event.key === "Meta") return release();
  if (held.delete(nameOf(event))) show();
});
window.addEventListener("blur", release);
