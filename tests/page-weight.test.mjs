import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const sources = readdirSync(new URL("src/", root), { recursive: true })
  .filter((file) => /\.(astro|tsx?|css|mjs)$/.test(file))
  .map((file) => ({ file, text: read(`src/${file}`) }));

test("no animation or class-merging library ships to visitors", () => {
  const { dependencies } = JSON.parse(read("package.json"));
  for (const name of ["motion", "framer-motion", "tailwind-merge", "tw-animate-css", "shadcn"]) {
    assert.ok(!dependencies[name], `${name} is a dependency again`);
  }
});

test("every dependency is used", () => {
  const { dependencies } = JSON.parse(read("package.json"));
  const everything = sources.map(({ text }) => text).join("\n") + read("astro.config.mjs");
  for (const name of Object.keys(dependencies)) {
    assert.ok(everything.includes(`"${name}`), `${name} is not imported anywhere`);
  }
});

test("only the hero's demo hydrates with the page", () => {
  const eager = sources.flatMap(({ file, text }) => [...text.matchAll(/^\s*client:load$/gm)].map(() => file));
  assert.deepEqual(eager, ["pages/index.astro"]);
});

test("inline scripts leave their notes behind in the build", () => {
  assert.match(read("astro.config.mjs"), /minifyInlineScripts\(\)/);
});
