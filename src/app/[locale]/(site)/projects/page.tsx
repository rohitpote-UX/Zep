import { Suspense } from "react";
import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import {
  getLiveProjectCategories,
  getLiveProjects,
} from "@/lib/api/content-service";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata } from "@/lib/utils";
import { PageBanner } from "@/components/sections/PageBanner";
import { ArchitecturalConceptsSection } from "@/components/sections/projects/ArchitecturalConceptsSection";
import { ProjectDesignDossiers } from "@/components/sections/projects/ProjectDesignDossiers";
import { ProjectsDirectory } from "@/components/sections/projects/ProjectsDirectory";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const tMeta = await getTranslations({
    locale: resolvedLocale,
    namespace: "metadata",
  });

  return buildPageMetadata({
    title: tMeta("projects.title"),
    description: tMeta("projects.description"),
    path:
      resolvedLocale === "mr"
        ? `/mr${SITE_ROUTES.projects}`
        : SITE_ROUTES.projects,
  });
}

function ProjectsDirectoryFallback() {
  return (
    <div className="space-y-8" aria-busy="true">
      <div className="h-44 w-full animate-pulse bg-[var(--color-surface)]" />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="aspect-[4/3] w-full animate-pulse bg-[var(--color-surface)]" />
        <div className="aspect-[4/3] w-full animate-pulse bg-[var(--color-surface)]" />
      </div>
    </div>
  );
}

export default async function ProjectsPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : routing.defaultLocale;
  setRequestLocale(locale);

  const [projectsRes, categories, tProjects, tMedia, tNav] = await Promise.all([
    getLiveProjects(),
    getLiveProjectCategories(),
    getTranslations({ locale, namespace: "projects" }),
    getTranslations({ locale, namespace: "media" }),
    getTranslations({ locale, namespace: "navigation" }),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: SITE_ROUTES.home },
          { name: tNav("projects"), path: SITE_ROUTES.projects },
        ])}
      />

      <PageBanner
        eyebrow={tProjects("page.eyebrow")}
        title={tProjects("page.title")}
        description={tProjects("page.description")}
        breadcrumbLabel={tNav("projects")}
        backgroundImageSrc={ZEP_MEDIA_BY_ID["img-037"].src}
        backgroundImageAlt={tMedia("altByAssetId.img-037")}
        backgroundBlurDataURL={ZEP_MEDIA_BY_ID["img-037"].blurDataURL}
      />

      <section className="section-space">
        <Container>
          <Suspense fallback={<ProjectsDirectoryFallback />}>
            <ProjectsDirectory
              projects={projectsRes.data}
              categories={categories}
              unavailable={projectsRes.source === "unavailable"}
              locale={locale}
            />
          </Suspense>
        </Container>
      </section>

      <ArchitecturalConceptsSection />

      <ProjectDesignDossiers />
    </>
  );
}
