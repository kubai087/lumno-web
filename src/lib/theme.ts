/*
 * The page's theme for scripts that draw their own pixels. Everything else
 * follows html.dark through the tokens in styles/theme.css.
 */

/** Sent on document by ThemeInit.astro whenever the theme is applied. */
export const THEME_EVENT = "lumno:theme";

/** Sent on document when the visitor reaches for a theme control: fetch the other theme's picture. */
export const THEME_SOON_EVENT = "lumno:theme-soon";

export const isDarkTheme = () => document.documentElement.classList.contains("dark");
