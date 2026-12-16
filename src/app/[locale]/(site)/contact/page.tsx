import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowUpRight, MapPin } from "lucide-react";
import { routing } from "@/i18n/routing";
import { zepContact } from "@/data/zep";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import {
  getLiveCompanySnapshot,
  getLiveServices,
} from "@/lib/api/content-service";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import {
  buildPageMetadata,
  buildSafeMailtoHref,
  buildSafeTelHref,
  buildSafeWhatsAppHref,
  isPlaceholderValue,
} from "@/lib/utils";
import { ContactInquiryForm } from "@/components/forms/ContactInquiryForm";
import { PageBanner } from "@/components/sections/PageBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { Card, Container } from "@/components/ui";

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
    title: tMeta("contact.title"),
    description: tMeta("contact.description"),
    path:
      resolvedLocale === "mr"
        ? `/mr${SITE_ROUTES.contact}`
        : SITE_ROUTES.contact,
  });
}

export default async function ContactPage({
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

  const [companySnap, servicesRes, tNav, tMedia, tContact, tCommon, tAcc] =
    await Promise.all([
      getLiveCompanySnapshot(),
      getLiveServices(),
      getTranslations("navigation"),
      getTranslations("media"),
      getTranslations("contact"),
      getTranslations("common"),
      getTranslations("accessibility"),
    ]);

  const { company } = companySnap;
  const brandName = company?.name ?? tCommon("brandName");
  const phoneEntries =
    company?.contact.phones && company.contact.phones.length > 0
      ? company.contact.phones
      : zepContact.phones;
  const publicOrEmpty = (value: string | undefined) =>
    value && !isPlaceholderValue(value) ? value : "";
  const emailDisplay = publicOrEmpty(company?.contact.email || zepContact.email);
  const mailtoHref = emailDisplay ? buildSafeMailtoHref(emailDisplay) : null;
  const addressLine1 = publicOrEmpty(
    company?.location.addressLine1 || zepContact.address
  );
  const city =
    publicOrEmpty(company?.location.city || zepContact.city) ||
    tCommon("region");
  const country = company?.location.country || zepContact.country;
  const hasMapEmbed = Boolean(
    company?.location.mapEmbedUrl &&
      !isPlaceholderValue(company.location.mapEmbedUrl)
  );
  const hasMapLink = Boolean(
    company?.location.mapExternalUrl &&
      !isPlaceholderValue(company.location.mapExternalUrl)
  );

  const resolvePhoneLabel = (label: string) => {
    const normalized = label.trim().toLowerCase();
    if (normalized === "primary") {
      return tContact("phoneLabels.primary");
    }
    if (normalized === "secondary") {
      return tContact("phoneLabels.secondary");
    }
    return label;
  };

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: `${routePrefix || "/"}` },
          {
            name: tNav("contact"),
            path: `${routePrefix}${SITE_ROUTES.contact}`,
          },
        ])}
      />

      <PageBanner
        eyebrow={tContact("page.eyebrow")}
        title={tContact("page.title")}
        description={tContact("page.description", { brandName })}
        breadcrumbLabel={tNav("contact")}
        backgroundImageSrc={ZEP_MEDIA_BY_ID["img-108"].src}
        backgroundImageAlt={tMedia("altByAssetId.img-108")}
        backgroundBlurDataURL={ZEP_MEDIA_BY_ID["img-108"].blurDataURL}
        backgroundObjectPosition="50% 42%"
      />

      <section id="inquiry" className="section-space">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-4">
              <Card variant="outlined" padding="lg" className="space-y-6">
                <div>
                  <p className="text-eyebrow text-[var(--color-accent-ink)]">
                    {tContact("headOffice")}
                  </p>
                  <address className="mt-3 not-italic text-sm leading-relaxed text-[var(--color-muted-ink)]">
                    <p className="font-semibold text-[var(--color-ink)]">
                      {brandName}
                    </p>
                    {addressLine1 ? <p>{addressLine1}</p> : null}
                    {company?.location.addressLine2 ? (
                      <p>{company.location.addressLine2}</p>
                    ) : null}
                    {city || country ? (
                      <p>
                        {[city, country].filter(Boolean).join(", ")}{" "}
                        {company?.location.postalCode}
                      </p>
                    ) : null}
                  </address>
                </div>

                <dl className="space-y-4 border-t border-[var(--color-line)] pt-5 text-sm">
                  {phoneEntries.length > 0 ? (
                    <div>
                      <dt className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted-ink)]">
                        {tContact("whatsappEnquiry")}
                      </dt>
                      <dd className="mt-1 flex flex-col gap-1.5 font-medium text-[var(--color-ink)]">
                        <span className="text-xs font-normal text-[var(--color-muted-ink)]">
                          {tContact("directWhatsappHint")}
                        </span>
                        {phoneEntries.map((entry) => {
                          const entryWaHref =
                            entry.whatsapp ||
                            buildSafeWhatsAppHref(
                              entry.whatsappDigits ?? entry.tel,
                              tContact("whatsappPrefill", { brandName })
                            );
                          return entryWaHref ? (
                            <a
                              key={`contact-wa-${entry.display}`}
                              href={entryWaHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 hover:text-[var(--color-accent-ink)]"
                            >
                              <span>
                                {tContact("whatsappPrefix", {
                                  phone: entry.display,
                                })}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </a>
                          ) : (
                            <span key={`contact-wa-${entry.display}`}>
                              {entry.display}
                            </span>
                          );
                        })}
                      </dd>
                    </div>
                  ) : null}

                  {phoneEntries.length > 0 ? (
                    <div>
                      <dt className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted-ink)]">
                        {tContact("telephoneLabel")}
                      </dt>
                      <dd className="mt-1 flex flex-col gap-1 font-medium text-[var(--color-ink)]">
                        {phoneEntries.map((entry) => {
                          const entryTelHref = buildSafeTelHref(entry.tel);
                          const displayLabel = resolvePhoneLabel(entry.label);
                          return entryTelHref ? (
                            <a
                              key={`contact-tel-${entry.display}`}
                              href={entryTelHref}
                              className="hover:text-[var(--color-accent-ink)]"
                            >
                              {entry.display} ({displayLabel})
                            </a>
                          ) : (
                            <span key={`contact-tel-${entry.display}`}>
                              {entry.display} ({displayLabel})
                            </span>
                          );
                        })}
                      </dd>
                    </div>
                  ) : null}

                  {emailDisplay ? (
                    <div>
                      <dt className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted-ink)]">
                        {tCommon("email")}
                      </dt>
                      <dd className="mt-1 font-medium text-[var(--color-ink)]">
                        {mailtoHref ? (
                          <a
                            href={mailtoHref}
                            className="hover:text-[var(--color-accent-ink)]"
                          >
                            {emailDisplay}
                          </a>
                        ) : (
                          emailDisplay
                        )}
                      </dd>
                    </div>
                  ) : null}

                  {company?.contact.studioHours ? (
                    <div>
                      <dt className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted-ink)]">
                        {tContact("studioHours")}
                      </dt>
                      <dd className="mt-1 text-[var(--color-muted-ink)]">
                        {company.contact.studioHours}
                      </dd>
                    </div>
                  ) : null}
                </dl>

                <div className="border-t border-[var(--color-line)] pt-5">
                  {hasMapEmbed && company ? (
                    <div className="aspect-[4/3] w-full overflow-hidden border border-[var(--color-line)]">
                      <iframe
                        title={tAcc("officeMap", { brandName })}
                        src={company.location.mapEmbedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-full w-full border-0"
                      />
                    </div>
                  ) : hasMapLink && company ? (
                    <a
                      href={company.location.mapExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ink)] hover:text-[var(--color-accent-ink)]"
                    >
                      <MapPin className="h-4 w-4" strokeWidth={1.5} />
                      <span>{tContact("openGoogleMaps")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  ) : (
                    <div className="flex items-start gap-3 border border-[var(--color-line)] bg-[var(--color-surface)]/55 p-4 text-xs text-[var(--color-muted-ink)]">
                      <MapPin
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-ink)]"
                        strokeWidth={1.5}
                      />
                      <p>{tContact("mapPlaceholderNotice")}</p>
                    </div>
                  )}
                </div>
              </Card>
            </div>

            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="h-96 animate-pulse bg-[var(--color-surface)]" />
                }
              >
                <ContactInquiryForm
                  services={servicesRes.data}
                  contactEmail={company?.contact.email}
                  companyName={brandName}
                />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
