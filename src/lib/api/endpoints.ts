export const API_ENDPOINTS = {
  health: "/health",
  company: "/company",
  seo: "/seo",
  projects: "/projects",
  featuredProjects: "/projects/featured",
  projectCategories: "/projects/categories",
  projectBySlug: (slug: string) => `/projects/${encodeURIComponent(slug)}`,
  services: "/services",
  serviceBySlug: (slug: string) => `/services/${encodeURIComponent(slug)}`,
  team: "/team",
  testimonials: "/testimonials",
  achievements: "/achievements",
  gallery: "/gallery",
  blog: "/blog",
  blogCategories: "/blog/categories",
  blogBySlug: (slug: string) => `/blog/${encodeURIComponent(slug)}`,
  enquiries: "/enquiries",
  careers: "/careers",
  careerApplications: "/careers/applications",
} as const;

export function getApiBaseUrl(): string {
  if (typeof window === "undefined") {
    const serverKey = "LARAVEL_API_URL";
    const publicKey = "NEXT_PUBLIC_API_URL";
    const legacyKey = "NEXT_PUBLIC_API_BASE_URL";
    const runtimeUrl =
      process.env[serverKey]?.trim() ||
      process.env[publicKey]?.trim() ||
      process.env[legacyKey]?.trim() ||
      "";
    if (runtimeUrl) {
      return runtimeUrl.replace(/\/+$/, "");
    }
  }

  const configured =
    process.env.NEXT_PUBLIC_API_URL?.trim() ||
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ||
    "";
  return configured.replace(/\/+$/, "");
}

export function getSiteBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}
