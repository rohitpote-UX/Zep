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
import type { ZepLocale } from "@/data/zep";
import type { ProjectSummary } from "@/lib/api/types";
import { SITE_ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
  ApiStatusNotice,
  Badge,
  Button,
  Container,
  ImageReveal,
  ProjectCard,
  SectionHeading,
} from "@/components/ui";

export interface FeaturedProjectsSectionProps {
  readonly projects: readonly ProjectSummary[];
  readonly unavailable?: boolean;
  readonly locale?: ZepLocale;
}

export function FeaturedProjectsSection({
  projects,
  unavailable = false,
}: FeaturedProjectsSectionProps) {
  const tSection = useTranslations("home.featuredProjects");
  const tProjects = useTranslations("projects");
  const tMedia = useTranslations("media");

  return (
    <section className="section-space bg-[var(--color-surface)]/55">
      <Container>
        <SectionHeading
          eyebrow={tSection("eyebrow")}
          title={tSection("title")}
          description={tSection("description")}
          alignment="split"
        />

        {unavailable ? (
          <div className="mt-12">
            <ApiStatusNotice contextLabel={tSection("noticeContext")} />
          </div>
        ) : projects.length === 0 ? (
          <div className="mt-12 border border-[var(--color-line)] p-8 text-sm text-[var(--color-muted-ink)]">
            {tProjects("emptyState")}
          </div>
        ) : (
          <>
            {/* Desktop Asymmetric Editorial Showcase */}
            <div className="mt-14 hidden space-y-20 md:block">
              {projects.map((project, index) => {
                const isReversed = index % 2 === 1;
                const aspectRatio =
                  index === 0 ? "16 / 10" : index === 1 ? "4 / 5" : "3 / 2";

                const knownProjectId = ZEP_PROJECT_IDS.has(project.id)
                  ? (project.id as ZepProjectKey)
                  : null;

                const resolvedTitle = knownProjectId
                  ? tProjects(`items.${knownProjectId}.title`)
                  : project.title;
                const resolvedSummary = knownProjectId
                  ? tProjects(`items.${knownProjectId}.summary`)
                  : project.summary;
                const categoryKey = PROJECT_CATEGORY_KEY_MAP[project.category];
                const resolvedCategory = categoryKey
                  ? tProjects(`categories.${categoryKey}`)
                  : project.category;
                const statusKey = PROJECT_STATUS_KEY_MAP[project.status];
                const resolvedStatus = statusKey
                  ? tProjects(`status.${statusKey}`)
                  : project.status;
                const assetKey = ASSET_KEY_BY_SRC[project.image.src];
                const resolvedAlt = assetKey
                  ? tMedia(`altByAssetId.${assetKey}`)
                  : project.image.alt;

                return (
                  <article
                    key={project.id}
                    className="group grid grid-cols-12 items-center gap-10 border-t border-[var(--color-line)] pt-12"
                  >
                    <div
                      className={cn(
                        index === 1 ? "col-span-6" : "col-span-7",
                        isReversed && "order-2"
                      )}
                    >
                      <Link
                        href={`${SITE_ROUTES.projects}/${project.slug}`}
                        data-cursor="view"
                        className="block"
                      >
                        <ImageReveal
                          src={project.image.src}
                          alt={resolvedAlt}
                          aspectRatio={aspectRatio}
                          revealDirection={isReversed ? "right" : "left"}
                          interactiveCursor
                          blurDataURL={project.image.blurDataURL}
                          fallbackSrc={
                            project.image.fallbackSrc ??
                            "/images/completed/zep-limestone-courtyard.jpg"
                          }
                          sizes="(max-width: 1023px) 60vw, 55vw"
                        />
                      </Link>
                    </div>

                    <div
                      className={cn(
                        index === 1 ? "col-span-6" : "col-span-5",
                        isReversed ? "order-1 pr-6" : "pl-6"
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-eyebrow text-[var(--color-accent-ink)]">
                          {resolvedCategory}
                        </span>
                        <Badge variant="outline">{resolvedStatus}</Badge>
                      </div>

                      <h3 className="text-h2 mt-4 text-[var(--color-ink)]">
                        <Link
                          href={`${SITE_ROUTES.projects}/${project.slug}`}
                          data-cursor="link"
                          className="transition-colors hover:text-[var(--color-accent-ink)]"
                        >
                          {resolvedTitle}
                        </Link>
                      </h3>

                      <p className="mt-5 text-[var(--color-muted-ink)]">
                        {resolvedSummary}
                      </p>

                      <dl className="mt-7 grid grid-cols-2 gap-4 border-y border-[var(--color-line)] py-4 text-xs uppercase tracking-[0.12em]">
                        <div>
                          <dt className="text-[var(--color-muted-ink)]">
                            {tProjects("labels.location")}
                          </dt>
                          <dd className="mt-1 font-semibold text-[var(--color-ink)]">
                            {project.location}
                          </dd>
                        </div>
                        {project.year ? (
                          <div>
                            <dt className="text-[var(--color-muted-ink)]">
                              {tProjects("labels.year")}
                            </dt>
                            <dd className="mt-1 font-semibold text-[var(--color-ink)]">
                              {project.year}
                            </dd>
                          </div>
                        ) : null}
                      </dl>

                      <div className="mt-7">
                        <Button
                          href={`${SITE_ROUTES.projects}/${project.slug}`}
                          variant="text"
                          size="md"
                          icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
                        >
                          {tProjects("actions.exploreProject")}
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Mobile Vertical Project Cards */}
            <div className="mt-10 grid grid-cols-1 gap-10 md:hidden">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        )}

        <div className="mt-14 flex justify-start sm:justify-end">
          <Button
            href={SITE_ROUTES.projects}
            variant="primary"
            size="lg"
            icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
          >
            {tProjects("actions.viewAllProjects")}
          </Button>
        </div>
      </Container>
    </section>
  );
}
