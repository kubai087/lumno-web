/*
 * The theme choices, in the top bar, its phone menu and the footer
 * (theme-items.tsx). settings-select-runtime.ts opens and closes the menus;
 * this marks the current choice in all of them and applies a new one through
 * window.__lumnoTheme (ThemeInit.astro).
 */
import { THEME_EVENT, THEME_SOON_EVENT } from "../lib/theme";
import type { ThemeChoice } from "../lib/theme-copy";

declare global {
  interface Window {
    __lumnoTheme?: { get: () => ThemeChoice; set: (choice: ThemeChoice) => void };
  }
}

const options = Array.from(document.querySelectorAll<HTMLElement>("[data-theme-choice]"));
const triggers = ["top-nav-theme-toggle", "footer-theme-toggle"]
  .map((id) => document.getElementById(id))
  .filter((trigger) => trigger !== null)
  .map((trigger) => ({ trigger, name: trigger.getAttribute("aria-label") }));

const mark = () => {
  const choice = window.__lumnoTheme?.get() ?? "system";
  options.forEach((option) => {
    const selected = option.dataset.themeChoice === choice;
    option.dataset.selected = String(selected);
    option.setAttribute("role", "menuitemradio");
    option.setAttribute("aria-checked", String(selected));
  });
  const label = options.find((option) => option.dataset.themeChoice === choice)?.textContent?.trim();
  if (!label) return;
  triggers.forEach(({ trigger, name }) => {
    trigger.setAttribute("aria-label", `${name}: ${label}`);
    trigger.querySelectorAll("[data-theme-label]").forEach((text) => (text.textContent = label));
  });
};

options.forEach((option) => {
  option.addEventListener("click", () => {
    window.__lumnoTheme?.set(option.dataset.themeChoice as ThemeChoice);
    mark();
  });
});
// The choice can also come from another tab.
document.addEventListener(THEME_EVENT, mark);
mark();

const soon = () => document.dispatchEvent(new Event(THEME_SOON_EVENT));
[...triggers.map(({ trigger }) => trigger), ...options].forEach((control) => {
  ["pointerenter", "pointerdown", "focus"].forEach((type) => control.addEventListener(type, soon, { once: true }));
});
