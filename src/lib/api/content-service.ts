import { cache } from "react";
import { SITE_CONTENT } from "@/data/site-content";
import { apiRequest, type ApiEnvelope } from "./client";
import { API_ENDPOINTS, getApiBaseUrl } from "./endpoints";
import {
  serializeApiAchievement,
  serializeApiBlogPost,
  serializeApiGalleryItem,
  serializeApiJobOpening,
  serializeApiProjectDetail,
  serializeApiProjectSummary,
  serializeApiService,
  serializeApiTeamMember,
  serializeApiTestimonial,
  serializeCompanyConfig,
  type LaravelCompanyPayload,
} from "./serializers";
import type {
  BlogArticle,
  CertificationItem,
  CompanyConfig,
  CompanyStrength,
  GalleryItem,
  JobOpening,
  ProjectDetail,
  ProjectSummary,
  ServiceDetail,
  TeamMember,
  TestimonialItem,
  VerifiedMetric,
} from "./types";

const isDevelopment = process.env.NODE_ENV === "development";

export interface LiveCompanySnapshot {
  readonly source: "api" | "dev-fallback" | "unavailable";
  readonly company: CompanyConfig | null;
  readonly raw: LaravelCompanyPayload | null;
}

export interface ApiResourceResult<T> {
  readonly source: "api" | "dev-fallback" | "unavailable";
  readonly data: T;
}

async function fetchEnvelope<T>(
  endpoint: string,
  tags: string[],
  revalidate = 60
): Promise<ApiEnvelope<T> | null> {
  if (!getApiBaseUrl()) {
    return null;
  }

  try {
    const response = await apiRequest<ApiEnvelope<T>>(endpoint, {
      next: { revalidate, tags },
    });
    return response.data;
  } catch {
    return null;
  }
}

export const getLiveCompanySnapshot = cache(
  async (): Promise<LiveCompanySnapshot> => {
    const envelope = await fetchEnvelope<LaravelCompanyPayload | null>(
      API_ENDPOINTS.company,
      ["company", "seo"]
    );

    if (envelope && envelope.data) {
      return {
        source: "api",
        company: serializeCompanyConfig(envelope.data),
        raw: envelope.data,
      };
    }

    if (isDevelopment && !getApiBaseUrl()) {
      return {
        source: "dev-fallback",
        company: SITE_CONTENT.company,
        raw: null,
      };
    }

    // Never serve silent mock company data in production when API is unavailable
    return {
      source: isDevelopment ? "dev-fallback" : "unavailable",
      company: isDevelopment ? SITE_CONTENT.company : null,
      raw: null,
    };
  }
);

export async function getLiveFeaturedProjects(): Promise<
  ApiResourceResult<readonly ProjectSummary[]>
> {
  const envelope = await fetchEnvelope<Array<Record<string, unknown>>>(
    API_ENDPOINTS.featuredProjects,
    ["projects"]
  );

  if (envelope) {
    return {
      source: "api",
      data: envelope.data.map(serializeApiProjectSummary),
    };
  }

  if (isDevelopment && !getApiBaseUrl()) {
    return {
      source: "dev-fallback",
      data: SITE_CONTENT.projects.filter((p) => p.featured),
    };
  }

  return {
    source: isDevelopment ? "dev-fallback" : "unavailable",
    data: isDevelopment ? SITE_CONTENT.projects.filter((p) => p.featured) : [],
  };
}

export async function getLiveProjects(): Promise<
  ApiResourceResult<readonly ProjectDetail[]>
> {
  const envelope = await fetchEnvelope<Array<Record<string, unknown>>>(
    `${API_ENDPOINTS.projects}?per_page=50`,
    ["projects"]
  );

  if (envelope) {
    return {
      source: "api",
      data: envelope.data.map((item) => serializeApiProjectDetail(item)),
    };
  }

  if (isDevelopment && !getApiBaseUrl()) {
    return {
      source: "dev-fallback",
      data: SITE_CONTENT.projects,
    };
  }

  return {
    source: isDevelopment ? "dev-fallback" : "unavailable",
    data: isDevelopment ? SITE_CONTENT.projects : [],
  };
}

