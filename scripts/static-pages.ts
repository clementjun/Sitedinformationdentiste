import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { PAGES, SITE_URL, type Page } from "../src/pages";

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function replaceOnce(html: string, pattern: RegExp, value: string) {
  if (!pattern.test(html)) throw new Error(`Balise absente de index.html : ${pattern}`);
  return html.replace(pattern, (_match, before, after) => before + value + after);
}

function render(template: string, page: Page) {
  const title = escape(page.title);
  const description = escape(page.description);
  const url = SITE_URL + page.path;
  let html = replaceOnce(template, /(<title>)[^<]*(<\/title>)/, title);
  for (const [attribute, value] of [
    ['name="title"', title],
    ['name="description"', description],
    ['property="og:title"', title],
    ['property="og:description"', description],
    ['property="og:url"', url],
    ['property="twitter:title"', title],
    ['property="twitter:description"', description],
  ]) {
    html = replaceOnce(html, new RegExp(`(<meta ${attribute} content=")[^"]*(")`), value);
  }
  return replaceOnce(html, /(<link rel="canonical" href=")[^"]*(")/, url);
}

// Un fichier HTML par page : chaque adresse répond 200 avec ses propres balises,
// et une adresse inconnue répond 404.
export function staticPages(): Plugin {
  let outDir = "";
  return {
    name: "static-pages",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = readFileSync(path.join(outDir, "index.html"), "utf8");
      const pages = Object.values(PAGES) as Page[];
      for (const page of pages) {
        const file = path.join(outDir, page.path === "/" ? "index.html" : `${page.path}.html`);
        mkdirSync(path.dirname(file), { recursive: true });
        writeFileSync(file, render(template, page));
      }

      let notFound = replaceOnce(template, /(<title>)[^<]*(<\/title>)/, "Page introuvable");
      notFound = replaceOnce(notFound, /(<meta name="robots" content=")[^"]*(")/, "noindex");
      notFound = notFound.replace(/\s*<link rel="canonical"[^>]*>/, "");
      writeFileSync(path.join(outDir, "404.html"), notFound);

      const urls = pages.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join("\n");
      writeFileSync(
        path.join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
    },
  };
}
