import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  ASSET_KEY_BY_SRC,
  PROJECT_CATEGORY_KEY_MAP,
  PROJECT_STATUS_KEY_MAP,
  ZEP_PROJECT_IDS,
  type ZepProjectKey,
} from "@/i18n/mappings";
import type { MediaAsset, ProjectStatus, ProjectSummary } from "@/lib/api/types";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";
import { ImageReveal } from "./ImageReveal";

export interface ProjectCardProps {
  readonly project?: ProjectSummary;
  readonly image?: MediaAsset | string;
  readonly category?: string;
  readonly location?: string;
  readonly status?: ProjectStatus | string;
  readonly href?: string;
  readonly title?: string;
  readonly year?: string;
  readonly priority?: boolean;
  readonly className?: string;
}

export function ProjectCard({
  project,
  image,
  category,
  location,
  status,
  href,
  title,
  year,
  priority = false,
  className,
}: ProjectCardProps) {
  const tProjects = useTranslations("projects");
  const tMedia = useTranslations("media");

  const projectId = project?.id;
  const knownProjectId =
    projectId && ZEP_PROJECT_IDS.has(projectId)
      ? (projectId as ZepProjectKey)
      : null;

  const rawTitle =
    title ??
    (knownProjectId
      ? tProjects(`items.${knownProjectId}.title`)
      : project?.title) ??
    tProjects("card.defaultTitle");

  const rawCategory = category ?? project?.category;
  const categoryKey = rawCategory ? PROJECT_CATEGORY_KEY_MAP[rawCategory] : undefined;
  const resolvedCategory = categoryKey
    ? tProjects(`categories.${categoryKey}`)
    : rawCategory ?? tProjects("categories.residential");

  const resolvedLocation =
    location || project?.location || tProjects("card.defaultLocation");

  const rawStatus = status ?? project?.status;
  const statusKey = rawStatus ? PROJECT_STATUS_KEY_MAP[rawStatus] : undefined;
  const resolvedStatus = statusKey
    ? tProjects(`status.${statusKey}`)
    : rawStatus ?? tProjects("status.defaultStatus");

  const resolvedYear = year ?? project?.year;
  const resolvedHref =
    href ?? (project ? `/projects/${encodeURIComponent(project.slug)}` : "/projects");

  const resolvedSrc =
    typeof image === "string"
      ? image
      : image?.src ??
        project?.image.src ??
        "/images/zep/services/residential/residential-contemporary-dusk-exterior-1280.webp";
  const resolvedBlurDataURL =
    typeof image === "object" && image ? image.blurDataURL : project?.image.blurDataURL;
  const resolvedFallbackSrc =
    (typeof image === "object" && image && "fallbackSrc" in image
      ? image.fallbackSrc
      : undefined) ??
    project?.image.fallbackSrc ??
    "/images/zep/services/residential/residential-contemporary-dusk-exterior-1280.webp";

  const statusTone =
    statusKey === "completed"
      ? "green"
      : statusKey === "ongoing"
        ? "marigold"
        : rawStatus?.toLowerCase().includes("3d")
          ? "dusk"
          : "neutral";

  const assetKey = ASSET_KEY_BY_SRC[resolvedSrc];
  const resolvedAlt = assetKey
    ? tMedia(`altByAssetId.${assetKey}`)
    : typeof image === "object"
      ? image.alt
      : project?.image.alt ?? `${rawTitle} — ZEP Construction`;

  return (
    <article
      className={cn(
        "group flex flex-col transition-transform duration-500 ease-[var(--ease-out)] hover:-translate-y-1 focus-within:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className
      )}
    >
      <Link
        href={resolvedHref}
        className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent)]"
        data-cursor="view"
      >
        <ImageReveal
          src={resolvedSrc}
          alt={resolvedAlt}
          aspectRatio="4 / 3"
          priority={priority}
          interactiveCursor
          blurDataURL={resolvedBlurDataURL}
          fallbackSrc={resolvedFallbackSrc}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 45vw"
        />

        <div className="relative mt-5 flex flex-col gap-3 border-b border-[var(--color-line)] pb-6">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 bg-[var(--color-terracotta)] transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-x-100 motion-reduce:transition-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-eyebrow text-[var(--color-muted-ink)]">
              {resolvedCategory}
            </span>
            <Badge tone={statusTone}>{resolvedStatus}</Badge>
          </div>

          <div className="flex items-start justify-between gap-4">
            <h3 className="text-h3 text-[var(--color-ink)] transition-colors duration-[var(--duration-fast)] group-hover:text-[var(--color-terracotta-ink)]">
              {rawTitle}
            </h3>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-1.5 h-5 w-5 shrink-0 text-[var(--color-muted-ink)] transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-terracotta-ink)]"
              strokeWidth={1.5}
            />
          </div>

          <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[var(--color-muted-ink)]">
            <span>{resolvedLocation}</span>
            {resolvedYear ? <span>{resolvedYear}</span> : null}
          </div>
        </div>
      </Link>
    </article>
  );
}
