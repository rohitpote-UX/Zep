import { SITE_URL } from "@/lib/constants";

const SITE_NAME = "ZEP Construction";
const DEFAULT_IMAGE = "/images/og-zep-construction.jpg";

/** Adds the /en prefix used by the English version of a route. */
export function localizePath(path, locale) {
  if (locale !== "en") return path;
  return path === "/" ? "/en" : `/en${path}`;
}

/** Addresses of both language versions of a page, for hreflang. */
export function getAlternates(path) {
  const marathi = path.replace(/^\/en(?=\/|$)/, "") || "/";
  return [
    ["mr", `${SITE_URL}${marathi}`],
    ["en", `${SITE_URL}${localizePath(marathi, "en")}`],
    ["x-default", `${SITE_URL}${marathi}`],
  ];
}

/** Describes the head of a page. Rendered by renderHeadHtml / applyHead. */
export function buildPageMetadata({ title, description, path, image, robots }) {
  return {
    title: title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`,
    imageAlt: title,
    description,
    path,
    image: image || DEFAULT_IMAGE,
    robots: robots ?? "index, follow",
  };
}

function getHeadTags(meta) {
  const url = meta.path ? `${SITE_URL}${meta.path}` : null;
  const image = `${SITE_URL}${meta.image}`;
  const tags = [
    ["meta", { name: "description", content: meta.description }],
    ["meta", { name: "robots", content: meta.robots }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: SITE_NAME }],
    ["meta", { property: "og:title", content: meta.title }],
    ["meta", { property: "og:description", content: meta.description }],
    ["meta", { property: "og:image", content: image }],
    ["meta", { property: "og:image:alt", content: meta.imageAlt }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:title", content: meta.title }],
    ["meta", { name: "twitter:description", content: meta.description }],
    ["meta", { name: "twitter:image", content: image }],
  ];
  if (url) {
    tags.push(["link", { rel: "canonical", href: url }]);
    tags.push(["meta", { property: "og:url", content: url }]);
    const isEnglish = /^\/en(\/|$)/.test(meta.path);
    tags.push([
      "meta",
      { property: "og:locale", content: isEnglish ? "en_IN" : "mr_IN" },
    ]);
    if (!meta.robots.startsWith("noindex")) {
      for (const [hreflang, href] of getAlternates(meta.path)) {
        tags.push(["link", { rel: "alternate", hreflang, href }]);
      }
    }
  }
  return tags;
}

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Head markup for the HTML files written by scripts/prerender.mjs. */
export function renderHeadHtml(meta) {
  const tags = getHeadTags(meta).map(([tag, attributes]) => {
    const attrs = Object.entries(attributes)
      .map(([name, value]) => `${name}="${escapeHtml(value)}"`)
      .join(" ");
    return `<${tag} ${attrs} data-seo />`;
  });
  return [`<title>${escapeHtml(meta.title)}</title>`, ...tags].join("\n    ");
}

/** Keeps the head in step with client-side navigation. */
export function applyHead(meta) {
  document.title = meta.title;
  document.head.querySelectorAll("[data-seo]").forEach((node) => node.remove());
  for (const [tag, attributes] of getHeadTags(meta)) {
    const node = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) {
      node.setAttribute(name, value);
    }
    node.setAttribute("data-seo", "");
    document.head.append(node);
  }
}
