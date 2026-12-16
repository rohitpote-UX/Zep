import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SITE_CONTENT } from "@/data/site-content";
import { zepContact } from "@/data/zep";
import { getLiveCompanySnapshot } from "@/lib/api/content-service";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata, isPlaceholderValue } from "@/lib/utils";
import { PageBanner } from "@/components/sections/PageBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge, Container } from "@/components/ui";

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
    title: tMeta("terms.title"),
    description: tMeta("terms.description"),
    path:
      resolvedLocale === "mr" ? `/mr${SITE_ROUTES.terms}` : SITE_ROUTES.terms,
  });
}

export default async function TermsPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!hasLocale(routing.locales, rawLocale)) {
    notFound();
  }
  setRequestLocale(rawLocale);
  const routePrefix = rawLocale === "mr" ? "/mr" : "";

  const [{ company }, tNav, tLegal, tCommon] = await Promise.all([
    getLiveCompanySnapshot(),
    getTranslations("navigation"),
    getTranslations("legal"),
    getTranslations("common"),
  ]);

  const brandName = company?.name ?? tCommon("brandName");
  const rawCity = company?.location.city || zepContact.city;
  const city = isPlaceholderValue(rawCity) ? tCommon("region") : rawCity;
  const country = company?.location.country ?? zepContact.country;
  const rawRegistration = company?.registrationNumber ?? "";
  const registrationNumber = isPlaceholderValue(rawRegistration)
    ? tLegal("registrationOnRequest")
    : rawRegistration;
  const { terms } = SITE_CONTENT.legal;

  const sections = [
    {
      id: "terms-1",
      heading: tLegal("terms.s1Heading"),
      body: tLegal("terms.s1Body", { brandName }),
    },
    {
      id: "terms-2",
      heading: tLegal("terms.s2Heading"),
      body: tLegal("terms.s2Body", { brandName }),
    },
    {
      id: "terms-3",
      heading: tLegal("terms.s3Heading"),
      body: tLegal("terms.s3Body", { city, country, registrationNumber }),
    },
  ];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: `${routePrefix || "/"}` },
          { name: tNav("terms"), path: `${routePrefix}${SITE_ROUTES.terms}` },
        ])}
      />

      <PageBanner
        eyebrow={tLegal("eyebrow")}
        title={tLegal("terms.title")}
        description={tLegal("terms.description", { brandName })}
        breadcrumbLabel={tNav("terms")}
      />

      <section className="pb-[var(--section-space)]">
        <Container size="sm">
          {!terms.approved ? (
            <div className="mb-10 border border-[var(--color-line)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-muted-ink)]">
              <Badge variant="stone" className="mb-3">
                {tLegal("draftBadge")}
              </Badge>
              <p>{tLegal("terms.draftNote")}</p>
            </div>
          ) : null}

          <div className="space-y-10 text-[var(--color-muted-ink)]">
            {sections.map((section) => (
              <section key={section.id} className="space-y-3">
                <h2 className="text-h3 text-[var(--color-ink)]">
                  {section.heading}
                </h2>
                <p className="leading-relaxed">{section.body}</p>
              </section>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
