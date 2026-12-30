import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const sources = (pattern) => fs.readdirSync(path.join(root, "src"), { recursive: true })
  .filter((file) => pattern.test(file))
  .map((file) => path.join("src", file));

test("endless animations rest while they are off screen", () => {
  const rest = read("src/scripts/offscreen-rest.ts");
  assert.match(read("src/pages/index.astro"), /import "\.\.\/scripts\/offscreen-rest";/);
  assert.match(rest, /"\.hero-demo-slot, \.command-bar \.stage, \.ai-intent-demo-slot"/);
  assert.match(rest, /unpauseAnimations\(\)[\s\S]*pauseAnimations\(\)/);

  // SVG animations don't show up among the page's CSS ones; the script has to know each of them.
  const animated = sources(/\.(astro|tsx)$/).filter((file) => /<animate(?:Transform|Motion)?\b/.test(read(file)));
  assert.deepEqual(animated, ["src/components/home/HeroInstallTooltip.tsx"], "Add new SVG animations to scripts/offscreen-rest.ts");

  // Every endless CSS loop is paused by a [data-offscreen] rule, or only runs while it shows (the scenes' caret).
  const paused = read("src/styles/home.css").match(/\[data-offscreen\] :is\(([^)]*)\) \{\s*animation-play-state: paused !important;/)?.[1] ?? "";
  for (const file of sources(/\.(astro|css)$/)) {
    const css = read(file);
    for (const [, selector] of css.matchAll(/([^{}]+)\{[^{}]*animation:[^;{}]*\binfinite\b/g)) {
      const name = selector.trim().match(/\.([\w-]+)$/)?.[1];
      const handled = paused.includes(`.${name}`) || css.includes(`[data-offscreen] .${name}`) || name === "nts-search__caret";
      assert.ok(handled, `${file}: .${name} never stops`);
    }
  }
});

test("the folder icon's shapes are measured without the browser's slow path walk", () => {
  const folder = read("src/components/home/newtab/folder-icon.ts");
  assert.doesNotMatch(folder, /\.getPointAtLength\(|\.getTotalLength\(/);
  // The measuring only reads absolute commands.
  for (const [, d] of folder.matchAll(/ d="([^"]+)"/g)) assert.match(d, /^[MLHVCZ\d\s.,-]+$/);
});

test("notes in the templates stay out of the pages", () => {
  // <!-- --> is sent to every visitor, once per copy of the component; {/* */} is not.
  assert.deepEqual(sources(/\.astro$/).filter((file) => read(file).includes("<!--")), []);
});
