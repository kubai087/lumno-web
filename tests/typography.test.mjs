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
        .filter(([, weight]) => !["400", "500", "600"].includes(weight) && !/^var\(--type-(regular|medium|strong)\)$/.test(weight))
        .map(([, weight]) => `${file} ${selector.trim().split("\n").at(-1)}: ${weight}`));
  });
  assert.deepEqual(odd, []);
});

test("homepage copy takes its size from the type tokens", () => {
  const home = fs.readFileSync(path.join(workspaceRoot, "src/styles/home.css"), "utf8");
  const roles = ["display", "heading", "part", "title", "lead", "body", "label", "caption"];
  for (const role of roles) assert.match(home, new RegExp(`--type-${role}: [^;]+;`), role);
  assert.match(home, /--type-regular: 400;\s*--type-medium: 500;\s*--type-strong: 600;/);

  const files = [
    "src/styles/home.css",
    "src/pages/index.astro",
    ...fs.readdirSync(path.join(workspaceRoot, "src/components/home/sections")).map((name) => `src/components/home/sections/${name}`),
    ...["ChromeReviewMarquee", "PageToolColumns", "ReleasePopover", "SourceLink", "UtilityCells"].map((name) => `src/components/home/${name}.astro`),
    "src/components/home/newtab/NewTabFeatureCard.astro",
  ];
  // Icons and round controls are sized to what they stand beside.
  const ICON = /(\bi|icon|arrow|knob|check|socials a|\.ri-[\w-]+\)?|\.home-new-tab[^,]*|__more[^,]*|__none|td)$/;
  // The slogan is fitted to its longest line on phones, in the hero and on the closing panel.
  const FITTED = /\.hero-copy h1|\.final-cta h2$/;
  const odd = files.flatMap((file) => {
    const source = fs.readFileSync(path.join(workspaceRoot, file), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    return [...source.matchAll(/([^{}]*)\{([^{}]*)\}/g)].flatMap(([, selector, body]) => {
      const name = selector.trim().split("\n").at(-1).trim();
      if (DRAWN_SELECTOR.test(name) || ICON.test(name) || FITTED.test(name)) return [];
      return [...body.matchAll(/font-size:\s*([^;]+);/g)]
        .filter(([, size]) => /\dpx/.test(size) && !size.includes("var(--type-"))
        .map(([, size]) => `${file} ${name}: ${size}`);
    });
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

test("long text is set by the language it is written in", () => {
  const read = (file) => fs.readFileSync(path.join(workspaceRoot, file), "utf8");
  const reading = read("src/styles/reading.css");
  assert.match(reading, /--reading-measure: 40rem;/);
  // Only alphabets close up their headings.
  for (const selector of [".reading:is(:lang(zh), :lang(ja))", ".reading:lang(ko)"]) {
    const block = reading.slice(reading.indexOf(selector), reading.indexOf("}", reading.indexOf(selector)));
    assert.match(block, /--reading-title-tracking: 0;/, selector);
  }
  assert.match(read("src/components/guides/GuideShell.astro"), /class="guide__head reading"[\s\S]*class="guide__body reading"/);
  // Pages in a language without notes of its own show the English ones, and say so.
  assert.match(read("src/pages/release/index.astro"), /class="entry-localized reading" lang=\{releaseContentLocale\}/);
});

test("release notes keep their small text at a contrast of 7 to 1", () => {
  const source = fs.readFileSync(path.join(workspaceRoot, "src/pages/release/index.astro"), "utf8");
  const luminance = (hex) => {
    const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255)
      .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  for (const name of ["published", "reviewing"]) {
    const colours = (part) => [...source.matchAll(new RegExp(`--${name}-${part}: (#[0-9a-f]{6});`, "g"))].map(([, hex]) => hex);
    const [faces, words] = [colours("bg"), colours("text")];
    assert.equal(faces.length, 2, `${name} in both themes`);
    faces.forEach((face, index) => {
      const [light, dark] = [luminance(face), luminance(words[index])].sort((a, b) => b - a);
      assert.ok((light + 0.05) / (dark + 0.05) >= 7, `${name} ${words[index]} on ${face}`);
    });
  }
});
