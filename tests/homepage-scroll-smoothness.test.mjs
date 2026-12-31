import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

function keyframes(source, name) {
  const start = source.indexOf(`@keyframes ${name}`);
  assert.notEqual(start, -1, `${name} is missing`);
  return source.slice(start, source.indexOf("\n  }\n", start));
}

test("entrances met while scrolling don't animate a blur", () => {
  const header = read("src/components/site/SiteHeader.astro");
  for (const name of ["top-nav-surface-enter", "top-nav-surface-exit"]) assert.doesNotMatch(keyframes(header, name), /filter/);
  assert.doesNotMatch(keyframes(read("src/components/home/sections/CommandBarSection.astro"), "ov-row-in"), /filter/);
  assert.doesNotMatch(read("src/styles/home.css"), /@keyframes home-reveal-text\s*\{[^@]*?filter:/);
  assert.doesNotMatch(read("src/components/ui/hero-parallax.tsx"), /filter: "blur/);
});

test("the folder icon and footer icon draw their shading without SVG filters", () => {
  const folder = read("src/components/home/newtab/folder-icon.ts");
  assert.doesNotMatch(folder, /<filter|filter="url/);
  for (const name of ["shadow-closed", "shadow-open", "highlight-closed", "highlight-open"]) {
    assert.match(folder, new RegExp(`folder-shade/${name}\\.webp\\?url`));
    assert.ok(fs.existsSync(path.join(root, `src/components/home/newtab/folder-shade/${name}.webp`)));
  }
  assert.doesNotMatch(read("src/components/home/sections/SiteFooter.astro"), /logo\.svg\?raw/);
});

test("shadows met while scrolling don't animate their softness", () => {
  const header = read("src/components/site/SiteHeader.astro");
  const nav = header.slice(header.indexOf("  .top-nav {"), header.indexOf("body.has-nav-install .top-nav {"));
  assert.match(nav, /transition:/);
  assert.doesNotMatch(nav, /box-shadow \d+ms/);
});

test("the effect warm-up finds the elements it copies", () => {
  const warmup = read("src/scripts/effect-warmup.ts");
  const markup = [
    "src/pages/index.astro",
    "src/components/ui/hero-parallax.tsx",
    ...["src/components/home", "src/components/site", "src/components/extension-settings"].flatMap((folder) =>
      fs.readdirSync(path.join(root, folder), { recursive: true })
        .filter((file) => /\.(astro|tsx)$/.test(file))
        .map((file) => path.join(folder, file))),
  ].map(read).join("\n");
  const selectors = [...warmup.matchAll(/"((?:\.[\w-]+(?:\[[\w-]+\])* ?)+(?:img)?)"/g)].map((match) => match[1]);
  assert.ok(selectors.length >= 15);
  for (const selector of selectors) {
    for (const [, name] of selector.matchAll(/\.([\w-]+)/g)) {
      assert.match(markup, new RegExp(`(?<![\\w-])${name}(?![\\w-])`), `${selector} matches nothing on the homepage`);
    }
  }
  assert.match(warmup, /data-home-intro-js/);
  assert.match(warmup, /lumno:home-intro-complete/);
  assert.match(read("src/styles/home.css"), /\.effect-warmup\s*\{[^}]*pointer-events:\s*none;/);
});

test("the wallpaper wall moves without restyling or repainting its cards", () => {
  const wall = read("src/components/ui/hero-parallax.tsx");
  assert.doesNotMatch(wall, /style\.setProperty\(/);
  assert.match(wall, /hero-parallax__row [^"]*will-change-transform/);
});

test("card paintings are decoded and dithered in a worker", () => {
  const painting = read("src/components/home/Painting.astro");
  assert.match(painting, /new Worker\(new URL\("\.\.\/\.\.\/scripts\/painting-worker\.ts", import\.meta\.url\)/);
  assert.match(painting, /addEventListener\("error"/);
  assert.match(read("src/scripts/painting-worker.ts"), /imageSmoothingQuality = "medium"/);
});

test("an entrance restyles the elements that move, not everything inside them", () => {
  const styles = read("src/styles/home.css");
  assert.match(styles, /@property --reveal-delay\s*\{[^}]*inherits: false;/);
  assert.doesNotMatch(styles, /\[data-reveal="row"\]\[data-revealed="in"\] > (\*|:)/);
});

test("pictures behind the cards drift by scroll position alone, and only near the screen", () => {
  const drift = read("src/scripts/picture-drift.ts");
  assert.match(drift, /prefers-reduced-motion: reduce/);
  assert.match(drift, /new IntersectionObserver/);
  assert.match(drift, /Math\.round\(drift \* dpr\) \/ dpr/);
  assert.match(read("src/pages/index.astro"), /import "\.\.\/scripts\/picture-drift";/);
  for (const file of ["Painting.astro", "AiIntentDemo.tsx", "sections/FinalCta.astro"]) {
    assert.match(read(`src/components/home/${file}`), /data-picture-drift/, file);
  }
});

test("the row of tab features follows the page and never holds it", () => {
  const row = read("src/scripts/card-row.ts");
  const follow = row.slice(row.indexOf("export function followPage"));
  // The scroll is the visitor's: only read, never held, moved or redirected.
  assert.doesNotMatch(follow, /preventDefault|window\.scroll(To|By)|scrollIntoView|setInterval/);
  // On the way back up the row stays as it is, and a visitor's own swipe ends its moves.
  assert.match(follow, /if \(!down \|\| still\.matches/);
  assert.match(follow, /across > Math\.abs\(touch\.clientY - start\.clientY\)\) letGo\(\)/);
  // One card at a time, each seen before the next.
  assert.match(follow, /const wait = PACE - \(performance\.now\(\) - movedAt\);/);
  assert.match(follow, /if \(card > shown && wait <= 0\) move\(\);/);
  assert.match(follow, /shown \+= 1;/);
  // A page that stops on the first card gets the second; a stray sideways step does not end the row's moves.
  assert.match(follow, /else if \(!shown\) due = window\.setTimeout\(move, FIRST_LOOK\);/);
  assert.match(follow, /across > TAKEN && across > /);
  assert.match(read("src/components/home/sections/CommandBarSection.astro"), /<UtilityCells [^>]*arrows=\{arrows\} follow \/>/);
  // No pinned block and no page that snaps: on an iPhone either changes how every swipe feels.
  const sources = ["src/components/home", "src/scripts", "src/styles"].flatMap((folder) =>
    fs.readdirSync(path.join(root, folder), { recursive: true })
      .filter((file) => /\.(astro|css|ts|tsx)$/.test(file))
      .map((file) => read(path.join(folder, file)))).join("\n");
  assert.doesNotMatch(sources, /scroll-snap-type: (y|block|both)/);
  assert.doesNotMatch(sources, /data-card-deck/);
});

test("both rows of cards are moved by the same arrows", () => {
  for (const file of ["newtab/NewTabCarousel.astro", "UtilityCells.astro"]) {
    const row = read(`src/components/home/${file}`);
    assert.match(row, /import \{[^}]*\bsetupCardRow \}/, file);
    assert.equal(row.match(/class="home-arrow"/g)?.length, 2, file);
  }
  assert.match(read("src/components/home/sections/PageToolsSection.astro"), /arrows=\{arrows\}/);
});

test("the slogan interlocks the same way in the hero and on the closing panel", () => {
  assert.match(read("src/styles/home.css"), /--slogan-step: 0\.14;/);
  assert.match(read("src/pages/index.astro"), /margin-left: calc\(\(var\(--slogan-step\) - 0\.04\) \* 1em\)/);
  assert.match(read("src/components/home/sections/FinalCta.astro"), /margin-left: calc\(\(var\(--slogan-step\) - 0\.06\) \* 1em\)/);
});

test("phones fold part of the FAQ again when a wide window narrows", () => {
  const faq = read("src/components/home/sections/FaqSection.astro");
  assert.match(faq, /items\.length \* 0\.3/);
  assert.match(faq, /phone\.addEventListener\("change", fold\)/);
});

test("phones draw every illustration at one scale", () => {
  assert.match(read("src/styles/home.css"), /@media \(max-width: 760px\)[\s\S]*?\.home-art \{\s*--art-scale: var\(--home-ui-scale\);/);
  for (const file of ["UtilityArt.astro", "new-tab-mock.css", "open-source-art.css", "newtab/NewTabFeatureCard.astro", "sections/CommandBarSection.astro"]) {
    const source = read(`src/components/home/${file}`);
    const phones = source.slice(source.search(/@media \(max-width: (?:620|700|760)px\)/) >>> 0);
    assert.doesNotMatch(phones, /--art-(?:min|scale):/, file);
  }
  assert.match(read("src/components/home/ai-intent-demo.css"), /zoom: var\(--home-ui-scale\);/);
});

test("keyboard focus is a fill set in one place, never an outline", () => {
  assert.match(read("src/styles/globals.css"), /:focus-visible \{\s*outline: none;/);
  for (const file of ["src/styles/site.css", "src/styles/home.css", "src/styles/guides.css", "src/components/extension-settings/settings-kit.css", "src/components/home/ReleasePopover.astro", "src/pages/index.astro", "src/pages/release/index.astro"]) {
    assert.doesNotMatch(read(file), /focus-visible[^{}]*\{[^}]*outline: \d/, file);
  }
});