export async function getLiveProjectCategories(): Promise<readonly string[]> {
  const envelope = await fetchEnvelope<Array<{ name?: string }>>(
    API_ENDPOINTS.projectCategories,
    ["projects"]
  );

  if (envelope) {
    return envelope.data
      .map((item) => item.name ?? "")
      .filter((name) => name.length > 0);
  }

  return isDevelopment && !getApiBaseUrl()
    ? [...SITE_CONTENT.projectCategories]
    : [];
}

export async function getLiveProjectDetail(slug: string): Promise<{
  project: ProjectDetail | null;
  related: readonly ProjectSummary[];
  source: "api" | "dev-fallback" | "unavailable";
}> {
  if (getApiBaseUrl()) {
    try {
      const response = await apiRequest<
        ApiEnvelope<Record<string, unknown>, { related?: Array<Record<string, unknown>> }>
      >(API_ENDPOINTS.projectBySlug(slug), {
        next: { revalidate: 60, tags: ["projects"] },
      });
      const relatedRaw = response.data.meta?.related ?? [];
      return {
        source: "api",
        project: serializeApiProjectDetail(response.data.data, relatedRaw),
        related: relatedRaw.map(serializeApiProjectSummary),
      };
    } catch {
      // Check fallback rules below
    }
  }

  if (isDevelopment && !getApiBaseUrl()) {
    const found =
      SITE_CONTENT.projects.find((p) => p.slug === slug) ?? null;
    const related = found
      ? SITE_CONTENT.projects.filter((p) => found.relatedSlugs.includes(p.slug))
      : [];
    return { source: "dev-fallback", project: found, related };
  }

  return { source: "unavailable", project: null, related: [] };
}

export async function getLiveServices(): Promise<
  ApiResourceResult<readonly ServiceDetail[]>
> {
  const envelope = await fetchEnvelope<Array<Record<string, unknown>>>(
    API_ENDPOINTS.services,
    ["services"]
  );

  if (envelope) {
    return {
      source: "api",
      data: envelope.data.map(serializeApiService),
    };
  }

  if (isDevelopment && !getApiBaseUrl()) {
    return {
      source: "dev-fallback",
      data: SITE_CONTENT.services,
    };
  }

  return {
    source: isDevelopment ? "dev-fallback" : "unavailable",
    data: isDevelopment ? SITE_CONTENT.services : [],
  };
}

export async function getLiveTeam(): Promise<
  ApiResourceResult<readonly TeamMember[]>
> {
  const envelope = await fetchEnvelope<Array<Record<string, unknown>>>(
    API_ENDPOINTS.team,
    ["team"]
  );

  if (envelope) {
    return {
      source: "api",
      data: envelope.data.map(serializeApiTeamMember),
    };
  }

  return {
    source: isDevelopment ? "dev-fallback" : "unavailable",
    data: isDevelopment && !getApiBaseUrl() ? SITE_CONTENT.team : [],
  };
}

export async function getLiveTestimonials(): Promise<
  ApiResourceResult<readonly TestimonialItem[]>
> {
  const envelope = await fetchEnvelope<Array<Record<string, unknown>>>(
    API_ENDPOINTS.testimonials,
    ["testimonials"]
  );

  if (envelope) {
    return {
      source: "api",
      data: envelope.data.map(serializeApiTestimonial),
    };
  }

  return {
    source: isDevelopment ? "dev-fallback" : "unavailable",
    data:
      isDevelopment && !getApiBaseUrl()
        ? SITE_CONTENT.testimonials.filter((t) => t.approved)
        : [],
  };
}

export async function getLiveAchievements(): Promise<
  ApiResourceResult<readonly VerifiedMetric[]>
> {
  const envelope = await fetchEnvelope<Array<Record<string, unknown>>>(
    API_ENDPOINTS.achievements,
    ["achievements"]
  );

  if (envelope) {
    return {
      source: "api",
      data: envelope.data.map(serializeApiAchievement),
    };
  }

  return {
    source: isDevelopment ? "dev-fallback" : "unavailable",
    data:
      isDevelopment && !getApiBaseUrl()
        ? SITE_CONTENT.achievements.filter((a) => a.verified)
        : [],
  };
}

export async function getLiveGallery(): Promise<
  ApiResourceResult<readonly GalleryItem[]>
