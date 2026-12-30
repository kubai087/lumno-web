import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const workspaceRoot = path.resolve(import.meta.dirname, "..");

function readSource(file) {
  return fs.readFileSync(path.join(workspaceRoot, file), "utf8");
}

function sourceFiles(dir) {
  return fs.readdirSync(path.join(workspaceRoot, dir), { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && /\.(astro|tsx?|jsx?|mjs|md|css)$/.test(entry.name))
    .map((entry) => path.relative(workspaceRoot, path.join(entry.parentPath, entry.name)));
}

const iconRule = /^\.(ri-[a-z0-9-]+):before \{/gm;

test("Kubai Icons draws every icon but the brand marks, which the Remix Icon subset covers", async () => {
  const { KUBAI_ICONS, REMIX_BRANDS, CSS_PATH, SVG_PATH, renderCss, renderSvgModule } = await import("../scripts/generate-kubai-icons.mjs");
  const remixIcons = new Set([...readSource("scripts/font-sources/remixicon.full.css").matchAll(iconRule)].map((m) => m[1]));
  const subsetIcons = [...readSource("public/assets/remixicon.css").matchAll(iconRule)].map((m) => m[1]);
  const used = new Set(sourceFiles("src")
    .filter((file) => file !== CSS_PATH)
    .flatMap((file) => readSource(file).match(/\bri-[a-z0-9-]+/g) ?? [])
    .filter((name) => remixIcons.has(name)));

  const undrawn = [...used].filter((name) => !KUBAI_ICONS[name] && !REMIX_BRANDS.includes(name));
  assert.deepEqual(undrawn, [], "Map the new icons in scripts/generate-kubai-icons.mjs and run it");
  assert.deepEqual(Object.keys(KUBAI_ICONS).filter((name) => !used.has(name)), [], "Drop icons nothing uses any more");
  assert.deepEqual(subsetIcons.toSorted(), REMIX_BRANDS.toSorted(), "Run scripts/subset-fonts.py to update public/assets/remixicon.*");

  assert.equal(readSource(CSS_PATH), await renderCss(), "Run node scripts/generate-kubai-icons.mjs");
  assert.equal(readSource(SVG_PATH), await renderSvgModule(), "Run node scripts/generate-kubai-icons.mjs");
});

test("Open Sans ships as per-script WOFF2 subsets instead of the full TTF", () => {
  const fontFiles = ["latin", "latin-ext", "cyrillic-ext", "cyrillic", "greek", "vietnamese"].map((name) => `/assets/fonts/open-sans/open-sans-${name}.woff2`);
  for (const file of fontFiles) assert.ok(fs.existsSync(path.join(workspaceRoot, "public", file)), `${file} is missing`);

  for (const stylesheet of ["src/styles/site.css", "public/assets/fonts/open-sans/open-sans.css"]) {
    const css = readSource(stylesheet);
    for (const file of fontFiles) assert.match(css, new RegExp(`url\\("${file.replaceAll(".", "\\.")}"\\) format\\("woff2"\\)`));
    assert.equal(css.match(/unicode-range:/g)?.length, fontFiles.length);
  }

  // Only the clock is condensed and light: its digits are a file of their own, and the rest leave those axes out.
  assert.ok(fs.existsSync(path.join(workspaceRoot, "public/assets/fonts/open-sans/open-sans-clock.woff2")));
  assert.match(readSource("src/styles/site.css"), /font-family: "Open Sans Clock";\s*src: url\("\/assets\/fonts\/open-sans\/open-sans-clock\.woff2"\)/);
  assert.deepEqual(sourceFiles("src").filter((file) => /font-variation-settings|font-stretch/.test(readSource(file))), []);

  const usesFullFont = sourceFiles("src").filter((file) => readSource(file).includes("OpenSans-VariableFont"));
  assert.deepEqual(usesFullFont, []);
});
