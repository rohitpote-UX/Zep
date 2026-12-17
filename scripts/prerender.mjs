/**
 * Writes a ready-made HTML file for every page into dist/, so search engines
 * and link previews get full content from plain static hosting.
 *
 *   dist/index.html          "/"
 *   dist/_pages/about.html   "/about"     (mapped by public/.htaccess)
 *   dist/_pages/en.html      "/en"
 *   dist/404.html            unknown addresses
 */
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const server = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);
const template = await fs.readFile(path.join(dist, "index.html"), "utf8");

function fillTemplate({ html, head, locale, url }) {
  return template
    .replace('<html lang="mr">', `<html lang="${locale}">`)
    .replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, () => head)
    .replace(
      '<div id="root"></div>',
      () => `<div id="root" data-path="${url}">${html}</div>`,
    );
}

async function write(file, contents) {
  const target = path.join(dist, file);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, contents);
}

const urls = [];
for (const locale of server.LOCALES) {
  for (const pagePath of server.getPaths()) {
    const page = await server.renderPage(pagePath, locale);
    const file = page.url === "/" ? "index.html" : `_pages${page.url}.html`;
    await write(file, fillTemplate({ ...page, locale }));
    urls.push(page.url);
  }
}

const locale404 = server.DEFAULT_LOCALE;
const notFound = await server.renderPage("/404", locale404);
await write("404.html", fillTemplate({ ...notFound, locale: locale404 }));

const entries = urls.map((url) => {
  const links = server
    .getAlternates(url)
    .map(
      ([lang, href]) =>
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`,
    );
  return [
    "  <url>",
    `    <loc>${server.SITE_URL}${url}</loc>`,
    ...links,
    "  </url>",
  ].join("\n");
});
await write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`,
);
await write(
  "robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${server.SITE_URL}/sitemap.xml\n`,
);
await fs.rm(ssrDir, { recursive: true, force: true });

console.log(`Prerendered ${urls.length} pages into dist/`);
