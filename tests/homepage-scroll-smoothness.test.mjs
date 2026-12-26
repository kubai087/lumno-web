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
