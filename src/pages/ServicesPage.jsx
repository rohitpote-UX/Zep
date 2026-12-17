import { useLocale, useTranslations } from "use-intl";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import {
  ASSET_KEY_BY_SRC,
  ZEP_PROJECT_IDS,
  ZEP_SERVICE_SLUGS,
} from "@/i18n/mappings";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { getProjects, getServices } from "@/lib/content";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata, localizePath } from "@/lib/seo/metadata";
import { PageBanner } from "@/components/sections/PageBanner";
import { ApproachSection } from "@/components/sections/home/ApproachSection";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  Accordion,
  Button,
  Container,
  ImageReveal,
  SectionHeading,
} from "@/components/ui";

export function getMetadata({ t, locale }) {
  return buildPageMetadata({
    title: t("metadata.services.title"),
    description: t("metadata.services.description"),
    path: localizePath(SITE_ROUTES.services, locale),
  });
}

export function ServicesPage() {
  const locale = useLocale();

  const services = getServices();
  const projects = getProjects();
  const tServices = useTranslations("services");
  const tProjects = useTranslations("projects");
  const tMedia = useTranslations("media");
  const tNav = useTranslations("navigation");

  const serviceFaqs = services.flatMap((service) => {
    const knownSlug = ZEP_SERVICE_SLUGS.has(service.slug) ? service.slug : null;

    const serviceTitle = knownSlug
      ? tServices(`items.${knownSlug}.title`)
      : locale === "mr" && service.titleMr
        ? service.titleMr
        : service.title;

    if (knownSlug) {
      return [
        {
          id: service.faqs[0]?.id ?? `${service.id}-faq`,
          subtitle: serviceTitle,
          title: tServices(`items.${knownSlug}.faqQuestion`),
          content: <p>{tServices(`items.${knownSlug}.faqAnswer`)}</p>,
        },
      ];
    }

    const activeFaqs =
      locale === "mr" && service.faqsMr && service.faqsMr.length > 0
        ? service.faqsMr
        : service.faqs;

    return activeFaqs.map((faq) => ({
      id: faq.id,
      subtitle: serviceTitle,
      title: faq.question,
      content: <p>{faq.answer}</p>,
    }));
  });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: localizePath(SITE_ROUTES.home, locale) },
          {
            name: tNav("services"),
            path: localizePath(SITE_ROUTES.services, locale),
          },
        ])}
      />

      <PageBanner
        eyebrow={tServices("section.pageEyebrow")}
        title={tServices("section.title")}
        description={tServices("section.description")}
        breadcrumbLabel={tNav("services")}
        backgroundImageSrc={ZEP_MEDIA_BY_ID["img-029"].src}
        backgroundImageAlt={tMedia("altByAssetId.img-029")}
        backgroundBlurDataURL={ZEP_MEDIA_BY_ID["img-029"].blurDataURL}
      />

      <section className="section-space">
        <Container>
          {services.length === 0 ? (
            <div className="border border-[var(--color-line)] p-8 text-sm text-[var(--color-muted-ink)]">
              {tServices("section.emptyState")}
            </div>
          ) : (
            <div className="space-y-20">
              {services.map((service, index) => {
                const referencedProjects = projects
                  .filter((p) => service.relatedProjectSlugs.includes(p.slug))
                  .slice(0, 2);

                const knownSlug = ZEP_SERVICE_SLUGS.has(service.slug)
                  ? service.slug
                  : null;

                const serviceEyebrow = knownSlug
                  ? tServices(`items.${knownSlug}.eyebrow`)
                  : locale === "mr" && service.eyebrowMr
                    ? service.eyebrowMr
                    : service.eyebrow;
                const serviceTitle = knownSlug
                  ? tServices(`items.${knownSlug}.title`)
                  : locale === "mr" && service.titleMr
                    ? service.titleMr
                    : service.title;
                const serviceSummary = knownSlug
                  ? tServices(`items.${knownSlug}.description`)
                  : locale === "mr" && service.descriptionMr
                    ? service.descriptionMr
                    : service.summary;
                const serviceOverview = knownSlug
                  ? tServices(`items.${knownSlug}.overview`)
                  : locale === "mr" && service.overviewMr
                    ? service.overviewMr
                    : service.overview;
                const deliverables = knownSlug
                  ? [
                      tServices(`items.${knownSlug}.d1`),
                      tServices(`items.${knownSlug}.d2`),
                      tServices(`items.${knownSlug}.d3`),
                    ]
                  : locale === "mr" &&
                      service.deliverablesMr &&
                      service.deliverablesMr.length > 0
                    ? service.deliverablesMr
                    : service.deliverables;

                const assetKey = ASSET_KEY_BY_SRC[service.image.src];
                const resolvedAlt = assetKey
                  ? tMedia(`altByAssetId.${assetKey}`)
                  : `${serviceTitle} — ZEP Construction`;

                return (
                  <article
                    key={service.id}
                    id={service.slug}
                    className="scroll-mt-28 grid grid-cols-1 gap-10 border-t border-[var(--color-line)] pt-12 lg:grid-cols-12 lg:items-start lg:gap-14"
                  >
                    <div className="lg:col-span-6">
                      <ImageReveal
                        src={service.image.src}
                        alt={resolvedAlt}
                        aspectRatio="4 / 3"
                        revealDirection={index % 2 === 0 ? "left" : "right"}
                        blurDataURL={service.image.blurDataURL}
                        fallbackSrc={service.image.fallbackSrc}
                        sizes="(max-width: 1023px) 100vw, 48vw"
                      />
                    </div>

                    <div className="space-y-6 lg:col-span-6">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[var(--color-accent-ink)]">
                          {service.code}
                        </span>
                        <span className="text-eyebrow text-[var(--color-muted-ink)]">
                          {serviceEyebrow}
                        </span>
                      </div>

                      <h2 className="text-h2 text-[var(--color-ink)]">
                        {serviceTitle}
                      </h2>

                      <p className="text-base leading-relaxed text-[var(--color-ink)]">
                        {serviceSummary}
                      </p>
                      {serviceOverview ? (
                        <p className="text-sm leading-relaxed text-[var(--color-muted-ink)]">
                          {serviceOverview.replace(/<[^>]+>/g, " ").trim()}
                        </p>
                      ) : null}

                      {deliverables.length > 0 ? (
                        <div className="border-t border-[var(--color-line)] pt-5">
                          <p className="text-eyebrow mb-3 text-[var(--color-muted-ink)]">
                            {tServices("labels.coreDeliverables")}
                          </p>
                          <ul className="space-y-2 text-sm text-[var(--color-ink)]">
                            {deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-baseline gap-2.5"
                              >
                                <span
                                  aria-hidden="true"
                                  className="text-[var(--color-accent-ink)]"
                                >
                                  —
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      {referencedProjects.length > 0 ? (
                        <div className="border-t border-[var(--color-line)] pt-5">
                          <p className="text-eyebrow mb-3 text-[var(--color-muted-ink)]">
                            {tServices("labels.supportingProjects")}
                          </p>
                          <div className="flex flex-wrap gap-3">
                            {referencedProjects.map((project) => {
                              const projTitle = ZEP_PROJECT_IDS.has(project.id)
                                ? tProjects(`items.${project.id}.title`)
                                : project.title;

                              return (
                                <Link
                                  key={project.id}
                                  to={`${SITE_ROUTES.projects}/${project.slug}`}
                                  className="inline-flex min-h-10 items-center gap-2 border border-[var(--color-line)] px-4 py-2 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
                                >
                                  <span>{projTitle}</span>
                                  <ArrowUpRight
                                    className="h-3.5 w-3.5"
                                    strokeWidth={1.5}
                                  />
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ) : null}

                      <div className="pt-2">
                        <Button
                          href={`${SITE_ROUTES.contact}?service=${encodeURIComponent(
                            service.slug,
                          )}`}
                          variant="outline"
                          size="md"
                          icon={
                            <ArrowUpRight
                              className="h-4 w-4"
                              strokeWidth={1.5}
                            />
                          }
                        >
                          {tServices("actions.discussService", {
                            serviceTitle,
                          })}
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </section>

      <ApproachSection locale={locale} />

      {serviceFaqs.length > 0 ? (
        <section className="section-space">
          <Container size="md">
            <SectionHeading
              eyebrow={tServices("faq.eyebrow")}
              title={tServices("faq.title")}
              alignment="left"
            />
            <div className="mt-10">
              <Accordion items={serviceFaqs} />
            </div>
          </Container>
        </section>
      ) : null}

      <FinalCtaSection locale={locale} />
    </>
  );
}
