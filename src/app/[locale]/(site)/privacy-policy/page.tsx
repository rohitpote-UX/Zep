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
    title: tMeta("privacy.title"),
    description: tMeta("privacy.description"),
    path:
      resolvedLocale === "mr"
        ? `/mr${SITE_ROUTES.privacyPolicy}`
        : SITE_ROUTES.privacyPolicy,
  });
}

export default async function PrivacyPolicyPage({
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
  const { privacyPolicy } = SITE_CONTENT.legal;

  const sections = [
    {
      id: "privacy-1",
      heading: tLegal("privacy.s1Heading"),
      body: tLegal("privacy.s1Body", { brandName }),
    },
    {
      id: "privacy-2",
      heading: tLegal("privacy.s2Heading"),
      body: tLegal("privacy.s2Body"),
    },
    {
      id: "privacy-3",
      heading: tLegal("privacy.s3Heading"),
      body: tLegal("privacy.s3Body", { city, country, registrationNumber }),
    },
  ];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: `${routePrefix || "/"}` },
          {
            name: tNav("privacyPolicy"),
            path: `${routePrefix}${SITE_ROUTES.privacyPolicy}`,
          },
        ])}
      />

      <PageBanner
        eyebrow={tLegal("eyebrow")}
        title={tLegal("privacy.title")}
        description={tLegal("privacy.description", { brandName })}
        breadcrumbLabel={tNav("privacyPolicy")}
      />

      <section className="pb-[var(--section-space)]">
        <Container size="sm">
          {!privacyPolicy.approved ? (
            <div className="mb-10 border border-[var(--color-line)] bg-[var(--color-surface)] p-5 text-sm text-[var(--color-muted-ink)]">
              <Badge variant="stone" className="mb-3">
                {tLegal("draftBadge")}
              </Badge>
              <p>{tLegal("privacy.draftNote")}</p>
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
