import { useId } from "react";
import {
  SettingsButton,
  SettingsSelect,
  type SettingsSelectItem,
} from "../extension-settings/SettingsKit";
import type { CommunityPanel } from "../../lib/community-panel";
import { communityTriggerAttributes } from "../home/CommunityPanel";
import "./home-nav-ghost-links.css";
import type { SupportedLocale } from "../../lib/locales";
import { THEME_COPY } from "../../lib/theme-copy";
import { getThemeItems } from "../site/theme-items";

/*
 * Rendered to static HTML (no hydration): the phone menu runs on
 * src/scripts/settings-select-runtime.ts, the community entry opens the
 * community panel through src/scripts/community-panel.ts, and SiteHeader's
 * script shows the entries marked data-nav-primary-only once the bar becomes
 * the glass pill.
 */

const NEW_TAB_MARK = <i className="ri-external-link-line" aria-hidden="true" />;

type NavGhostLinkValue = "community" | "release" | "help" | "contact";

/** One of the author's profiles in the contact entry. */
export type NavContactItem = { value: string; label: string; href: string; iconClass?: string; iconSvg?: string; analyticsEvent: string };

type NavGhostLink = {
  value: NavGhostLinkValue;
  label: string;
  /** Shown in the phone menu; the bar's own links are words alone. */
  iconClass: string;
  href?: string;
  analyticsEvent: string;
  analyticsCategory: "navigation" | "cta";
  analyticsLabel: string;
};

interface Props {
  releaseHref: string;
  releaseLabel: string;
  helpHref: string;
  helpLabel: string;
  locale: SupportedLocale;
  /** The help center opens beside the page, except from inside it. */
  helpInNewTab: boolean;
  /** The bar has its community entry from the start, not only once it is the glass pill. */
  communityShown: boolean;
  communityLabel: string;
  /** Every community entry opens this panel (lib/community-panel.ts). */
  communityPanel: CommunityPanel;
  /** The author's profiles: a menu when there are several (Chinese: Xiaohongshu, X), a plain link to the only one otherwise. */
  contactLabel: string;
  contactMenuLabel: string;
  contactItems: NavContactItem[];
  menuLabel: string;
}

