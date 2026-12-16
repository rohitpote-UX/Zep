import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import {
  ASSET_KEY_BY_SRC,
  ZEP_PROJECT_IDS,
  type ZepProjectKey,
} from "@/i18n/mappings";
import type { ProjectDetail } from "@/lib/api/types";
import { SITE_ROUTES } from "@/lib/constants";
import {
  Badge,
  Button,
  Container,
  Divider,
  ImageReveal,
  SectionHeading,
} from "@/components/ui";

export interface OngoingProjectsSectionProps {
  readonly projects: readonly ProjectDetail[];
}

export function OngoingProjectsSection({ projects }: OngoingProjectsSectionProps) {
  const tOngoing = useTranslations("home.ongoing");
  const tProjects = useTranslations("projects");
  const tMedia = useTranslations("media");

  const ongoing = projects.filter((project) => project.status === "Ongoing");

  if (ongoing.length === 0) {
    return null;
  }

  return (
    <section
      data-theme="dusk"
      className="section-space bg-[var(--color-dusk)] text-[#F4F1EA]"
    >
      <Container>
        <SectionHeading
          eyebrow={tOngoing("eyebrow")}
          title={tOngoing("title")}
          description={tOngoing("description")}
          alignment="split"
          theme="dark"
        />

        <div className="mt-14 space-y-12">
          {ongoing.map((project) => {
            const knownProjectId = ZEP_PROJECT_IDS.has(project.id)
              ? (project.id as ZepProjectKey)
              : null;

            const resolvedTitle = knownProjectId
              ? tProjects(`items.${knownProjectId}.title`)
              : project.title;
            const resolvedSummary = knownProjectId
              ? tProjects(`items.${knownProjectId}.summary`)
              : project.summary;
            const resolvedStage =
              project.id === "zep-proj-04"
                ? tProjects("items.zep-proj-04.currentStage")
                : project.currentStage ??
                  project.specifications.constructionStage ??
                  tProjects("labels.activeConstructionFallback");
            const assetKey = ASSET_KEY_BY_SRC[project.coverImage.src];
            const resolvedAlt = assetKey
              ? tMedia(`altByAssetId.${assetKey}`)
              : project.coverImage.alt;

            return (
              <article
                key={project.id}
                className="grid grid-cols-1 gap-8 border-t border-[rgba(244,241,234,0.16)] pt-10 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                <div className="lg:col-span-6">
                  <Link
                    href={`${SITE_ROUTES.projects}/${project.slug}`}
                    data-cursor="view"
                    className="block"
                  >
                    <ImageReveal
                      src={project.coverImage.src}
                      alt={resolvedAlt}
                      aspectRatio="16 / 10"
                      revealDirection="up"
                      interactiveCursor
                      blurDataURL={project.coverImage.blurDataURL}
                      fallbackSrc={
                        project.coverImage.fallbackSrc ??
                        ZEP_MEDIA_BY_ID["img-065"].fallbackSrc
                      }
                      sizes="(max-width: 1023px) 100vw, 48vw"
                    />
                  </Link>
                </div>

                <div className="flex flex-col gap-6 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge tone="marigold">{tProjects("status.ongoing")}</Badge>
                    {project.location ? (
                      <span className="text-eyebrow text-[#D5DBF0]">
                        {project.location}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="text-h2 text-[#F4F1EA]">
                    <Link
                      href={`${SITE_ROUTES.projects}/${project.slug}`}
                      data-cursor="link"
                      className="transition-colors hover:text-[var(--color-marigold)]"
                    >
                      {resolvedTitle}
                    </Link>
                  </h3>

                  <p className="text-sm leading-relaxed text-[#D5DBF0]">
                    {resolvedSummary}
                  </p>

                  <Divider />

                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <dt className="text-xs uppercase tracking-[0.14em] text-[#B5BDD6]">
                        {tProjects("labels.currentStage")}
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium text-[#F4F1EA]">
                        {resolvedStage}
                      </dd>
                    </div>

                    {project.verifiedProgress &&
                    typeof project.progressPercent === "number" ? (
                      <div className="sm:col-span-2">
                        <div className="flex items-center justify-between">
                          <dt className="text-xs uppercase tracking-[0.14em] text-[#B5BDD6]">
                            {tProjects("labels.verifiedProgress")}
                          </dt>
                          <dd className="font-mono text-sm font-semibold text-[var(--color-marigold)]">
                            {project.progressPercent}%
                          </dd>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F4F1EA]/15">
                          <div
                            style={{
                              width: `${Math.min(100, Math.max(4, project.progressPercent))}%`,
                              background: "var(--gradient-warm)",
                            }}
                            className="h-full rounded-full"
                          />
                        </div>
                      </div>
                    ) : null}

                    {project.lastUpdateDate ? (
                      <div>
                        <dt className="text-xs uppercase tracking-[0.14em] text-[#B5BDD6]">
                          {tProjects("labels.lastUpdate")}
                        </dt>
                        <dd className="mt-1.5 text-sm text-[#F4F1EA]">
                          {project.lastUpdateDate}
                        </dd>
                      </div>
                    ) : null}
                  </dl>

                  <div
                    aria-hidden="true"
                    style={{ background: "var(--gradient-warm)" }}
                    className="h-[2px] w-24 opacity-85"
                  />

                  <div>
                    <Button
                      href={`${SITE_ROUTES.projects}/${project.slug}`}
                      variant="accent"
                      size="md"
                      icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
                    >
                      {tProjects("actions.viewProject")}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
