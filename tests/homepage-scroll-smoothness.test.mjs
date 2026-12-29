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
