import type { MetadataRoute } from "next";
import { getLiveBlogPosts, getLiveProjects } from "@/lib/api/content-service";
import { getSiteBaseUrl } from "@/lib/api/endpoints";
import { SITE_ROUTES } from "@/lib/constants";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteBaseUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    SITE_ROUTES.home,
    SITE_ROUTES.about,
    SITE_ROUTES.projects,
    SITE_ROUTES.services,
    SITE_ROUTES.gallery,
    SITE_ROUTES.blog,
    SITE_ROUTES.contact,
    SITE_ROUTES.careers,
    SITE_ROUTES.privacyPolicy,
    SITE_ROUTES.terms,
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : 0.8,
  }));

  const [projectsRes, blogRes] = await Promise.all([
    getLiveProjects(),
    getLiveBlogPosts(),
  ]);

  const projectRoutes: MetadataRoute.Sitemap = projectsRes.data.map(
    (project) => ({
      url: `${baseUrl}${SITE_ROUTES.projects}/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.75,
    })
  );

  const blogRoutes: MetadataRoute.Sitemap = blogRes.data.map((article) => ({
    url: `${baseUrl}${SITE_ROUTES.blog}/${article.slug}`,
    lastModified: article.publishedAt || undefined,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
