import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { createTranslator } from "use-intl";
import { App } from "@/App";
import {
  DEFAULT_LOCALE,
  getBasename,
  loadMessages,
  LOCALES,
  TIME_ZONE,
} from "@/i18n/config";
import { SITE_URL } from "@/lib/constants";
import { getBlogPosts, getProjects } from "@/lib/content";
import {
  getAlternates,
  localizePath,
  renderHeadHtml,
} from "@/lib/seo/metadata";
import { findRoute, ROUTES } from "@/routes";

export { DEFAULT_LOCALE, getAlternates, LOCALES, SITE_URL };

/** Every public URL, without the /en prefix. */
export function getPaths() {
  return [
    ...ROUTES.map((route) => route.path).filter((p) => !/[:*]/.test(p)),
    ...getProjects().map((project) => `/projects/${project.slug}`),
    ...getBlogPosts().map((post) => `/blog/${post.slug}`),
  ];
}

export async function renderPage(path, locale) {
  const messages = await loadMessages(locale);
  const { route, params } = findRoute(path);
  const { getMetadata } = await route.load();
  const t = createTranslator({ locale, messages, timeZone: TIME_ZONE });
  const url = localizePath(path, locale);

  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url} basename={getBasename(locale)}>
        <App locale={locale} messages={messages} />
      </StaticRouter>
    </StrictMode>,
  );

  return {
    url,
    html,
    head: renderHeadHtml(getMetadata({ t, locale, slug: params.slug })),
  };
}
