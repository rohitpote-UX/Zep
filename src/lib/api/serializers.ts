import { zepContact } from "@/data/zep";
import { isPlaceholderValue } from "@/lib/utils";
import type {
  BlogArticle,
  CompanyConfig,
  GalleryCategoryFilter,
  GalleryItem,
  JobOpening,
  ProjectDetail,
  ProjectStatus,
  ProjectSummary,
  ServiceDetail,
  TeamMember,
  TestimonialItem,
  VerifiedMetric,
} from "./types";

function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function asNullableString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim().length > 0
    ? value
    : undefined;
}

function normalizeProjectStatus(rawStatus: unknown): ProjectStatus {
  const s = asString(rawStatus, "ongoing").toLowerCase();
  if (s === "completed") return "Completed";
  if (s === "upcoming") return "Upcoming";
  return "Ongoing";
}

function normalizeGalleryCategory(
  rawCat: unknown,
  mediaType: "image" | "video"
): Exclude<GalleryCategoryFilter, "All"> {
  if (mediaType === "video") return "Video";
  const key = asString(rawCat, "architecture").toLowerCase();
  switch (key) {
    case "completed_projects":
      return "Completed projects";
    case "ongoing_projects":
      return "Ongoing projects";
    case "construction_process":
      return "Construction process";
    case "interior":
      return "Interior";
    default:
      return "Architecture";
  }
}

export interface LaravelCompanyPayload {
  readonly company_name?: string;
  readonly legal_name?: string | null;
  readonly registration_number?: string | null;
  readonly founded_year?: string | null;
  readonly logo?: string | null;
  readonly favicon?: string | null;
  readonly tagline?: string | null;
  readonly description?: string | null;
  readonly about_content?: string | null;
  readonly history_content?: string | null;
  readonly vision?: string | null;
  readonly mission?: string | null;
  readonly hero?: {
    readonly headline?: string | null;
    readonly subheadline?: string | null;
    readonly primary_cta?: string | null;
    readonly image?: string | null;
    readonly mobile_image?: string | null;
    readonly video?: string | null;
  };
  readonly intro_image?: string | null;
  readonly studio_detail_image?: string | null;
  readonly location?: {
    readonly address?: string | null;
    readonly city?: string | null;
    readonly country?: string | null;
    readonly postal_code?: string | null;
    readonly map_url?: string | null;
    readonly map_embed_url?: string | null;
  };
  readonly contact?: {
    readonly phone?: string | null;
    readonly whatsapp?: string | null;
    readonly email?: string | null;
    readonly studio_hours?: string | null;
  };
  readonly social_links?: Array<{
    readonly label?: string;
    readonly handle?: string;
    readonly href?: string;
  }>;
  readonly strengths?: Array<{
    readonly title?: string;
    readonly description?: string;
  }>;
  readonly certifications?: Array<{
    readonly title?: string;
    readonly issuer?: string;
    readonly identifier?: string;
    readonly verified?: boolean;
  }>;
  readonly seo?: {
    readonly title?: string | null;
    readonly description?: string | null;
    readonly image?: string | null;
  };
  readonly features?: {
    readonly speculative_careers_enabled?: boolean;
    readonly newsletter_enabled?: boolean;
  };
}

