import { useLocale, useTranslations } from "use-intl";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { getProjectCategories, getProjects } from "@/lib/content";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata, localizePath } from "@/lib/seo/metadata";
import { PageBanner } from "@/components/sections/PageBanner";
import { ArchitecturalConceptsSection } from "@/components/sections/projects/ArchitecturalConceptsSection";
import { ProjectDesignDossiers } from "@/components/sections/projects/ProjectDesignDossiers";
import { ProjectsDirectory } from "@/components/sections/projects/ProjectsDirectory";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui";

export function getMetadata({ t, locale }) {
  return buildPageMetadata({
    title: t("metadata.projects.title"),
    description: t("metadata.projects.description"),
    path: localizePath(SITE_ROUTES.projects, locale),
  });
}

export function ProjectsPage() {
  const locale = useLocale();

  const projects = getProjects();
  const categories = getProjectCategories();
  const tProjects = useTranslations("projects");
  const tMedia = useTranslations("media");
  const tNav = useTranslations("navigation");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: localizePath(SITE_ROUTES.home, locale) },
          {
            name: tNav("projects"),
            path: localizePath(SITE_ROUTES.projects, locale),
          },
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
          <ProjectsDirectory
            projects={projects}
            categories={categories}
            locale={locale}
          />
        </Container>
      </section>

      <ArchitecturalConceptsSection />

      <ProjectDesignDossiers />
    </>
  );
}