export default function HomeNavGhostLinks({
  releaseHref,
  releaseLabel,
  helpHref,
  helpLabel,
  helpInNewTab,
  communityShown,
  locale,
  communityLabel,
  communityPanel,
  contactLabel,
  contactMenuLabel,
  contactItems,
  menuLabel,
}: Props) {
  const idPrefix = useId().replaceAll(":", "");
  const contactMenuItems: ReadonlyArray<SettingsSelectItem<string>> = contactItems.map((item) => ({
    value: item.value,
    label: item.label,
    iconClass: item.iconClass,
    icon: item.iconSvg ? <span className="top-nav-option-svg" aria-hidden="true" dangerouslySetInnerHTML={{ __html: item.iconSvg }} /> : undefined,
    meta: NEW_TAB_MARK,
    href: item.href,
    target: "_blank",
    rel: "noreferrer noopener",
    analyticsEvent: item.analyticsEvent,
    analyticsCategory: "cta",
    analyticsLabel: `home_header_${item.value}`,
  }));
  const communityAttributes = communityTriggerAttributes(communityPanel);

  const links: NavGhostLink[] = [
    {
      value: "community",
      label: communityLabel,
      iconClass: "ri-chat-smile-2-line",
      analyticsEvent: "open_community_panel",
      analyticsCategory: "cta",
      analyticsLabel: "home_header_community",
    },
    {
      value: "release",
      label: releaseLabel,
      iconClass: "ri-history-line",
      href: releaseHref,
      analyticsEvent: "open_release_page",
      analyticsCategory: "navigation",
      analyticsLabel: "home_header_release",
    },
    {
      value: "help",
      label: helpLabel,
      iconClass: "ri-question-line",
      href: helpHref,
      analyticsEvent: "open_help_center",
      analyticsCategory: "navigation",
      analyticsLabel: "home_header_help",
    },
    {
      value: "contact",
      label: contactLabel,
      iconClass: "ri-twitter-x-line",
      href: contactItems.length === 1 ? contactItems[0].href : undefined,
      analyticsEvent: contactItems.length === 1 ? contactItems[0].analyticsEvent : "open_contact_menu",
      analyticsCategory: "cta",
      analyticsLabel: "home_header_contact",
    },
  ];

  const opensNewTab = (link: NavGhostLink) => link.value === "contact" || (link.value === "help" && helpInNewTab);

  // Several profiles are listed under their own heading, so the phone menu shows everything at once.
  const profilesListed = contactItems.length > 1;
  const menuLinks: SettingsSelectItem<string>[] = links.filter((link) => link.value !== "contact" || !profilesListed).map((link) => ({
    value: link.value,
    label: link.label,
    iconClass: link.iconClass,
    href: link.href,
    ...(opensNewTab(link) ? { target: "_blank", rel: "noreferrer noopener", meta: link.value === "help" ? undefined : NEW_TAB_MARK } : {}),
    analyticsEvent: link.analyticsEvent,
    analyticsCategory: link.analyticsCategory,
    analyticsLabel: link.analyticsLabel,
    ...(link.value === "community"
      ? {
          dataAttributes: {
            "nav-primary-only": "",
            ...stripDataPrefix(communityAttributes),
            "community-return-focus": "#top-nav-more-toggle",
          },
        }
      : {}),
  }));
  const underHeading = (items: ReadonlyArray<SettingsSelectItem<string>>, groupLabel: string) =>
    items.map((item, index) => (index === 0 ? { ...item, groupLabel } : item));
  // The theme closes the menu on phones, where the bar has no room for its own button (SiteHeader.astro).
  const menuItems: ReadonlyArray<SettingsSelectItem<string>> = [
    ...menuLinks,
    ...(profilesListed ? underHeading(contactMenuItems, contactLabel) : []),
    ...underHeading(getThemeItems(locale), THEME_COPY[locale].label),
  ];

  return (
    <>
      <div className="top-nav-ghost-links">
        {links.map((link) =>
          link.value === "contact" && !link.href ? (
            <SettingsSelect
              className="top-nav-contact-menu"
              id={`${idPrefix}-contact-toggle`}
              menuId={`${idPrefix}-contact-dropdown`}
              menuRole="menu"
              optionRole="menuitem"
              triggerVariant="ghost"
              triggerIconClass="ri-arrow-down-s-line"
              triggerLabel={contactLabel}
              triggerClassName="top-nav-ghost-button top-nav-contact-toggle"
              menuClassName="top-nav-contact-dropdown"
              optionClassName="top-nav-contact-option"
              label={contactMenuLabel}
              defaultValue={contactItems[0]?.value}
              showSelected={false}
              focusFirstItemOnOpen
              restoreFocusOnEscape
              items={contactMenuItems}
              key={link.analyticsLabel}
            />
          ) : link.value === "community" ? (
            <div
              className="top-nav-community-slot"
              data-nav-primary-only=""
              data-visible={String(communityShown)}
              aria-hidden={!communityShown}
              key={link.analyticsLabel}
            >
              <div className="top-nav-community-item">
                <SettingsButton
                  variant="ghost"
                  className="top-nav-ghost-button"
                  aria-label={link.label}
                  title={link.label}
                  aria-haspopup="dialog"
                  disabled={!communityShown}
                  data-analytics-event={link.analyticsEvent}
                  data-analytics-category={link.analyticsCategory}
                  data-analytics-label={link.analyticsLabel}
                  {...communityAttributes}
                >
                  {link.label}
                </SettingsButton>
              </div>
            </div>
          ) : (
            <SettingsButton
              as="a"
              variant="ghost"
              className="top-nav-ghost-button"
              href={link.href!}
              aria-label={link.label}
              title={link.label}
              target={opensNewTab(link) ? "_blank" : undefined}
              rel={opensNewTab(link) ? "noreferrer noopener" : undefined}
              data-analytics-event={link.analyticsEvent}
              data-analytics-category={link.analyticsCategory}
              data-analytics-label={link.analyticsLabel}
              key={link.analyticsLabel}
            >
              {link.label}
            </SettingsButton>
          ),
        )}
      </div>
      <div className="top-nav-more-shell">
        <SettingsSelect
          className="top-nav-more-menu"
          id="top-nav-more-toggle"
          menuId="top-nav-more-dropdown"
          menuRole="menu"
          optionRole="menuitem"
          triggerMode="icon"
          triggerIconClass="ri-menu-line"
          triggerClassName="top-nav-more-toggle"
          menuClassName="top-nav-more-dropdown"
          optionClassName="top-nav-more-option"
          label={menuLabel}
          defaultValue="release"
          showSelected={false}
          focusFirstItemOnOpen
          restoreFocusOnEscape
          items={menuItems}
        />
      </div>
    </>
  );
}

function stripDataPrefix(attributes: Record<string, string>) {
  return Object.fromEntries(Object.entries(attributes).map(([key, value]) => [key.replace(/^data-/, ""), value]));
}
