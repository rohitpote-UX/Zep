import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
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
      data-theme="dark"
      className="section-space bg-[#20211F] text-[#F4F1EA]"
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
                        "/images/ongoing/zep-atrium-headquarters.jpg"
                      }
                      sizes="(max-width: 1023px) 100vw, 48vw"
                    />
                  </Link>
                </div>

                <div className="flex flex-col gap-6 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge variant="accent">{tProjects("status.ongoing")}</Badge>
                    <span className="text-eyebrow text-[#B9B1A3]">
                      {project.location}
                    </span>
                  </div>

                  <h3 className="text-h2 text-[#F4F1EA]">
                    <Link
                      href={`${SITE_ROUTES.projects}/${project.slug}`}
                      data-cursor="link"
                      className="transition-colors hover:text-[#C7A982]"
                    >
                      {resolvedTitle}
                    </Link>
                  </h3>

                  <p className="text-sm leading-relaxed text-[#B9B1A3]">
                    {resolvedSummary}
                  </p>

                  <Divider />

                  <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <dt className="text-xs uppercase tracking-[0.14em] text-[#9B9D96]">
                        {tProjects("labels.currentStage")}
                      </dt>
                      <dd className="mt-1.5 text-sm font-medium text-[#F4F1EA]">
                        {resolvedStage}
                      </dd>
                    </div>

                    {project.verifiedProgress &&
                    typeof project.progressPercent === "number" ? (
                      <div>
                        <dt className="text-xs uppercase tracking-[0.14em] text-[#9B9D96]">
                          {tProjects("labels.verifiedProgress")}
                        </dt>
                        <dd className="mt-1.5 font-mono text-sm font-semibold text-[#C7A982]">
                          {project.progressPercent}%
                        </dd>
                      </div>
                    ) : null}

                    {project.lastUpdateDate ? (
                      <div>
                        <dt className="text-xs uppercase tracking-[0.14em] text-[#9B9D96]">
                          {tProjects("labels.lastUpdate")}
                        </dt>
                        <dd className="mt-1.5 text-sm text-[#F4F1EA]">
                          {project.lastUpdateDate}
                        </dd>
                      </div>
                    ) : null}
                  </dl>

                  <div>
                    <Button
                      href={`${SITE_ROUTES.projects}/${project.slug}`}
                      variant="secondary"
                      size="md"
                      icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
                      className="bg-[#F4F1EA] text-[#20211F] hover:border-[#997C59] hover:bg-[#997C59]"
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
