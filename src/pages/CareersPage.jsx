import { useLocale, useTranslations } from "use-intl";
import { ArrowUpRight } from "lucide-react";
import { CULTURE_KEY_BY_ID } from "@/i18n/mappings";
import { SITE_CONTENT } from "@/data/site-content";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { getCareers, getCompany } from "@/lib/content";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata, localizePath } from "@/lib/seo/metadata";
import { CareerApplicationForm } from "@/components/forms/CareerApplicationForm";
import { PageBanner } from "@/components/sections/PageBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  Accordion,
  Badge,
  Button,
  Card,
  Container,
  SectionHeading,
} from "@/components/ui";

export function getMetadata({ t, locale }) {
  return buildPageMetadata({
    title: t("metadata.careers.title"),
    description: t("metadata.careers.description"),
    path: localizePath(SITE_ROUTES.careers, locale),
  });
}

export function CareersPage() {
  const locale = useLocale();

  const { openings, speculativeEnabled } = getCareers();
  const company = getCompany();
  const tNav = useTranslations("navigation");
  const tMedia = useTranslations("media");
  const tCareers = useTranslations("careers");
  const tCommon = useTranslations("common");

  const brandName = company.name;

  const openingAccordionItems = openings.map((job) => ({
    id: job.id,
    subtitle: `${job.department} · ${job.location} · ${job.type}`,
    title: job.title,
    content: (
      <div className="space-y-6">
        <p>{job.summary}</p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {job.responsibilities.length > 0 ? (
            <div>
              <p className="text-eyebrow mb-2 text-[var(--color-ink)]">
                {tCareers("openings.responsibilities")}
              </p>
              <ul className="space-y-1.5 text-sm">
                {job.responsibilities.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {job.requirements.length > 0 ? (
            <div>
              <p className="text-eyebrow mb-2 text-[var(--color-ink)]">
                {tCareers("openings.requirements")}
              </p>
              <ul className="space-y-1.5 text-sm">
                {job.requirements.map((item) => (
                  <li key={item}>— {item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    ),
  }));

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: localizePath(SITE_ROUTES.home, locale) },
          {
            name: tNav("careers"),
            path: localizePath(SITE_ROUTES.careers, locale),
          },
        ])}
      />

      <PageBanner
        eyebrow={tCareers("page.eyebrow")}
        title={tCareers("page.title")}
        description={tCareers("page.description", { brandName })}
        breadcrumbLabel={tNav("careers")}
        backgroundImageSrc={ZEP_MEDIA_BY_ID["img-014"].src}
        backgroundImageAlt={tMedia("altByAssetId.img-014")}
        backgroundBlurDataURL={ZEP_MEDIA_BY_ID["img-014"].blurDataURL}
        backgroundObjectPosition="50% 25%"
      />

      <section className="section-space">
        <Container>
          <SectionHeading
            eyebrow={tCareers("culture.eyebrow")}
            title={tCareers("culture.title")}
            alignment="split"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SITE_CONTENT.careers.culturePoints.map((point) => {
              const cultKey = CULTURE_KEY_BY_ID[point.id];
              return (
                <Card key={point.id} variant="elevated" padding="lg">
                  <h2 className="text-h3 text-[var(--color-ink)]">
                    {cultKey
                      ? tCareers(`culture.items.${cultKey}.title`)
                      : point.title}
                  </h2>
                  <p className="mt-3 text-sm text-[var(--color-muted-ink)]">
                    {cultKey
                      ? tCareers(`culture.items.${cultKey}.description`)
                      : point.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="pb-[var(--section-space)]">
        <Container size="md">
          {openings.length > 0 ? (
            <div className="space-y-14">
              <div className="space-y-8">
                <SectionHeading
                  eyebrow={tCareers("openings.availableEyebrow")}
                  title={tCareers("openings.availableTitle")}
                  alignment="left"
                />
                <Accordion items={openingAccordionItems} />
              </div>

              <div className="space-y-6">
                <SectionHeading
                  eyebrow={tCareers("openings.applyEyebrow")}
                  title={tCareers("openings.applyTitle")}
                  description={tCareers("openings.applyDescription")}
                  alignment="left"
                />
                <CareerApplicationForm openings={openings} />
              </div>
            </div>
          ) : (
            <div className="space-y-10">
              <Card variant="outlined" padding="lg" className="space-y-6">
                <Badge variant="stone">{tCareers("openings.emptyBadge")}</Badge>
                <h2 className="text-h2 text-[var(--color-ink)]">
                  {tCareers("openings.emptyTitle")}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--color-muted-ink)]">
                  {tCareers("openings.emptyBaseBody", { brandName })}{" "}
                  {speculativeEnabled
                    ? tCareers("openings.emptySpeculativeYes")
                    : tCareers("openings.emptySpeculativeNo")}
                </p>
                {!speculativeEnabled ? (
                  <Button
                    href={SITE_ROUTES.contact}
                    variant="outline"
                    size="md"
                    icon={
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    }
                  >
                    {tCommon("contactStudio")}
                  </Button>
                ) : null}
              </Card>

              {speculativeEnabled ? (
                <CareerApplicationForm openings={[]} />
              ) : null}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
