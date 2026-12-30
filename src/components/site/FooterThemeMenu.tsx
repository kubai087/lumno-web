import { THEME_COPY } from "../../lib/theme-copy";
import type { SupportedLocale } from "../../lib/locales";
import { SettingsSelect } from "../extension-settings/SettingsKit";
import { getThemeItems } from "./theme-items";

/**
 * The footer's theme switch, opening upwards beside the language one. Every
 * page is static, so it renders on "system"; scripts/theme-menu.ts marks the
 * reader's choice.
 */
export default function FooterThemeMenu({ locale }: { locale: SupportedLocale }) {
  const copy = THEME_COPY[locale];
  return (
    <SettingsSelect
      className="site-footer__theme"
      id="footer-theme-toggle"
      menuId="footer-theme-menu"
      menuRole="menu"
      optionRole="menuitemradio"
      menuPlacement="above"
      triggerVariant="ghost"
      triggerIconClass="ri-arrow-up-s-line"
      triggerLabel={<span data-theme-label>{copy.system}</span>}
      label={copy.label}
      defaultValue="system"
      showSelected={false}
      restoreFocusOnEscape
      items={getThemeItems(locale).map((item) => ({ ...item, iconClass: undefined }))}
    />
  );
}
