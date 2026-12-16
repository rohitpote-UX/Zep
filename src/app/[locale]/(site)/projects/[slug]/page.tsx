import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowUpRight, Film } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  ASSET_KEY_BY_SRC,
  PROJECT_CATEGORY_KEY_MAP,
  PROJECT_STATUS_KEY_MAP,
  ZEP_PROJECT_IDS,
  type ZepProjectKey,
} from "@/i18n/mappings";
import {
  getLiveCompanySnapshot,
  getLiveProjectDetail,
  getLiveProjects,
} from "@/lib/api/content-service";
import { SITE_ROUTES } from "@/lib/constants";
import {
  buildBreadcrumbSchema,
  buildProjectSchema,
} from "@/lib/seo/structured-data";
import { buildPageMetadata } from "@/lib/utils";
import { ProjectDetailGallery } from "@/components/sections/projects/ProjectDetailGallery";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  Badge,
  Button,
  Card,
  Container,
  Divider,
  ImageReveal,
  ProjectCard,
} from "@/components/ui";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const dynamic = "force-dynamic";

interface ProjectDetailPageProps {
  readonly params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const resolvedLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const routePrefix = resolvedLocale === "mr" ? "/mr" : "";

  const [{ project }, tErrors, tProjects] = await Promise.all([
    getLiveProjectDetail(slug),
    getTranslations({ locale: resolvedLocale, namespace: "errors" }),
    getTranslations({ locale: resolvedLocale, namespace: "projects" }),
  ]);

  if (!project) {
    return buildPageMetadata({
      title: tErrors("projectNotFound.title"),
      description: tErrors("projectNotFound.description"),
      path: `${routePrefix}${SITE_ROUTES.projects}/${slug}`,
      robots: "noindex, nofollow",
    });
  }

  const isBuiltIn = ZEP_PROJECT_IDS.has(project.id);
  const title = isBuiltIn
    ? tProjects(`items.${project.id as ZepProjectKey}.title`)
    : project.title;
  const description = isBuiltIn
    ? tProjects(`items.${project.id as ZepProjectKey}.summary`)
    : project.summary;

