import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { VALUE_KEY_BY_ID } from "@/i18n/mappings";
import { SITE_CONTENT } from "@/data/site-content";
import { ZEP_MEDIA_SLOTS } from "@/data/zep-media";
import {
  extractStrengthsAndCerts,
  getLiveAchievements,
  getLiveCompanySnapshot,
  getLiveTeam,
} from "@/lib/api/content-service";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata, isPlaceholderValue } from "@/lib/utils";
import { PageBanner } from "@/components/sections/PageBanner";
import { FounderSection } from "@/components/sections/about/FounderSection";
import { AchievementsSection } from "@/components/sections/home/AchievementsSection";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  ApiStatusNotice,
  Card,
  Container,
  ImageReveal,
  SectionHeading,
} from "@/components/ui";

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
  const tMeta = await getTranslations({ locale: resolvedLocale, namespace: "metadata" });

  return buildPageMetadata({
    title: tMeta("about.title"),
    description: tMeta("about.description"),
    path: resolvedLocale === "mr" ? `/mr${SITE_ROUTES.about}` : SITE_ROUTES.about,
  });
}

export default async function AboutPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : routing.defaultLocale;
  setRequestLocale(locale);

  const [
    companySnap,
    teamRes,
    achievementsRes,
    tAbout,
    tIntro,
    tMission,
    tNav,
    tMedia,
    tCommon,
  ] = await Promise.all([
    getLiveCompanySnapshot(),
    getLiveTeam(),
    getLiveAchievements(),
    getTranslations({ locale, namespace: "about" }),
    getTranslations({ locale, namespace: "home.intro" }),
    getTranslations({ locale, namespace: "mission" }),
    getTranslations({ locale, namespace: "navigation" }),
    getTranslations({ locale, namespace: "media" }),
    getTranslations({ locale, namespace: "common" }),
  ]);

  const { company, raw, source } = companySnap;
  const { certifications } = extractStrengthsAndCerts(raw);
  const brandName = company?.name ?? tCommon("brandName");

  const ownerMember = teamRes.data.find(
    (m) =>
      m.role.toLowerCase().includes("owner") ||
      m.role.toLowerCase().includes("managing")
  );
  const regularTeam = teamRes.data.filter((m) => m.id !== ownerMember?.id);
  const hasRealCity = Boolean(
    company?.location.city && !isPlaceholderValue(company.location.city)
  );
  const resolvedMission =
    locale === "mr"
      ? tMission("statement")
      : raw?.mission && !isPlaceholderValue(raw.mission)
        ? raw.mission
        : tMission("statement");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: SITE_ROUTES.home },
          { name: tNav("about"), path: SITE_ROUTES.about },
        ])}
      />

      <PageBanner
        eyebrow={tIntro("eyebrow")}
        title={`${tIntro("headingLine1")} ${tIntro("headingLine2")}`}
        description={
          locale === "en" &&
          company?.description &&
          !isPlaceholderValue(company.description)
            ? company.description
            : tIntro("lead")
        }
        breadcrumbLabel={tNav("about")}
      />

      {source === "unavailable" ? (
        <section className="pb-14">
          <Container>
            <ApiStatusNotice contextLabel={tAbout("overview.noticeContext")} />
          </Container>
        </section>
      ) : null}

      {/* Company Introduction & History */}
      <section className="pb-[var(--section-space)]">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="space-y-6 lg:col-span-6">
              <p className="text-eyebrow text-[var(--color-accent-ink)]">
                {tAbout("overview.eyebrow")}
              </p>
              <h2 className="text-h2 text-[var(--color-ink)]">
                {hasRealCity && company?.location.country
                  ? tAbout("overview.headingWithCity", {
                      city: company.location.city,
                      country: company.location.country,
                    })
                  : tAbout("overview.headingDefault", { brandName })}
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-ink)]">
                {locale === "en" &&
                raw?.about_content &&
                !isPlaceholderValue(raw.about_content)
                  ? raw.about_content.replace(/<[^>]+>/g, " ").trim()
                  : tIntro("lead")}
              </p>
              {locale === "en" &&
              raw?.history_content &&
              !isPlaceholderValue(raw.history_content) ? (
                <p className="text-sm leading-relaxed text-[var(--color-muted-ink)]">
                  {raw.history_content}
                </p>
              ) : (
                <p className="text-sm leading-relaxed text-[var(--color-muted-ink)]">
                  {tIntro("body")}
                </p>
              )}
            </div>

            <div className="lg:col-span-6">
              <ImageReveal
                src={raw?.intro_image || ZEP_MEDIA_SLOTS.companyIntro.src}
                alt={tMedia("companyIntroAlt")}
                aspectRatio="4 / 3"
                objectPosition={raw?.intro_image ? undefined : "50% 38%"}
                blurDataURL={
                  raw?.intro_image ? undefined : ZEP_MEDIA_SLOTS.companyIntro.blurDataURL
                }
                fallbackSrc={ZEP_MEDIA_SLOTS.companyIntro.fallbackSrc}
                sizes="(max-width: 1023px) 100vw, 48vw"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Vision & Mission */}
      <section
        data-theme="dark"
        className="section-space bg-[#20211F] text-[#F4F1EA]"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-16">
            <div className="border-t border-[rgba(244,241,234,0.18)] pt-8">
              <p className="text-eyebrow mb-4 text-[#C7A982]">
                {tAbout("vision.eyebrow")}
              </p>
              <h2 className="text-h3 text-[#F4F1EA]">
                {locale === "en" && raw?.vision && !isPlaceholderValue(raw.vision)
                  ? raw.vision
                  : tAbout("vision.statement")}
              </h2>
            </div>

            <div className="border-t border-[rgba(244,241,234,0.18)] pt-8">
              <p className="text-eyebrow mb-4 text-[#C7A982]">
                {tMission("heading")}
              </p>
              <h2 className="text-h3 text-[#F4F1EA]">{resolvedMission}</h2>
            </div>
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="section-space">
        <Container>
          <SectionHeading
            eyebrow={tAbout("values.eyebrow")}
            title={tAbout("values.title")}
            alignment="split"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONTENT.story.values.map((value) => {
              const key = VALUE_KEY_BY_ID[value.id];
              const title = key ? tAbout(`values.items.${key}.title`) : value.title;
              const description = key
                ? tAbout(`values.items.${key}.description`)
                : value.description;

              return (
                <Card key={value.id} variant="outlined" padding="md">
                  <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-ink)]">
                    {value.code}
                  </span>
                  <h3 className="text-h3 mt-3 text-[var(--color-ink)]">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm text-[var(--color-muted-ink)]">
                    {description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Owner / Founder Introduction */}
      <FounderSection
        founderName={ownerMember?.name}
        founderRole={ownerMember?.role}
        founderQuote={locale === "en" ? ownerMember?.bio : undefined}
      />

      {/* Leadership & Team */}
      <section className="section-space">
        <Container>
          <SectionHeading
            eyebrow={tAbout("leadership.teamEyebrow")}
            title={tAbout("leadership.teamHeading")}
            alignment="split"
          />

          {teamRes.source === "unavailable" ? (
            <div className="mt-10">
              <ApiStatusNotice contextLabel={tAbout("team.noticeContext")} />
            </div>
          ) : regularTeam.length === 0 ? (
            <Card variant="outlined" padding="lg" className="mt-10">
              <p className="text-sm text-[var(--color-muted-ink)]">
                {tAbout("team.empty")}
              </p>
            </Card>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {regularTeam.map((member) => {
                const isDefaultMock = member.id === "zep-team-01";
                const role = isDefaultMock
                  ? tAbout("team.items.zep-team-01.role")
                  : member.role;
                const bio = isDefaultMock
                  ? tAbout("team.items.zep-team-01.bio", {
                      city: company?.location.city || "[CITY, MAHARASHTRA]",
                    })
                  : member.bio;

                return (
                  <Card key={member.id} variant="outlined" padding="lg">
                    {!member.isPlaceholderProfile ? (
                      <div className="mb-6">
                        <ImageReveal
                          src={member.portrait.src}
                          alt={member.portrait.alt}
                          aspectRatio="4 / 3"
                        />
                      </div>
                    ) : null}
                    <p className="text-eyebrow text-[var(--color-accent-ink)]">
                      {role}
                    </p>
                    <h3 className="text-h3 mt-2 text-[var(--color-ink)]">
                      {member.name}
                    </h3>
                    <p className="mt-3 text-sm text-[var(--color-muted-ink)]">
                      {bio}
                    </p>
                  </Card>
                );
              })}
            </div>
          )}
        </Container>
      </section>

      <AchievementsSection metrics={achievementsRes.data} />

      {/* Certifications & Awards (Only verified items) */}
      <section className="pb-[var(--section-space)]">
        <Container>
          <SectionHeading
            eyebrow={tAbout("credentials.eyebrow")}
            title={tAbout("credentials.title")}
            alignment="left"
          />

          {certifications.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {certifications.map((cert) => (
                <Card key={cert.id} variant="elevated" padding="md">
                  <p className="text-eyebrow text-[var(--color-accent-ink)]">
                    {cert.issuer}
                  </p>
                  <h3 className="text-h3 mt-2 text-[var(--color-ink)]">
                    {cert.title}
                  </h3>
                  {cert.identifier ? (
                    <p className="mt-3 font-mono text-xs text-[var(--color-muted-ink)]">
                      {cert.identifier}
                    </p>
                  ) : null}
                </Card>
              ))}
            </div>
          ) : (
            <Card variant="outlined" padding="lg" className="mt-10">
              <p className="text-eyebrow text-[var(--color-accent-ink)]">
                {tAbout("credentials.statutoryEyebrow")}
              </p>
              <p className="mt-3 text-base text-[var(--color-ink)]">
                {tAbout("credentials.empty")}
              </p>
            </Card>
          )}
        </Container>
      </section>

      <FinalCtaSection locale={locale} />
    </>
  );
}