export function serializeCompanyConfig(raw: LaravelCompanyPayload): CompanyConfig {
  return {
    name: asString(raw.company_name, "ZEP Construction"),
    shortName: "ZEP",
    tagline: asString(raw.tagline, ""),
    description: asString(raw.description, asString(raw.tagline, "")),
    industry: "Architectural Construction & Development",
    targetAudience: "Private residential, commercial, and institutional clients",
    primaryConversion: asString(raw.hero?.primary_cta, "Start a Project"),
    primaryCtaLabel: asString(raw.hero?.primary_cta, "Start a Project"),
    foundedYear: asString(raw.founded_year, ""),
    registrationNumber: asString(raw.registration_number, ""),
    logo: {
      primarySvg: asString(raw.logo, "/logo/zep-wordmark.svg"),
      markSvg: "/logo/zep-mark.svg",
      alt: `${asString(raw.company_name, "ZEP Construction")} logo`,
      customAssetToken: "",
    },
    location: {
      city: asString(raw.location?.city, ""),
      country: asString(raw.location?.country, ""),
      addressLine1: asString(raw.location?.address, ""),
      addressLine2: "",
      postalCode: asString(raw.location?.postal_code, ""),
      mapEmbedUrl: asString(raw.location?.map_embed_url, ""),
      mapExternalUrl: asString(raw.location?.map_url, ""),
    },
    contact: (() => {
      const apiPhone = asString(raw.contact?.phone, "");
      const apiWhatsapp = asString(raw.contact?.whatsapp, "");
      const resolvedPhone = !isPlaceholderValue(apiPhone)
        ? apiPhone
        : zepContact.phones[0].display;
      const resolvedTel = !isPlaceholderValue(apiPhone)
        ? apiPhone
        : zepContact.phones[0].tel;
      const resolvedWa = !isPlaceholderValue(apiWhatsapp)
        ? apiWhatsapp
        : zepContact.phones[0].whatsappDigits;

      return {
        phoneDisplay: resolvedPhone,
        phoneRaw: resolvedTel,
        whatsappDisplay: !isPlaceholderValue(apiWhatsapp)
          ? apiWhatsapp
          : zepContact.phones[0].display,
        whatsappNumber: resolvedWa,
        phones:
          resolvedPhone === zepContact.phones[0].display
            ? zepContact.phones
            : [
                {
                  label: "Primary",
                  display: resolvedPhone,
                  tel: resolvedTel,
                  whatsapp: `https://wa.me/${resolvedWa.replace(/\D/g, "")}`,
                  whatsappDigits: resolvedWa.replace(/\D/g, ""),
                },
              ],
        email: asString(raw.contact?.email, zepContact.email),
        studioHours: asString(raw.contact?.studio_hours, ""),
      };
    })(),
    socials: (raw.social_links ?? [])
      .filter((s) => Boolean(s.label && s.href))
      .map((s) => ({
        label: asString(s.label),
        href: asString(s.href),
        handle: asString(s.handle, asString(s.label)),
      })),
    newsletter: {
      approved: Boolean(raw.features?.newsletter_enabled),
      endpointConfigured: Boolean(raw.features?.newsletter_enabled),
    },
  };
}

export function serializeApiProjectSummary(
  raw: Record<string, unknown>
): ProjectSummary {
  const cover =
    typeof raw.cover_image === "object" && raw.cover_image !== null
      ? (raw.cover_image as Record<string, unknown>)
      : {};

  return {
    id: String(raw.id ?? ""),
    slug: asString(raw.slug, "project"),
    title: asString(raw.title, "Untitled Project"),
    category: asString(raw.category, "Architecture"),
    location: asString(raw.location, ""),
    year: asString(raw.completion_year, ""),
    status: normalizeProjectStatus(raw.status),
    areaLabel: asString(raw.built_up_area, ""),
    summary: asString(raw.description, ""),
    featured: Boolean(raw.is_featured),
    image: {
      src: asString(
        cover.url,
        "/images/zep/services/residential/residential-contemporary-dusk-exterior-1280.webp"
      ),
      alt: asString(cover.alt, asString(raw.title, "ZEP Construction project")),
      width: 1600,
      height: 1120,
    },
  };
}

