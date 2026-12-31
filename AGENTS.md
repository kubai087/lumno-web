# Lumno Web Agent Notes

Last updated: 2026-12-30

## Confirmed Tech Direction

- Framework: Astro + React
- Deployment target: GitHub Pages (static files)
- Analytics: Google Analytics 4 (gtag.js)
- Release page strategy: sync `/release` content with GitHub Releases data

## Infrastructure Notes

- Domain ownership and DNS are available (Alibaba Cloud domain).
- ICP filing is available (Tencent Cloud record).
- China mainland acceleration is **not** in current scope.
- Keep a future TODO for mainland performance/CDN optimization when traffic requires it.

## Practical Implications for Development

- Node.js is required for local development and build tooling.
- No Node.js server is required in production for the current static-site plan.
- Keep route structure stable:
  - `/` for product homepage and feature intro
  - `/release` for changelog/release notes
  - `/privacy` for the privacy policy (rendered inside the help center's frame in every language)
  - `/help/<slug>/` for the help center wiki (about Lumno, quick start, compatibility & trust); `/help/` redirects to the first page. It started at `/guides/`; every old `/guides/...` address redirects to its `/help/` page (src/pages/guides/)
  - `/onboarding` is retired (the extension ships its own onboarding); it redirects to `/`
  - `/404.html` (src/pages/404.astro) is the one page GitHub Pages serves for every missing address; it switches to the address's language (`/en/…`) or the visitor's in an inline script, and stays noindex
  - `/llms.txt` summarizes Lumno for answer engines; `/llms-full.txt` is the whole English help center as one Markdown document

## Multilingual SEO Workflow

- Keep multilingual SEO routes static and indexable:
  - default routes stay on `/`, `/release`, `/privacy`
  - localized routes use explicit paths such as `/en/...` and `/zh-tw/...`
- Do not let extension entry pages depend on stored language for first render:
  - release entry behavior (opened by the extension with `?entry=ext`) should still resolve from browser language by default
  - explicit localized routes should stay pinned to their locale
- Separate UI copy from SEO metadata:
  - page body copy, runtime i18n titles, and SEO `<title>/<meta>` must not share the same key when their wording differs
  - keep `page_title_ui` and SEO title/description independent when needed
- Prefer SSR/static localized copy for anything visible above the fold:
  - hero title/subtitle
  - feature card titles and descriptions
  - language menu current label
  - key CTA labels where practical
- Keep accessibility text localized too:
  - `aria-label`, `alt`, modal titles, tooltip labels, and similar helper text should match the route locale in static HTML whenever possible
- Translation quality rules:
  - Simplified Chinese is the source-of-truth baseline
  - Traditional Chinese should be idiomatic, not mechanically converted
  - English should read like product copy, not literal translation or keyword stuffing
  - When adding new locales or pages, prefer concise, benefit-led phrasing similar to Apple / Google product pages, but never mimic branded wording
- Multilingual expansion should stay within the existing page types unless Kevin explicitly asks for new page types:
  - `/`
  - `/release`
  - `/privacy`
  - add language variants and localized metadata, but do not introduce extra landing-page categories by default
- When extending language coverage, keep the existing search intents consistent across locales:
  - browser command bar
  - focus search
  - tab search
  - bookmark search
  - history search
  - site search
  - minimalist new tab
  - Arc migration / alternatives for Dia or Chrome

## Open Source

- The repository is public. Code is MIT (`LICENSE`); the Lumno brand, screenshots, artwork, written content and QR codes are all rights reserved, and third-party fonts, icons, logos and adapted components keep their own licenses. `THIRD_PARTY_NOTICES.md` lists which files are which: update it whenever you add or remove such a file.
- Only commit values that ship to browsers anyway (such as the IndexNow key). Anything secret belongs in repository secrets, and `.env` stays untracked.
- Don't commit internal planning notes or local debugging pages; `docs/seo-recommendations.md` stays local.
- Pull requests are checked by `.github/workflows/ci.yml`; `deploy-pages.yml` only runs in `kubai087/lumno-web`.

## Implementation Status

- GitHub Pages workflow builds with Node and deploys `dist/`.
- Pages below the homepage (`/release`, `/privacy`) use `src/layouts/SitePage.astro`, which shares the homepage header (`src/components/site/SiteHeader.astro`), footer (`src/components/site/PageFooter.astro`) and design tokens (`src/styles/home.css`, `src/styles/site.css`).

## Loading Performance Notes

- The header menus and the footer's language menu are React components rendered to static HTML with no `client:*` directive; `src/scripts/settings-select-runtime.ts` drives them. Keep it that way so `/release` and `/privacy` ship no React. Their rows share one structure (`SiteHeader.astro`): an icon column, the name, and at the end what the row leads to; on phones all three open as the same sheet.
- The community panel opens from static `[data-community-trigger]` buttons; `src/scripts/community-panel.ts` lazy-loads the React drawer on first hover, focus or press.
- `src/integrations/island-modulepreload.mjs` adds `modulepreload` links for every `client:load` island's import graph; prefer `client:idle` / `client:visible` for anything the first paint does not need.
- Homepage intro: before hydration it paints the hero artwork from server HTML (a 32px inlined placeholder under the real image, sized by the inline script after the hero) while the demo's CSS animations stay paused until `data-intro-ready`. Don't gate the reveal on the window `load` event; fonts and the stable-frame check are enough.
- When the intro doesn't play (a return within 30 minutes), the head script sets `data-home-enter` and the hero makes a short CSS entrance from the first paint, without waiting for JS. The header skips it when a view transition already carries it over from another page of the site.
- A saved language redirects from the default route in a `<head>` script, before the first paint, and hides the page it is leaving (`/`, `/release`, `/privacy`, `/help`). Don't move that into a module script: the default route's Chinese would show first.
- During the intro's `pending` state the header and hero copy stay opaque under the full-screen artwork. Don't hide them with `visibility` or `opacity: 0`: browsers skip painting hidden layers, so the GPU would compile their shaders in the middle of the reveal and freeze it on a first visit. For the same reason keep animated `filter: blur()`, `backdrop-filter`, SVG filter chains and gradients with more than four stops out of the hero and its demo.
- Below the hero, scrolling meets each new effect cold on a first visit, and every blur radius, filter chain and clipped gradient is its own GPU program that holds up the frame. Entrances there move and fade without `filter: blur()`, and the folder icon's shading (`newtab/folder-shade/`) and the footer's app icon are pictures of what their SVG filters draw; regenerate them if the source SVG changes. A shadow that changes on hover or scroll keeps its softness and changes only colour. What the design does need (frosted glass, drop shadows, the tilted wall) is drawn once, unseen, by `src/scripts/effect-warmup.ts` after the intro settles; add a sample there when a section brings a new kind of effect.
- Animations that never end must stop while nobody can see them (closed menus, sections off screen). One of them left running makes the browser restyle and repaint the whole homepage 60 times a second. `src/scripts/offscreen-rest.ts` marks what is off screen with `data-offscreen` (paused in `src/styles/home.css`) and stops the install buttons' butterflies, which are SVG animations: CSS can't pause those and `document.getAnimations()` doesn't list them. Add new loops there; `tests/homepage-idle-work.test.mjs` checks.
- Pictures below the hero are `<img loading="lazy">`. A CSS `background` is fetched with the page however far down it is, so keep those for small files. `loading="lazy"` still fetches pictures stacked under one another, all at once: the filter comparison (`NewTabSection.astro`) keeps the filters it isn't showing `hidden` and loads each shortly before its turn.
- Open Sans ships at normal width in weights 400 to 700 only; the new tab clock (86% width, weight 320) uses `"Open Sans Clock"`, a file with just its digits. For another weight or width, change `scripts/subset-fonts.py` and rerun it.
- Notes in `.astro` templates are `{/* */}`; `<!-- -->` is sent to visitors with every copy of the component.
- Analytics: `src/components/Analytics.astro` is the only place that loads trace.0http.com, and `src/scripts/analytics.ts` reports clicks, sections seen, scroll depth and time on any page from its markup. A new page gets all of it from `SitePage.astro` or `SeoHead.astro`; `tests/analytics.test.mjs` fails for a page without it. Give a new section an id or a `data-analytics-place`, and an important control a `data-analytics-event`. Never report what a visitor types, searches for or copies, and update the privacy policy in every language when a new kind of data is reported.
- `recorder.js` (session replay) loads after the homepage intro has finished; keep third-party scripts `async` and out of the intro.
- Help center (`src/lib/guides.ts` holds the sidebar tree; page text in `src/content/guides/<locale>.ts`, bodies in `src/content/guides/*.md`) ships in every site language and uses only real captures of the extension, taken by `scripts/guide-screenshots/` in the language the extension shows that reader (`getExtensionLocale`: zh-CN, zh-TW, en, ja have their own captures; ko, de, fr, es, pt-BR and ru translate the text and reuse the English captures, so the extension's own labels stay in English there). The language menu keeps the reader on the same guide page. Help search runs `src/scripts/help-center-search.js`, the same matching rules as the extension's 「Lumno 帮助中心」 site search (keep the two copies in step), over `search-index.json` and `search-synonyms.json`. It reads hidden user-phrasing aliases from `src/content/guides/search/<locale>.ts`, keyed by section anchor (keep them in step when sections are renamed or added), and synonym groups from `search/synonyms/<locale>.ts`, for zh-CN, zh-TW, ja and en. `npm run build` ends with `scripts/help-search-eval.mjs`, which runs `search/eval/<locale>.json` (query → page#anchor) and fails below the floor; add a case when you fix a search miss. The index's `text` keeps one line per block (`toSearchBlocks` in `src/lib/guides.ts`: tabs mark headings, bullets and table rows), so each result carries a `context` passage that the help center and the extension show as a card beside the list on hover or arrow-key focus.
- The viewport meta leaves out `viewport-fit=cover` on every page: with it, X's in-app browser draws the page under the status bar and reports the top safe area only after the first paint, so the bar and the hero jumped down on every open. Without it the browser keeps the page inside the safe area and `env(safe-area-inset-*)` reads 0, so every safe-area rule must keep a usable minimum (`max(12px, env(...))`).
- Icons are Kubai Icons (line style, the extension's default): `scripts/generate-kubai-icons.mjs` draws each `ri-*` class as a CSS mask in `src/styles/kubai-icons.css`. For a new icon, add its class there and rerun it. Brand marks (GitHub, X, WeChat, browsers) stay in the Remix Icon subset made by `scripts/subset-fonts.py`. `tests/font-assets.test.mjs` enforces both.
- A link that shows where it goes ends in one of two icons, as in the extension: `ri-external-link-line` when it opens a new tab, `ri-arrow-right-s-line` when it stays on the site in the same tab. Help pages open in a new tab from everywhere outside the help center; a feature title that links to one ends in `GuideMark.astro`, whose hover hint says what is there.
- Long text (the help center, the privacy policy, the release notes) takes its lines from `src/styles/reading.css`: one 640px column (40 Chinese characters, about 70 Latin letters), and line height, heading tracking, line breaking and hyphenation by the language of the text itself. Mark the block `reading`, and give it a `lang` when its text isn't in the page's language. Space tells the levels apart: more space above a heading than below it, and no rules in articles. The release notes are the exception: a vertical timeline with a dot at each version (on phones, one hairline between versions), and each group of notes in a block with a tinted head.
- Type uses three weights: 400 for reading copy, 500 for controls, labels and links, 600 for headings (`tests/typography.test.mjs`). The homepage has one card shape, `.home-card` in `src/styles/home.css`. Cards are plain neutral paper. A picture stands behind a card only where it means something: the lead demos, the closing panel, and the two new tab cards about the wallpaper itself. Never add a painting as decoration. Greys come from the neutral `--ui-*` scale, never a blue or warm grey beside another; only the hero, section and part titles are a slightly brown gradient (`--home-title-ink`). `Painting.astro` dithers in the hero's 2px cells with neutral brightness and contrast: a picture keeps its own colours, and only its edge and grain may be adjusted. Night paintings dither by their light alone (`NIGHT_TONE`, `NIGHT_CARD_TONE`), so the dots show as on the day ones without coloured specks; too many levels leaves only bare blocks. Their cells are 3px, against 2px by day. The page's own tab bars share `.home-switch`. Never outline anything again inside a card: chips and windows there take a shadow only. Hairlines only divide rows (FAQ, footer) and the release notes. Drawings of the extension's own UI keep the extension's numbers.

- Everything that opens over a page is the one drawer in `src/styles/drawer.css`: from the bottom edge on phones, from the right and 12px inside the window on wider screens (`site-drawer--center`, the community panel, opens in the middle there). React uses `src/components/ui/drawer.tsx`, native `<dialog class="site-drawer">` uses `setupDrawer` in `src/scripts/drawer.ts`. Header menus and the language hint are not drawers.
- Hover styles of buttons and menus sit in `@media (hover: hover)`: on touch screens `:hover` stays on the last thing tapped.
- Homepage order: the hero, then the facts line (browsers, store rating), then one section per place Lumno works in, numbered 01 to 03 by a CSS counter on its eyebrow: the command bar (with the tab features as its second part), the new tab, the page being read (`PageToolsSection.astro`); then reviews, trust, the Arc section (`ArcSection.astro`), the FAQ and the closing panel. The command bar and the page tools share one layout: a wide lead card, then `UtilityCells` two in a row. A new feature goes into the section for the place it works in, as a card or as one of its `UtilityCells`; there is no catch-all section. The FAQ opens with what people ask before installing, and troubleshooting belongs in the help center's FAQ.
- The closing panel (`FinalCta.astro`) keeps its place and size; while it scrolls in, its frame opens from a smaller picture to the whole panel. The state comes from the scroll position alone and only `clip-path` changes: the dithered canvas is never scaled.
- Pictures behind the lead cards and the closing panel scroll a little slower than the page: mark the picture `data-picture-drift` inside a frame that clips it, and `scripts/picture-drift.ts` moves it. It is taller than the frame by `--drift` at either end, moves in whole device pixels and stays still under reduced motion. The hero's painting has its own (`hero-drift.ts`).
- Browser logos come from `src/lib/browser-logos.ts`, in the order of `BROWSER_NAMES`; the facts line, the install tooltip and the Arc section all use it.
- Short screens (761px and wider, under 960px tall): the hero's copy steps down with the height (`--hero-room` in `src/pages/index.astro`) so the demo card keeps its shape, never flatter than 3.8 to 1. The panels in it scale with it and always show whole rows. Check new hero content at 1440x744, 1366x640 and 1024x600.
- Homepage alignment: the hero and the closing panel are centred; section heads, part heads, captions and the footer start at the column's left edge with no inset of their own.
- The site follows the system's theme until the visitor picks one in the header, the footer or the phone menu (`lib/theme.ts`). `ThemeInit.astro` sets `html.dark` before the first paint and has to stay first in every page's head. `src/styles/theme.css` holds the colour tokens for both themes; write colours as tokens, not literals: `--ui-tint` for lines and washes, `--ui-shade` for shadows, `--ui-gloss` for highlights. `[data-theme]` sets one part of a page to a theme of its own.
- In the dark theme, few outlines and one faint strength: what has a fill of its own goes without one, and separators stay at `--line-max`. Cap new lines with `min(…, var(--line-max))` and the outlines of filled boxes with `min(…, var(--ring-max))`. Copies of the extension's floating panel keep the extension's own edge.
- Dark buttons are the extension's: the main one the slate gradient of `--ui-primary-*` with its sheen, the others `--control-*` (`theme.css`), whose edge lies outside the face. Take a new button's colours from these.
- Pictures are never recoloured for the dark theme: each has a night picture of its own, given as `night` on `Painting.astro` or as a second `<img>` hidden by the theme. The canvases repaint on `THEME_EVENT`. The two canvases of the hero painting (`DitherShader.tsx`) bring the other picture up over this one dot by dot. Everything else changes colour at once: no view transition, since a picture of the old page over the new one shows whatever has moved twice.
- While the homepage opens, sections below the screen are neither laid out nor painted (`html[data-home-opening]`); `scripts/home-opening.ts` brings them in one by one afterwards. A script for such a section measures it from a `ResizeObserver`'s first report, not at once: measuring at startup lays the section out early.
- A rule that hangs on a state of `<html>` or `<body>` names the elements it changes. With `*` or a bare `:not()` at its end, every change of that state restyles the whole page (`tests/homepage-opening.test.mjs`).
- Write ↩ on a keycap through `keyLabel` (`lib/shortcut-keys.ts`): iPhones draw the bare character as an emoji.
- `scripts/key-echo.ts` lights the homepage's keycaps (`.home-keys kbd`, `.home-kbd`) while the visitor holds the same keys.
- Drawings of the extension speak the page's language: take the interface's words from `lumno-extension/_locales`, never a translation of your own. The hero demo is written out in four languages and translated by `hero-demo-words.ts` in the rest. Only the help center's captures fall back to English (`extensionLocale`).
- In alphabetic languages a section title is EB Garamond 500 over Cormorant Garamond italic 600, whose strokes match in weight; the lead's descenders must clear the line below.
- Clicks change colour only. Controls and the illustrations' simulated clicks don't scale, sink or overshoot. Dropdown menus do: they spring open with the extension's own menu curve.
- The new tab cards (`src/components/home/newtab/`) show one page in six states: the clock, the search box and the row under it stand at the same height in every card (`.nts-line--*`), and bookmark bars, menus and headings take the extension's own numbers (`bookmarks-topbar.css`, `bookmark-cascade.css`). A new card keeps those lines. A card's title names the feature and the line under it explains it. The row scrolls sideways itself and has arrows on wide screens (`NewTabCarousel.astro`).
- Scroll entrances are `[data-reveal]` (`src/scripts/home-reveal.ts`): `text` rises a little, a card further, `panel` opens out to its frame, `row` brings its cards in one after another. A demo inside waits for the entrance (`whenArrived` in `src/scripts/reveal-arrival.ts`) and is put on its first frame while still off screen (`beforeArrival`), so it never comes in finished and jumps back.
- A clicked field or button never gets a dark outline: fields clear to the surface with a faint edge, and keyboard focus (`:focus-visible`) is a faint fill set once in `src/styles/globals.css`, never an outline.
- A homepage illustration is one drawing: laid out at the extension's real sizes, then scaled as a whole by its width with `.home-art` (`src/styles/home.css`; set `--art-w`, `--art-min` and `--art-max`). Up to 760px every one of them, the hero and the ask-AI window included, takes the page's one scale, `--home-ui-scale`: give a new drawing no phone scale of its own. Never resize, hide or reposition one part of it at a breakpoint. When a line can't fit, drop secondary text (a result's address) before cutting a title. Pointer math in a scene divides by the scale. Check 1440, 1000, 700, 390 and 320px.
- Homepage feature cards keep one inset: a panel or window stands `--home-card-pad` from the card's edges, so its sides share the copy's lines. In the command bar cards the gap under the panel is the same; a `UtilityArt` scene is one window that stands on its card's bottom edge, its page left blank rather than filled with skeleton lines. Hovering a utility takes its scene back to the first frame by setting `currentTime` per frame, then plays it; a negative `playbackRate` flashes the first frame. Demos on screen together take turns in reading order, and one that is waiting shows a complete frame, never an empty panel. Each opens with the key or click that starts the feature.
- Line breaks follow each language's habits and are not written into the copy: `getHomeContent` ties short words, numbers, dashes and French punctuation to their neighbours (`lib/line-breaks.ts`), `TitlePair.astro` breaks a heading at its one comma, sentence or dash, `BreakableText.astro` lets Chinese break between words, Korean keeps words whole (`theme.css`), and Markdown pages pass through `typesetHtml`. Card copy is `text-wrap: balance`.
- Homepage titles share one phone size per script (`.home-h2` in `src/styles/home.css`), set by the longest line that has to fit, and break between clauses (`splitTitleClauses`). Short copy uses `text-wrap: var(--home-copy-wrap)`. Check all ten languages at 320–430px when a title or a card's text changes.

## SVG Rendering Notes (Safari)

- For visually critical SVGs (logo, hero cards, decorated UI), prefer inline SVG rendering over `<img src="*.svg">`:
  - Astro: `import xxx from "...svg?raw"` + `set:html={xxx}`
  - React: `import xxx from "...svg?raw"` + `dangerouslySetInnerHTML`
- In Safari, avoid stacking `scale + filter + subpixel transform` on the same SVG container.
- Prefer integer pixel geometry/alignment for Safari-specific overrides when fine-tuning sharpness.
- Keep `shape-rendering: geometricPrecision` on inline SVGs that need crisp edges.
- Avoid `preserveAspectRatio="none"` for logos/marks unless stretching is intentional.

## Collaboration Preference

- When introducing new SVG assets or refactoring existing SVG rendering, ask Kevin first:
  - "Do you want to apply the inline-SVG Safari-clarity strategy used on the homepage?"
- On phones the small feature cards (page tools, new tab) slide in one row, one card a swipe, at rest in the middle; the page tools also have arrows under the row (`.home-arrow`, `scripts/card-row.ts`, shared with the new tab row on wide screens). What is there to be read stands in a column instead: the trust cards one below another, each drawing cropped to what it shows, and the reviews as a plain list. The tab features are the page's one card deck (`scripts/card-deck.ts`): the block stays pinned and scrolling deals the cards, one a swipe, and none rests halfway. On touch screens the cards and the scroll part company as the finger lets go: the card finishes its way by itself, the glide runs on unseen under the pinned block, and once it is over the scroll is put on that card's place. Never correct a card after a glide (it starts off and comes back), never try to stop the glide (iOS carries it on through any `scrollTo`), and never move the scroll by a distance (iOS tells of old places, so corrections add up). iOS gives the page no touch while it still glides, so a swipe that follows at once is read from the scroll itself. The browser's stops (`.command-bar__stop` in `CommandBarSection.astro`) only keep a hard swipe from gliding out of the deck: while `html` has `scroll-snap-type`, iOS brakes every swipe on the whole page (about 170px of glide instead of 760px), and settles how as the swipe starts, so on touch screens `card-deck.ts` sets `data-deck-stops` only while the page rests on a card with another to come. The cards' places are a scroll-timeline animation of `transform` alone, because Safari holds scripts to 60 frames a second; browsers without `ViewTimeline` get the same places from `draw()`. `--deck-step` has to stay longer than a finger's swipe and under 0.6 of the lowest window, and the first and last stops are taller than the window so that the page leaves the deck freely; check changes with real swipes in iOS Safari. Keep it to one such effect on the page; low windows and reduced motion get the sliding row.
- The slogan's two lines interlock in the hero on phones and on the closing panel: `--slogan-step` in `src/styles/home.css` holds how far in the italic line stands in each language. A new slogan needs a new step, measured on the letters.
