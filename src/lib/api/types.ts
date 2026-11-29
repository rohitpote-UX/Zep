export type ProjectStatus = "Completed" | "Ongoing" | "Upcoming";

export interface MediaAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly blurDataURL?: string;
  readonly fallbackSrc?: string;
}

export interface AssetManifestEntry extends MediaAsset {
  readonly id: string;
  readonly category:
    | "hero"
    | "projects"
    | "completed"
    | "ongoing"
    | "team"
    | "company"
    | "gallery";
  readonly caption?: string;
  readonly isVerifiedCompanyAsset: boolean;
}

export interface ProjectVideoAsset {
  readonly id: string;
  readonly title: string;
  readonly src: string | null;
  readonly posterSrc: string;
  readonly durationLabel?: string;
  readonly caption: string;
  readonly isVerifiedCompanyAsset: boolean;
}

export interface ProjectSpecifications {
  readonly projectType?: string;
  readonly builtUpArea?: string;
  readonly location?: string;
  readonly completionYear?: string;
  readonly scopeOfWork?: string;
  readonly architect?: string;
  readonly constructionStage?: string;
}

export interface ProjectProgressStage {
  readonly id: string;
  readonly phase: string;
  readonly stageLabel: string;
  readonly verified: boolean;
  readonly updateDate?: string;
  readonly summary: string;
}

export interface ProjectSummary {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly location: string;
  readonly year: string;
  readonly status: ProjectStatus;
  readonly areaLabel: string;
  readonly summary: string;
  readonly image: MediaAsset;
  readonly featured: boolean;
}

export interface ProjectDetail extends ProjectSummary {
  readonly coverImage: MediaAsset;
  readonly gallery: readonly MediaAsset[];
  readonly videos: readonly ProjectVideoAsset[];
  readonly overview: string;
  readonly specifications: ProjectSpecifications;
  readonly challenges?: string;
  readonly executionApproach: string;
  readonly currentStage?: string;
  readonly progressPercent?: number;
  readonly verifiedProgress: boolean;
  readonly lastUpdateDate?: string;
  readonly progressTimeline?: readonly ProjectProgressStage[];
  readonly relatedSlugs: readonly string[];
  readonly isVerifiedCompanyProject: boolean;
}

export interface ServiceFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface ServiceItem {
  readonly id: string;
  readonly slug: string;
  readonly code: string;
  readonly title: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
}

export interface ServiceDetail extends ServiceItem {
  readonly eyebrow: string;
  readonly overview: string;
  readonly image: MediaAsset;
  readonly relatedProjectSlugs: readonly string[];
  readonly faqs: readonly ServiceFaqItem[];
  readonly titleMr?: string;
  readonly titleEn?: string;
  readonly descriptionMr?: string;
  readonly descriptionEn?: string;
  readonly overviewMr?: string;
  readonly eyebrowMr?: string;
  readonly deliverablesMr?: readonly string[];
  readonly faqsMr?: readonly ServiceFaqItem[];
  readonly sortOrder?: number;
}

export interface TestimonialItem {
  readonly id: string;
  readonly quote: string;
  readonly author: string;
  readonly role?: string;
  readonly projectName?: string;
  readonly approved: boolean;
}

export interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly bio: string;
  readonly portrait: MediaAsset;
  readonly isPlaceholderProfile: boolean;
}

export interface VerifiedMetric {
  readonly id: string;
  readonly label: string;
  readonly verified: boolean;
  readonly numericValue?: number;
  readonly suffix?: string;
  readonly displayValue?: string;
  readonly placeholderToken: string;
}

export interface CompanyStrength {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly titleMr?: string;
  readonly titleEn?: string;
  readonly descriptionMr?: string;
  readonly descriptionEn?: string;
}

export interface ApproachStage {
  readonly id: string;
  readonly step: string;
  readonly title: string;
  readonly description: string;
  readonly detail: string;
  readonly titleMr?: string;
  readonly descriptionMr?: string;
  readonly detailMr?: string;
}

export interface ContactPhoneEntry {
  readonly label: string;
  readonly display: string;
  readonly tel: string;
  readonly whatsapp: string;
  readonly whatsappDigits?: string;
}

export interface CertificationItem {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly identifier?: string;
  readonly verified: boolean;
}

export type GalleryCategoryFilter =
  | "All"
  | "Completed projects"
  | "Ongoing projects"
  | "Construction process"
  | "Architecture"
  | "Interior"
  | "Video";

export interface GalleryItem {
  readonly id: string;
  readonly category: Exclude<GalleryCategoryFilter, "All">;
  readonly tags: readonly Exclude<GalleryCategoryFilter, "All">[];
  readonly title: string;
  readonly caption: string;
  readonly mediaType: "image" | "video";
  readonly src: string;
  readonly videoSrc?: string | null;
  readonly width: number;
  readonly height: number;
  readonly projectSlug?: string;
  readonly isVerifiedCompanyAsset: boolean;
  readonly blurDataURL?: string;
  readonly fallbackSrc?: string;
}

export interface BlogArticleSection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export interface BlogArticle {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly excerpt: string;
  readonly coverImage: MediaAsset;
  readonly author: {
    readonly name: string;
    readonly role: string;
  };
  readonly publishedAt: string;
  readonly readingTimeMinutes: number;
  readonly featured: boolean;
  readonly approved: boolean;
  readonly sections: readonly BlogArticleSection[];
  readonly relatedSlugs: readonly string[];
}

export interface JobOpening {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly department: string;
  readonly location: string;
  readonly type: string;
  readonly summary: string;
  readonly responsibilities: readonly string[];
  readonly requirements: readonly string[];
  readonly active: boolean;
}

export interface CompanySocialLink {
  readonly label: string;
  readonly href: string;
  readonly handle: string;
}

export interface CompanyConfig {
  readonly name: string;
  readonly shortName: string;
  readonly tagline: string;
  readonly description?: string;
  readonly industry: string;
  readonly targetAudience: string;
  readonly primaryConversion: string;
  readonly primaryCtaLabel: string;
  readonly foundedYear: string;
  readonly registrationNumber: string;
  readonly logo: {
    readonly primarySvg: string;
    readonly markSvg: string;
    readonly alt: string;
    readonly customAssetToken: string;
  };
  readonly location: {
    readonly city: string;
    readonly country: string;
    readonly addressLine1: string;
    readonly addressLine2: string;
    readonly postalCode: string;
    readonly mapEmbedUrl: string;
    readonly mapExternalUrl: string;
  };
  readonly contact: {
    readonly phoneDisplay: string;
    readonly phoneRaw: string;
    readonly whatsappDisplay: string;
    readonly whatsappNumber: string;
    readonly phones?: readonly ContactPhoneEntry[];
    readonly email: string;
    readonly studioHours: string;
  };
  readonly socials: readonly CompanySocialLink[];
  readonly newsletter: {
    readonly approved: boolean;
    readonly endpointConfigured: boolean;
  };
}

export interface ApiResponse<T> {
  readonly data: T;
  readonly status: number;
  readonly ok: boolean;
}

export interface ApiErrorPayload {
  readonly message: string;
  readonly status: number;
  readonly code?: string;
}