  return buildPageMetadata({
    title,
    description,
    path: `${routePrefix}${SITE_ROUTES.projects}/${project.slug}`,
    image: project.coverImage.src,
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { locale: rawLocale, slug } = await params;
  if (!hasLocale(routing.locales, rawLocale)) {
    notFound();
  }
  setRequestLocale(rawLocale);
  const locale = rawLocale;
  const routePrefix = locale === "mr" ? "/mr" : "";

  const [
    { project, related },
    companySnap,
    allProjectsRes,
    tNav,
    tProjects,
    tMedia,
  ] = await Promise.all([
    getLiveProjectDetail(slug),
    getLiveCompanySnapshot(),
    getLiveProjects(),
    getTranslations("navigation"),
    getTranslations("projects"),
    getTranslations("media"),
  ]);

  if (!project) {
    notFound();
  }

  const isBuiltIn = ZEP_PROJECT_IDS.has(project.id);
  const projKey = project.id as ZepProjectKey;

  const resolvedTitle = isBuiltIn
    ? tProjects(`items.${projKey}.title`)
    : project.title;
  const resolvedSummary = isBuiltIn
    ? tProjects(`items.${projKey}.summary`)
    : project.summary;
  const resolvedOverview = isBuiltIn
    ? tProjects(`items.${projKey}.overview`)
    : project.overview.replace(/<[^>]+>/g, " ").trim();
  const resolvedExecutionApproach =
    isBuiltIn && project.executionApproach
      ? tProjects(`items.${projKey}.executionApproach`)
      : project.executionApproach;

  const coverAssetKey = ASSET_KEY_BY_SRC[project.coverImage.src];
  const resolvedCoverAlt = coverAssetKey
    ? tMedia(`altByAssetId.${coverAssetKey}`)
    : project.coverImage.alt;

  const catKey = PROJECT_CATEGORY_KEY_MAP[project.category];
  const resolvedCategory = catKey
    ? tProjects(`categories.${catKey}`)
    : project.category;

  const statusKey = PROJECT_STATUS_KEY_MAP[project.status];
  const resolvedStatus = statusKey
    ? tProjects(`status.${statusKey}`)
    : project.status;

  const specTypeKey = project.specifications.projectType
    ? PROJECT_CATEGORY_KEY_MAP[project.specifications.projectType]
    : undefined;
  const specScopeKey = project.specifications.scopeOfWork
    ? PROJECT_CATEGORY_KEY_MAP[project.specifications.scopeOfWork]
    : undefined;
  const resolvedStageValue =
    locale === "mr" &&
    project.id === "zep-proj-04" &&
    project.specifications.constructionStage
      ? tProjects("items.zep-proj-04.currentStage")
      : project.specifications.constructionStage;

  const specificationRows = [
    {
      label: tProjects("detail.specLabels.projectType"),
      value: specTypeKey
        ? tProjects(`categories.${specTypeKey}`)
        : project.specifications.projectType,
    },
    {
      label: tProjects("detail.specLabels.builtUpArea"),
      value: project.specifications.builtUpArea,
    },
    {
      label: tProjects("detail.specLabels.location"),
      value: project.specifications.location,
    },
    {
      label: tProjects("detail.specLabels.completionYear"),
      value: project.specifications.completionYear,
    },
    {
      label: tProjects("detail.specLabels.scopeOfWork"),
      value: specScopeKey
        ? tProjects(`categories.${specScopeKey}`)
        : project.specifications.scopeOfWork,
    },
    {
      label: tProjects("detail.specLabels.architect"),
      value: project.specifications.architect,
    },
    {
      label: tProjects("detail.specLabels.constructionStage"),
      value: resolvedStageValue,
    },
  ].filter((row): row is { label: string; value: string } => Boolean(row.value));

  const resolvedRelated =
    related.length > 0
      ? related
      : allProjectsRes.data.filter((item) =>
          project.relatedSlugs.includes(item.slug)
        );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: `${routePrefix || "/"}` },
          {
            name: tNav("projects"),
            path: `${routePrefix}${SITE_ROUTES.projects}`,
          },
          {
            name: resolvedTitle,
            path: `${routePrefix}${SITE_ROUTES.projects}/${project.slug}`,
          },
        ])}
      />
      <JsonLd data={buildProjectSchema(project, companySnap.company)} />

      <section className="pt-28 pb-16 sm:pt-36 lg:pt-44">
        <Container>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={SITE_ROUTES.projects}
              className="inline-flex min-h-10 items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-muted-ink)] transition-colors hover:text-[var(--color-ink)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{tProjects("detail.allProjects")}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="outline">{resolvedCategory}</Badge>
              <Badge
                variant={project.status === "Ongoing" ? "accent" : "stone"}
              >
                {resolvedStatus}
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-eyebrow mb-4 text-[var(--color-accent-ink)]">
                {project.location || tProjects("card.defaultLocation")}
              </p>
              <h1 className="text-h1 text-[var(--color-ink)]">
                {resolvedTitle}
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-[var(--color-muted-ink)]">{resolvedSummary}</p>
            </div>
          </div>

          <div className="mt-12">
            <ImageReveal
              src={project.coverImage.src}
              alt={resolvedCoverAlt}
              aspectRatio="16 / 9"
              priority
              blurDataURL={project.coverImage.blurDataURL}
              fallbackSrc={
                project.coverImage.fallbackSrc ??
                "/images/zep/services/residential/residential-contemporary-dusk-exterior-768.webp"
              }
              sizes="100vw"
            />
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-10 lg:col-span-7">
              <div>
                <p className="text-eyebrow mb-3 text-[var(--color-accent-ink)]">
                  {tProjects("detail.overviewHeading")}
                </p>
                <p className="text-lg leading-relaxed text-[var(--color-ink)]">
                  {resolvedOverview}
                </p>
              </div>

              {project.challenges ? (
                <div className="border-t border-[var(--color-line)] pt-8">
                  <p className="text-eyebrow mb-3 text-[var(--color-accent-ink)]">
                    {tProjects("detail.challengesHeading")}
                  </p>
                  <p className="text-[var(--color-muted-ink)]">
                    {project.challenges}
                  </p>
                </div>
              ) : null}

              {resolvedExecutionApproach ? (
                <div className="border-t border-[var(--color-line)] pt-8">
                  <p className="text-eyebrow mb-3 text-[var(--color-accent-ink)]">
                    {tProjects("detail.executionHeading", {
                      step: project.challenges ? "03" : "02",
                    })}
                  </p>
                  <p className="text-[var(--color-muted-ink)]">
                    {resolvedExecutionApproach}
                  </p>
                </div>
              ) : null}
            </div>

            <aside className="lg:col-span-5">
              <Card variant="elevated" padding="lg">
                <p className="text-eyebrow mb-6 text-[var(--color-accent-ink)]">
                  {tProjects("detail.specsHeading")}
                </p>
                <dl className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
                  {specificationRows.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-4"
                    >
                      <dt className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted-ink)]">
                        {spec.label}
                      </dt>
                      <dd className="text-sm font-medium text-[var(--color-ink)] sm:text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {project.verifiedProgress &&
                typeof project.progressPercent === "number" ? (
                  <div className="mt-6 border border-[var(--color-line)] bg-[var(--color-paper)] p-4">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.14em]">
                      <span className="text-[var(--color-muted-ink)]">
                        {tProjects("labels.verifiedProgress")}
                      </span>
                      <span className="font-mono font-semibold text-[var(--color-accent-ink)]">
                        {project.progressPercent}%
                      </span>
                    </div>
                    <div className="mt-3 h-1 w-full bg-[var(--color-line)]">
                      <div
                        className="h-full bg-[var(--color-accent)]"
                        style={{ width: `${project.progressPercent}%` }}
                      />
                    </div>
                  </div>
                ) : null}

                <div className="mt-8">
                  <Button
                    href={`${SITE_ROUTES.contact}?project=${encodeURIComponent(
                      project.slug
                    )}`}
                    variant="primary"
                    size="md"
                    icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
                    className="w-full justify-between"
                  >
                    {tProjects("detail.enquireScope")}
                  </Button>
                </div>
              </Card>
            </aside>
          </div>
        </Container>
      </section>

      {project.progressTimeline && project.progressTimeline.length > 0 ? (
        <section className="section-space bg-[var(--color-surface)]/45">
          <Container>
            <SectionHeading
              eyebrow={tProjects("detail.logEyebrow")}
              title={tProjects("detail.logTitle")}
              alignment="left"
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.progressTimeline.map((stage) => (
                <Card key={stage.id} variant="outlined" padding="md">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-ink)]">
                      {stage.phase}
                    </span>
                    {stage.verified && stage.updateDate ? (
                      <span className="text-xs text-[var(--color-muted-ink)]">
                        {stage.updateDate}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="text-h3 mt-2 text-[var(--color-ink)]">
                    {stage.stageLabel}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--color-muted-ink)]">
                    {stage.summary}
                  </p>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {project.gallery.length > 0 ? (
        <section className="section-space">
          <Container>
            <SectionHeading
              eyebrow={tProjects("detail.galleryEyebrow")}
              title={tProjects("detail.galleryTitle")}
              alignment="left"
            />
            <div className="mt-10">
              <ProjectDetailGallery
                projectTitle={resolvedTitle}
                category={resolvedCategory}
                images={project.gallery}
              />
            </div>
          </Container>
        </section>
      ) : null}

      {project.videos.length > 0 ? (
        <section className="pb-[var(--section-space)]">
          <Container>
            <Divider className="mb-14" />
            <SectionHeading
              eyebrow={tProjects("detail.filmEyebrow")}
              title={tProjects("detail.filmTitle")}
              alignment="left"
            />
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {project.videos.map((video) => (
                <Card key={video.id} variant="elevated" padding="md">
                  {video.src ? (
                    <video
                      controls
                      playsInline
                      poster={video.posterSrc}
                      preload="metadata"
                      className="aspect-video w-full bg-[#20211F] object-cover"
                    >
                      <source src={video.src} type="video/mp4" />
                    </video>
                  ) : (
                    <div className="flex aspect-video flex-col items-center justify-center gap-3 border border-[var(--color-line)] bg-[var(--color-paper)] p-6 text-center">
                      <Film
                        className="h-6 w-6 text-[var(--color-accent-ink)]"
                        strokeWidth={1.5}
                      />
                      <p className="font-display text-2xl text-[var(--color-ink)]">
                        {video.title}
                      </p>
                      <p className="max-w-sm text-xs text-[var(--color-muted-ink)]">
                        {video.caption}
                      </p>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {resolvedRelated.length > 0 ? (
        <section className="section-space bg-[var(--color-surface)]/55">
          <Container>
            <SectionHeading
              eyebrow={tProjects("detail.relatedEyebrow")}
              title={tProjects("detail.relatedTitle")}
              alignment="split"
            />
            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
              {resolvedRelated.map((item) => (
                <ProjectCard key={item.id} project={item} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
