import { use } from "react";
import { matchPath } from "react-router";
import { PageHead } from "@/components/seo/PageHead";
import { SITE_ROUTES } from "@/lib/constants";

/**
 * Each page is its own bundle. `load` is awaited before the first render (in
 * main.jsx and when prerendering); later navigations suspend until it is ready.
 */
function definePage(path, importPage, exportName) {
  let page;
  let promise;
  const load = () =>
    (promise ??= importPage().then((module) => {
      page = { Component: module[exportName], getMetadata: module.getMetadata };
      return page;
    }));

  function Page() {
    const { Component, getMetadata } = page ?? use(load());
    return (
      <>
        <PageHead getMetadata={getMetadata} />
        <Component />
      </>
    );
  }

  return { path, load, Page };
}

export const ROUTES = [
  definePage(SITE_ROUTES.home, () => import("@/pages/HomePage"), "HomePage"),
  definePage(SITE_ROUTES.about, () => import("@/pages/AboutPage"), "AboutPage"),
  definePage(
    SITE_ROUTES.projects,
    () => import("@/pages/ProjectsPage"),
    "ProjectsPage",
  ),
  definePage(
    `${SITE_ROUTES.projects}/:slug`,
    () => import("@/pages/ProjectDetailPage"),
    "ProjectDetailPage",
  ),
  definePage(
    SITE_ROUTES.services,
    () => import("@/pages/ServicesPage"),
    "ServicesPage",
  ),
  definePage(
    SITE_ROUTES.gallery,
    () => import("@/pages/GalleryPage"),
    "GalleryPage",
  ),
  definePage(
    SITE_ROUTES.videos,
    () => import("@/pages/VideosPage"),
    "VideosPage",
  ),
  definePage(SITE_ROUTES.blog, () => import("@/pages/BlogPage"), "BlogPage"),
  definePage(
    `${SITE_ROUTES.blog}/:slug`,
    () => import("@/pages/BlogDetailPage"),
    "BlogDetailPage",
  ),
  definePage(
    SITE_ROUTES.contact,
    () => import("@/pages/ContactPage"),
    "ContactPage",
  ),
  definePage(
    SITE_ROUTES.careers,
    () => import("@/pages/CareersPage"),
    "CareersPage",
  ),
  definePage(
    SITE_ROUTES.privacyPolicy,
    () => import("@/pages/PrivacyPolicyPage"),
    "PrivacyPolicyPage",
  ),
  definePage(SITE_ROUTES.terms, () => import("@/pages/TermsPage"), "TermsPage"),
  definePage(SITE_ROUTES.karad, () => import("@/pages/KaradPage"), "KaradPage"),
  definePage("*", () => import("@/pages/NotFoundPage"), "NotFoundPage"),
];

/** Finds the route for a path that has already had its /en prefix removed. */
export function findRoute(pathname) {
  for (const route of ROUTES) {
    const match = matchPath(route.path, pathname);
    if (match) return { route, params: match.params };
  }
  return null;
}
