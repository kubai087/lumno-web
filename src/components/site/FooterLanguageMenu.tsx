import { SettingsSelect } from "../extension-settings/SettingsKit";

interface Props {
  label: string;
  languages: Array<{ code: string; label: string; href: string; current: boolean }>;
}

/**
 * The footer's language switch, opening upwards. Rendered without a client directive, so
 * settings-select-runtime.ts drives it; the options are plain links to each language's page.
 */
export default function FooterLanguageMenu({ label, languages }: Props) {
  const current = languages.find((language) => language.current) ?? languages[0];
  return (
    <SettingsSelect
      className="site-footer__languages"
      id="footer-language-toggle"
      menuId="footer-language-menu"
      menuRole="menu"
      optionRole="menuitemradio"
      menuPlacement="above"
      triggerVariant="ghost"
      triggerIconClass="ri-arrow-up-s-line"
      triggerLabel={
        <>
          <i className="ri-global-line" aria-hidden="true" />
          {current.label}
        </>
      }
      label={`${label}: ${current.label}`}
      defaultValue={current.code}
      restoreFocusOnEscape
      items={languages.map((language) => ({
        value: language.code,
        label: language.label,
        href: language.href,
        dataAttributes: { "lang-value": language.code },
      }))}
    />
  );
}
