import { useLocale, useTranslations } from "use-intl";
import { SITE_CONTENT } from "@/data/site-content";
import { getCompany } from "@/lib/content";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata, localizePath } from "@/lib/seo/metadata";
import { isPlaceholderValue } from "@/lib/utils";
import { PageBanner } from "@/components/sections/PageBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge, Container } from "@/components/ui";

export function getMetadata({ t, locale }) {
  return buildPageMetadata({
    title: t("metadata.privacy.title"),
    description: t("metadata.privacy.description"),
    path: localizePath(SITE_ROUTES.privacyPolicy, locale),
  });
}

export function PrivacyPolicyPage() {
  const locale = useLocale();

  const company = getCompany();
  const tNav = useTranslations("navigation");
  const tLegal = useTranslations("legal");
  const tCommon = useTranslations("common");

  const brandName = company.name;
  const city = tCommon("city");
  const country = tCommon("country");
  const rawRegistration = company.registrationNumber ?? "";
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
          { name: tNav("home"), path: localizePath(SITE_ROUTES.home, locale) },
          {
            name: tNav("privacyPolicy"),
            path: localizePath(SITE_ROUTES.privacyPolicy, locale),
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
