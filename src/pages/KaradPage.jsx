import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { useLocale, useTranslations } from "use-intl";
import { PageBanner } from "@/components/sections/PageBanner";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container, ProjectCard } from "@/components/ui";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { SITE_ROUTES } from "@/lib/constants";
import { getProjects, getServices } from "@/lib/content";
import { buildPageMetadata, localizePath } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceListSchema,
} from "@/lib/seo/structured-data";

const FAQ_KEYS = ["1", "2", "3", "4", "5"];

export function getMetadata({ t, locale }) {
  return buildPageMetadata({
    title: t("metadata.karad.title"),
    description: t("metadata.karad.description"),
    path: localizePath(SITE_ROUTES.karad, locale),
  });
}

export function KaradPage() {
  const locale = useLocale();
  const t = useTranslations("karad");
  const tNav = useTranslations("navigation");
  const tMedia = useTranslations("media");
  const tServices = useTranslations("services");

  const services = getServices().map(({ slug }) => ({
    slug,
    name: tServices(`items.${slug}.title`),
    description: tServices(`items.${slug}.description`),
  }));
  const faqs = FAQ_KEYS.map((key) => ({
    question: t(`faq.q${key}`),
    answer: t(`faq.a${key}`),
  }));

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: localizePath(SITE_ROUTES.home, locale) },
          {
            name: tNav("karad"),
            path: localizePath(SITE_ROUTES.karad, locale),
          },
        ])}
      />
      <JsonLd data={buildServiceListSchema(services)} />
      <JsonLd data={buildFaqSchema(faqs)} />

      <PageBanner
        eyebrow={t("page.eyebrow")}
        title={t("page.title")}
        description={t("page.description")}
        breadcrumbLabel={tNav("karad")}
        backgroundImageSrc={ZEP_MEDIA_BY_ID["img-037"].src}
        backgroundImageAlt={tMedia("altByAssetId.img-037")}
        backgroundBlurDataURL={ZEP_MEDIA_BY_ID["img-037"].blurDataURL}
      />

      <section className="section-space">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-16">
            <h2 className="text-h2 text-[var(--color-ink)] lg:col-span-5">
              {t("page.introTitle")}
            </h2>
            <div className="space-y-5 text-[var(--color-muted-ink)] lg:col-span-7">
              <p>{t("page.introP1")}</p>
              <p>{t("page.introP2")}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-space bg-[var(--color-sage-tint)]">
        <Container>
          <h2 className="text-h2 text-[var(--color-ink)]">
            {t("page.servicesTitle")}
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {services.map(({ slug, name, description }) => (
              <li key={slug} className="border-t border-[var(--color-line)]">
                <Link
                  to={`${SITE_ROUTES.services}#${slug}`}
                  className="group flex items-start justify-between gap-6 py-6"
                >
                  <span>
                    <span className="text-h3 block text-[var(--color-ink)] group-hover:text-[var(--color-terracotta-ink)]">
                      {name}
                    </span>
                    <span className="mt-2 block text-sm text-[var(--color-muted-ink)]">
                      {description}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-2 h-5 w-5 shrink-0 text-[var(--color-terracotta-ink)]"
                    strokeWidth={1.5}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <h2 className="text-h2 text-[var(--color-ink)]">
            {t("page.projectsTitle")}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
            {getProjects()
              .slice(0, 2)
              .map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
          </div>
        </Container>
      </section>

      <section className="section-space bg-[var(--color-surface)]">
        <Container>
          <h2 className="text-h2 text-[var(--color-ink)]">
            {t("page.faqTitle")}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-x-16 gap-y-10 md:grid-cols-2">
            {faqs.map(({ question, answer }) => (
              <div key={question}>
                <h3 className="text-h3 text-[var(--color-ink)]">{question}</h3>
                <p className="mt-3 text-[var(--color-muted-ink)]">{answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <FinalCtaSection />
    </>
  );
}