> {
  const envelope = await fetchEnvelope<Array<Record<string, unknown>>>(
    `${API_ENDPOINTS.gallery}?per_page=60`,
    ["gallery", "projects"]
  );

  if (envelope) {
    return {
      source: "api",
      data: envelope.data.map(serializeApiGalleryItem),
    };
  }

  return {
    source: isDevelopment ? "dev-fallback" : "unavailable",
    data: isDevelopment && !getApiBaseUrl() ? SITE_CONTENT.gallery : [],
  };
}

export async function getLiveBlogPosts(): Promise<
  ApiResourceResult<readonly BlogArticle[]>
> {
  const envelope = await fetchEnvelope<Array<Record<string, unknown>>>(
    `${API_ENDPOINTS.blog}?per_page=50`,
    ["blog"]
  );

  if (envelope) {
    return {
      source: "api",
      data: envelope.data.map(serializeApiBlogPost),
    };
  }

  return {
    source: isDevelopment ? "dev-fallback" : "unavailable",
    data:
      isDevelopment && !getApiBaseUrl()
        ? SITE_CONTENT.blogArticles.filter((b) => b.approved)
        : [],
  };
}

export async function getLiveBlogDetail(slug: string): Promise<{
  article: BlogArticle | null;
  related: readonly BlogArticle[];
}> {
  if (getApiBaseUrl()) {
    try {
      const response = await apiRequest<
        ApiEnvelope<Record<string, unknown>, { related?: Array<Record<string, unknown>> }>
      >(API_ENDPOINTS.blogBySlug(slug), {
        next: { revalidate: 60, tags: ["blog"] },
      });
      return {
        article: serializeApiBlogPost(response.data.data),
        related: (response.data.meta?.related ?? []).map(serializeApiBlogPost),
      };
    } catch {
      return { article: null, related: [] };
    }
  }

  if (isDevelopment) {
    const found =
      SITE_CONTENT.blogArticles.find((a) => a.slug === slug && a.approved) ??
      null;
    const related = found
      ? SITE_CONTENT.blogArticles.filter(
          (a) => a.approved && found.relatedSlugs.includes(a.slug)
        )
      : [];
    return { article: found, related };
  }

  return { article: null, related: [] };
}

export async function getLiveCareers(): Promise<{
  openings: readonly JobOpening[];
  speculativeEnabled: boolean;
  source: "api" | "dev-fallback" | "unavailable";
}> {
  if (getApiBaseUrl()) {
    try {
      const response = await apiRequest<
        ApiEnvelope<
          Array<Record<string, unknown>>,
          { speculative_applications_enabled?: boolean }
        >
      >(API_ENDPOINTS.careers, {
        next: { revalidate: 60, tags: ["careers"] },
      });
      return {
        source: "api",
        openings: response.data.data.map(serializeApiJobOpening),
        speculativeEnabled: Boolean(
          response.data.meta?.speculative_applications_enabled
        ),
      };
    } catch {
      // Fallback rules below
    }
  }

  if (isDevelopment && !getApiBaseUrl()) {
    return {
      source: "dev-fallback",
      openings: SITE_CONTENT.careers.openings.filter((o) => o.active),
      speculativeEnabled: SITE_CONTENT.careers.speculativeApplicationsApproved,
    };
  }

  return {
    source: "unavailable",
    openings: [],
    speculativeEnabled: false,
  };
}

export function extractStrengthsAndCerts(
  rawCompany: LaravelCompanyPayload | null
): {
  strengths: readonly CompanyStrength[];
  certifications: readonly CertificationItem[];
} {
  if (rawCompany) {
    const strengths: CompanyStrength[] = (rawCompany.strengths ?? []).map(
      (s, idx) => ({
        id: `strength-${idx}`,
        code: String(idx + 1).padStart(2, "0"),
        title: s.title ?? "",
        description: s.description ?? "",
      })
    );
    const certifications: CertificationItem[] = (
      rawCompany.certifications ?? []
    )
      .filter((c) => Boolean(c.verified))
      .map((c, idx) => ({
        id: `cert-${idx}`,
        title: c.title ?? "",
        issuer: c.issuer ?? "",
        identifier: c.identifier,
        verified: true,
      }));
    return { strengths, certifications };
  }

  return {
    strengths: isDevelopment && !getApiBaseUrl() ? SITE_CONTENT.strengths : [],
    certifications:
      isDevelopment && !getApiBaseUrl()
        ? SITE_CONTENT.certifications.filter((c) => c.verified)
        : [],
  };
}
