import { THEME_COPY, type ThemeChoice } from "../../lib/theme-copy";
import type { SupportedLocale } from "../../lib/locales";
import type { SettingsSelectItem } from "../extension-settings/SettingsKit";

const ICONS: Record<ThemeChoice, string> = {
  system: "ri-computer-line",
  light: "ri-sun-line",
  dark: "ri-moon-line",
};

/**
 * The three theme choices as menu rows, for every menu that offers them.
 * scripts/theme-menu.ts marks the current one and applies a new one.
 */
export function getThemeItems(locale: SupportedLocale): SettingsSelectItem<ThemeChoice>[] {
  const copy = THEME_COPY[locale];
  return (["system", "light", "dark"] as const).map((choice) => ({
    value: choice,
    label: copy[choice],
    iconClass: ICONS[choice],
    meta: <i className="ri-check-line" aria-hidden="true" />,
    dataAttributes: { "theme-choice": choice },
  }));
}
