/**
 * Keyboard shortcuts shown on the homepage. Both spellings are rendered and CSS picks one from
 * `html[data-platform]`, so static HTML and React hydration never disagree.
 */
export interface PlatformKey {
  mac: string;
  other: string;
}

/** iPhones and iPads draw a bare ↩ as a blue emoji; U+FE0E after it asks for the plain sign. */
export const keyLabel = (key: string) => key.replace(/↩(?!\uFE0E)/g, "↩\uFE0E");

export type ShortcutKey = string | PlatformKey;

export const MOD_KEY: PlatformKey = { mac: "⌘", other: "Ctrl" };
export const SHIFT_KEY: PlatformKey = { mac: "⇧", other: "Shift" };

export const shortcutKeyId = (key: ShortcutKey) => (typeof key === "string" ? key : key.mac);

/** Holds the recent tabs up and steps through them. */
export const TAB_SWITCHER_KEYS: PlatformKey[] = [{ mac: "⌥", other: "Alt" }, { mac: "Q", other: "Q" }];