export function serializeApiProjectDetail(
  raw: Record<string, unknown>,
  relatedRaw: Array<Record<string, unknown>> = []
): ProjectDetail {
  const base = serializeApiProjectSummary(raw);
  const mediaList = Array.isArray(raw.media)
    ? (raw.media as Array<Record<string, unknown>>)
    : [];
  const progressList = Array.isArray(raw.progress_updates)
    ? (raw.progress_updates as Array<Record<string, unknown>>)
    : [];

  const images = mediaList
    .filter((m) => asString(m.media_type) !== "video" && asNullableString(m.url))
    .map((m) => ({
      src: asString(m.url),
      alt: asString(m.alt, base.title),
      width: 1600,
      height: 1120,
    }));

  const videos = mediaList
    .filter((m) => asString(m.media_type) === "video")
    .map((m) => ({
      id: String(m.id ?? ""),
      title: asString(m.caption, asString(m.alt, "Project Video")),
      src: asNullableString(m.url) ?? null,
      posterSrc: asString(m.thumbnail_url, base.image.src),
      caption: asString(m.caption, asString(m.alt, "")),
      isVerifiedCompanyAsset: true,
    }));

  const rawProgressPct =
    typeof raw.progress_percentage === "number" ? raw.progress_percentage : undefined;

  return {
    ...base,
    coverImage: base.image,
    gallery: images.length > 0 ? images : [base.image],
    videos,
    overview: asString(raw.overview, base.summary),
    challenges: asNullableString(raw.challenges),
    executionApproach: asString(raw.execution_approach, ""),
    currentStage: asNullableString(raw.construction_stage),
    progressPercent: rawProgressPct,
    verifiedProgress: rawProgressPct !== undefined,
    lastUpdateDate: asNullableString(raw.last_update_date),
    specifications: {
      projectType: base.category,
      builtUpArea: asNullableString(raw.built_up_area),
      location: base.location,
      completionYear: asNullableString(raw.completion_year),
      scopeOfWork: asNullableString(raw.scope_of_work),
      architect: asNullableString(raw.architect),
      constructionStage: asNullableString(raw.construction_stage),
    },
    progressTimeline: progressList.map((stage) => ({
      id: String(stage.id ?? ""),
      phase: asString(stage.stage_name),
      stageLabel: asString(stage.stage_name),
      verified: Boolean(stage.is_progress_approved),
      updateDate: asNullableString(stage.update_date),
      summary: asString(stage.description, ""),
    })),
    relatedSlugs: relatedRaw.map((item) => asString(item.slug)).filter(Boolean),
    isVerifiedCompanyProject: true,
  };
}

export function serializeApiService(
  raw: Record<string, unknown>,
  index: number
): ServiceDetail {
  const deliverables = Array.isArray(raw.deliverables)
    ? raw.deliverables.filter((d): d is string => typeof d === "string")
    : [];
  const faqsRaw = Array.isArray(raw.faqs)
    ? (raw.faqs as Array<Record<string, unknown>>)
    : [];

  return {
    id: String(raw.id ?? index),
    slug: asString(raw.slug, `service-${index + 1}`),
    code: String(index + 1).padStart(2, "0"),
    eyebrow: asString(raw.eyebrow, "Capability"),
    title: asString(raw.title, "Construction Service"),
    summary: asString(raw.description, ""),
    overview: asString(raw.overview, asString(raw.description, "")),
    deliverables,
    image: {
      src: asString(raw.image, "/images/zep/about/zep-site-layout-measurement-1280.webp"),
      alt: asString(raw.title, "ZEP Construction service"),
      width: 1600,
      height: 1120,
    },
    relatedProjectSlugs: [],
    faqs: faqsRaw.map((f, fIdx) => ({
      id: `faq-${raw.id ?? index}-${fIdx}`,
      question: asString(f.question),
      answer: asString(f.answer),
    })),
  };
}

export function serializeApiTeamMember(raw: Record<string, unknown>): TeamMember {
  return {
    id: String(raw.id ?? ""),
    name: asString(raw.name),
    role: asString(raw.designation),
    bio: asString(raw.biography, ""),
    portrait: {
      src: asString(raw.profile_image, "/images/zep/process/zep-supervision-vest-inspection-1280.webp"),
      alt: asString(raw.name, "Team member"),
      width: 1200,
      height: 1500,
    },
    isPlaceholderProfile: !asNullableString(raw.profile_image),
  };
}

export function serializeApiTestimonial(
  raw: Record<string, unknown>
): TestimonialItem {
  const related =
    typeof raw.related_project === "object" && raw.related_project !== null
      ? (raw.related_project as Record<string, unknown>)
      : null;

  return {
    id: String(raw.id ?? ""),
    quote: asString(raw.testimonial),
    author: asString(raw.client_name),
    role: asNullableString(raw.designation),
    projectName: related ? asNullableString(related.title) : undefined,
    approved: true,
  };
}

