import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { SCROLL_STEPS, describeLink, eventLabel, newSteps } from "../src/lib/analytics-events.ts";

const root = path.resolve(import.meta.dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const astroFiles = (dir) =>
  fs.readdirSync(path.join(root, dir), { recursive: true })
    .filter((file) => file.endsWith(".astro"))
    .map((file) => path.join(dir, file));

/** Whether a page renders Analytics.astro, itself or through a component it renders. */
function rendersAnalytics(file, seen = new Set()) {
  if (path.basename(file) === "Analytics.astro") return true;
  if (seen.has(file)) return false;
  seen.add(file);
  const source = read(file);
  return [...source.matchAll(/^\s*import (\w+) from "(\.[^"]+\.astro)";/gm)]
    .filter(([, name]) => new RegExp(`<${name}[\\s/>]`).test(source))
    .some(([, , target]) => rendersAnalytics(path.join(path.dirname(file), target), seen));
}

test("every page reports to the analytics server", () => {
  const pages = astroFiles("src/pages");
  assert.ok(pages.length > 5);
  for (const page of pages) {
    assert.ok(rendersAnalytics(page), `${page} has no analytics: use SitePage.astro, or put SeoHead.astro in its <head>`);
  }
  // One place for the tracker, so a page can't bring an older copy or count twice.
  const copies = astroFiles("src").filter((file) => read(file).includes("trace.0http.com/script.js"));
  assert.deepEqual(copies, [path.join("src", "components", "Analytics.astro")]);
});

test("every homepage section has a name in the reports", () => {
  for (const file of ["src/pages/index.astro", "src/components/home/ChromeReviewMarquee.astro", ...astroFiles("src/components/home/sections")]) {
    for (const [tag] of read(file).matchAll(/<section\b[^>]*aria-labelledby[^>]*>/g)) {
      assert.match(tag, /\sid="|data-analytics-place="/, `${file}: ${tag}`);
    }
  }
});

test("links are reported without their query", () => {
  const page = "https://lumno.kubai.design/en/help/tabs/";
  assert.deepEqual(describeLink("/en/help/faq/?q=my+words#pinyin", page), { name: "open_page", to: "/en/help/faq/#pinyin" });
  assert.deepEqual(describeLink("#split", page), { name: "jump_to_section", to: "#split" });
  assert.deepEqual(describeLink("https://example.com/a?token=1", page), { name: "open_outbound_link", to: "example.com/a" });
  assert.deepEqual(describeLink("mailto:someone@example.com", page), { name: "open_mail", to: "mail" });
  assert.equal(describeLink("javascript:void 0", page), null);
});

test("labels are one short line and each step is reported once", () => {
  assert.equal(eventLabel("  Tab\u00a0list\n  and more "), "Tab list and more");
  assert.equal(eventLabel("x".repeat(200)).length, 80);
  const done = new Set();
  assert.deepEqual(newSteps(SCROLL_STEPS, 60, done), [25, 50]);
  assert.deepEqual(newSteps(SCROLL_STEPS, 60, done), []);
  assert.deepEqual(newSteps(SCROLL_STEPS, 100, done), [75, 100]);
});

test("what a visitor types or copies is never read for a report", () => {
  assert.doesNotMatch(read("src/scripts/analytics.ts"), /\.value\b|clipboardData|getSelection/);
  const search = read("src/components/guides/GuideShell.astro").match(/const reportSearch = [\s\S]*?\n    \};/)?.[0] ?? "";
  assert.match(search, /detail: \{ name: "search_help", results: found\.length \}/);
});

/** Runs the homepage's Google Analytics loader against a stand-in page. */
function runGaLoader({ intro, state = "pending" }) {
  const code = read("src/components/SeoHead.astro").match(/<script is:inline data-ga-after-intro[^>]*>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(code, "the homepage's Google Analytics loader");
  const listeners = {};
  const timers = [];
  const loaded = [];
  const document = {
    documentElement: { hasAttribute: (name) => intro && name === "data-home-intro-js" },
    body: { dataset: { homeIntro: state } },
    head: { appendChild: (script) => loaded.push(script.src) },
    createElement: () => ({}),
    addEventListener: (type, run) => { listeners[type] = run; },
  };
  const context = { gaId: "G-TEST", document, setTimeout: (run) => timers.push(run), requestIdleCallback: (run) => run() };
  context.window = context;
  vm.runInNewContext(code, context);
  return { loaded, timers, fire: (type) => listeners[type]?.() };
}

test("Google Analytics stays out of the homepage intro", () => {
  const url = "https://www.googletagmanager.com/gtag/js?id=G-TEST";
  assert.match(read("src/pages/index.astro"), /<SeoHead\s[^>]*?\bhasIntro\b/);

  const playing = runGaLoader({ intro: true });
  playing.fire("DOMContentLoaded");
  assert.deepEqual(playing.loaded, []);
  playing.fire("lumno:home-intro-complete");
  assert.deepEqual(playing.loaded, [url]);
  playing.timers.forEach((run) => run());
  assert.deepEqual(playing.loaded, [url], "loads once");

  const stalled = runGaLoader({ intro: true });
  stalled.fire("DOMContentLoaded");
  stalled.timers.forEach((run) => run());
  assert.deepEqual(stalled.loaded, [url], "a stalled intro still reports");

  for (const settled of [{ intro: false }, { intro: true, state: "complete" }]) {
    const page = runGaLoader(settled);
    page.fire("DOMContentLoaded");
    assert.deepEqual(page.loaded, [url]);
  }
});
