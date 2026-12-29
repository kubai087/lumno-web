import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const workspaceRoot = path.resolve(import.meta.dirname, "..");

// Drawings of the extension's own UI keep the extension's numbers.
const EXTENSION_DRAWINGS = [
  "src/components/home/UtilityArt.astro",
  "src/components/home/hero-safari-demo.css",
  "src/components/home/new-tab-mock.css",
  "src/components/home/newtab/newtab-scene.css",
  "src/components/home/onboarding-source/",
];
// The command bar cards draw the overlay in the same file as the site's copy.
const DRAWN_SELECTOR = /\.ov-/;

test("site copy uses three font weights: 400, 500 and 600", () => {
  const files = fs.readdirSync(path.join(workspaceRoot, "src"), { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && /\.(astro|css)$/.test(entry.name))
    .map((entry) => path.relative(workspaceRoot, path.join(entry.parentPath, entry.name)))
    .filter((file) => !EXTENSION_DRAWINGS.some((drawing) => file.startsWith(drawing)));

  const odd = files.flatMap((file) => {
    const source = fs.readFileSync(path.join(workspaceRoot, file), "utf8").replace(/@font-face\s*\{[^}]*\}/g, "");
    return [...source.matchAll(/([^{}]*)\{([^{}]*)\}/g)]
      .filter(([, selector]) => !DRAWN_SELECTOR.test(selector))
      .flatMap(([, selector, body]) => [...body.matchAll(/font-weight:\s*([^;]+);/g)]
        .filter(([, weight]) => !["400", "500", "600"].includes(weight))
        .map(([, weight]) => `${file} ${selector.trim().split("\n").at(-1)}: ${weight}`));
  });
  assert.deepEqual(odd, []);
});

test("shared components use Lumno's own tokens and typeface", () => {
  const source = fs.readFileSync(path.join(workspaceRoot, "src/styles/globals.css"), "utf8");
  assert.match(source, /--primary: #3f624d/);
  assert.match(source, /--ring: #3a8fc7/);
  assert.match(source, /--font-sans: "Open Sans"/);
  assert.doesNotMatch(source, /Geist/);
});