export function serializeApiAchievement(
  raw: Record<string, unknown>
): VerifiedMetric {
  const valueStr = asString(raw.achievement_value);
  const numeric = Number.parseInt(valueStr.replace(/[^\d]/g, ""), 10);

  return {
    id: String(raw.id ?? ""),
    label: asString(raw.title),
    verified: Boolean(raw.is_verified),
    numericValue: Number.isFinite(numeric) ? numeric : undefined,
    suffix: asNullableString(raw.achievement_suffix),
    displayValue: `${valueStr}${asString(raw.achievement_suffix, "")}`,
    placeholderToken: "",
  };
}

export function serializeApiGalleryItem(
  raw: Record<string, unknown>
): GalleryItem {
  const mediaType = asString(raw.media_type) === "video" ? "video" : "image";
  const category = normalizeGalleryCategory(raw.gallery_category, mediaType);
  const project =
    typeof raw.project === "object" && raw.project !== null
      ? (raw.project as Record<string, unknown>)
      : null;

  return {
    id: String(raw.id ?? ""),
    category,
    tags: [category],
    title: project ? asString(project.title, asString(raw.alt)) : asString(raw.alt),
    caption: asString(raw.caption, asString(raw.alt)),
    mediaType,
    src:
      mediaType === "video"
        ? asString(
            raw.thumbnail_url,
            "/images/zep/services/residential/residential-contemporary-dusk-exterior-1280.webp"
          )
        : asString(
            raw.url,
            "/images/zep/projects/project-03/project-03-balcony-bedroom-interior-1200.webp"
          ),
    videoSrc: mediaType === "video" ? asNullableString(raw.url) ?? null : undefined,
    width: 1600,
    height: 1120,
    projectSlug: project ? asNullableString(project.slug) : undefined,
    isVerifiedCompanyAsset: true,
  };
}

export function serializeApiBlogPost(raw: Record<string, unknown>): BlogArticle {
  const contentHtml = asString(raw.content, "");
  const plainParagraphs = contentHtml
    .replace(/<[^>]+>/g, "\n")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return {
    id: String(raw.id ?? ""),
    slug: asString(raw.slug),
    title: asString(raw.title),
    category: asString(raw.category, "Journal"),
    excerpt: asString(raw.excerpt, ""),
    coverImage: {
      src: asString(
        raw.featured_image,
        "/images/zep/about/zep-site-layout-measurement-1280.webp"
      ),
      alt: asString(raw.title),
      width: 1600,
      height: 1000,
    },
    author: {
      name: asString(raw.author, "ZEP Editorial"),
      role: asString(raw.author_role, "Engineering Team"),
    },
    publishedAt: asString(raw.published_at, "").slice(0, 10),
    readingTimeMinutes:
      typeof raw.reading_time_minutes === "number" ? raw.reading_time_minutes : 4,
    featured: Boolean(raw.is_featured),
    approved: true,
    sections:
      plainParagraphs.length > 0
        ? [
            {
              id: "article-body",
              heading: asString(raw.title),
              paragraphs: plainParagraphs,
            },
          ]
        : [],
    relatedSlugs: [],
  };
}

export function serializeApiJobOpening(raw: Record<string, unknown>): JobOpening {
  return {
    id: String(raw.id ?? ""),
    slug: asString(raw.slug),
    title: asString(raw.title),
    department: asString(raw.department),
    location: asString(raw.location),
    type: asString(raw.employment_type, "Full-Time"),
    summary: asString(raw.summary),
    responsibilities: Array.isArray(raw.responsibilities)
      ? raw.responsibilities.filter((r): r is string => typeof r === "string")
      : [],
    requirements: Array.isArray(raw.requirements)
      ? raw.requirements.filter((r): r is string => typeof r === "string")
      : [],
    active: true,
  };
}

// Keep MP01 backward-compatible named export alias
export { serializeApiProjectSummary as serializeProjectSummary };
export function serializeServiceItem(raw: Record<string, unknown>) {
  return serializeApiService(raw, 0);
}
