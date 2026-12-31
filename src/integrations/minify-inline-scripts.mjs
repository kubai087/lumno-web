import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { minifySync } from "vite";

/*
 * Astro sends an is:inline script as it is written, notes and indentation included, in
 * every page. After the build, minify each one. They run in the page's own scope, so
 * top-level names stay.
 */

const INLINE_SCRIPT = /<script(?![^>]*\s(?:src|type)=)([^>]*)>([\s\S]*?)<\/script>/g;

export default function minifyInlineScripts() {
  return {
    name: "lumno:minify-inline-scripts",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const distDir = fileURLToPath(dir);
        const minified = new Map();
        const minify = (code) => {
          if (!minified.has(code)) {
            const result = minifySync("inline.js", code, { module: false, compress: { target: "es2020" } });
            if (result.errors.length) throw new Error(`Inline script: ${result.errors[0].message}`);
            // A closing tag inside a string must stay escaped.
            minified.set(code, result.code.trim().replaceAll("</script", "<\\/script"));
          }
          return minified.get(code);
        };
        let saved = 0;
        for (const page of fs.readdirSync(distDir, { recursive: true })) {
          if (!page.endsWith(".html")) continue;
          const file = path.join(distDir, page);
          const html = fs.readFileSync(file, "utf8");
          const next = html.replace(INLINE_SCRIPT, (tag, attributes, code) =>
            code.trim() ? `<script${attributes}>${minify(code)}</script>` : tag);
          if (next === html) continue;
          fs.writeFileSync(file, next);
          saved += html.length - next.length;
        }
        logger.info(`Took ${Math.round(saved / 1024)} kB of notes and spacing out of inline scripts`);
      },
    },
  };
}
