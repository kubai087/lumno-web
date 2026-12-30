import { THEME_COPY } from "../../lib/theme-copy";
import type { SupportedLocale } from "../../lib/locales";
import { SettingsSelect } from "../extension-settings/SettingsKit";
import { getThemeItems } from "./theme-items";

/**
 * The top bar's theme switch, beside the language one. Its button shows the
 * theme on screen: both icons are rendered and CSS keeps one, so it is right
 * from the first paint. On phones the choices are in the bar's own menu.
 */
export default function HeaderThemeMenu({ locale }: { locale: SupportedLocale }) {
  return (
    <SettingsSelect
      className="top-nav-theme"
      id="top-nav-theme-toggle"
      menuId="top-nav-theme-menu"
      menuRole="menu"
      optionRole="menuitemradio"
      triggerMode="icon"
      triggerIcon={
        <>
          <i className="ri-sun-line" aria-hidden="true" />
          <i className="ri-moon-line" aria-hidden="true" />
        </>
      }
      label={THEME_COPY[locale].label}
      defaultValue="system"
      showSelected={false}
      restoreFocusOnEscape
      items={getThemeItems(locale)}
    />
  );
}
