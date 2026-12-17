import { useLocale, useTranslations } from "use-intl";
import { VALUE_KEY_BY_ID } from "@/i18n/mappings";
import { SITE_CONTENT } from "@/data/site-content";
import { ZEP_MEDIA_BY_ID, ZEP_MEDIA_SLOTS } from "@/data/zep-media";
import {
  getCertifications,
  getAchievements,
  getCompany,
  getTeam,
} from "@/lib/content";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata, localizePath } from "@/lib/seo/metadata";
import { isPlaceholderValue } from "@/lib/utils";
import { PageBanner } from "@/components/sections/PageBanner";
import { FounderSection } from "@/components/sections/about/FounderSection";
import { AchievementsSection } from "@/components/sections/home/AchievementsSection";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { Card, Container, ImageReveal, SectionHeading } from "@/components/ui";

export function getMetadata({ t, locale }) {
  return buildPageMetadata({
    title: t("metadata.about.title"),
    description: t("metadata.about.description"),
    path: localizePath(SITE_ROUTES.about, locale),
  });
}

export function AboutPage() {
  const locale = useLocale();

  const company = getCompany();
  const team = getTeam();
  const achievements = getAchievements();
  const tAbout = useTranslations("about");
  const tCommon = useTranslations("common");
  const tIntro = useTranslations("home.intro");
  const tMission = useTranslations("mission");
  const tNav = useTranslations("navigation");
  const tMedia = useTranslations("media");

  const certifications = getCertifications();

  const ownerMember = team.find(
    (m) =>
      m.role.toLowerCase().includes("owner") ||
      m.role.toLowerCase().includes("managing"),
  );
  // Only real, published team profiles are shown to visitors.
  const regularTeam = team.filter(
    (m) =>
      m.id !== ownerMember?.id &&
      !m.isPlaceholderProfile &&
      !isPlaceholderValue(m.name),
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: localizePath(SITE_ROUTES.home, locale) },
          {
            name: tNav("about"),
            path: localizePath(SITE_ROUTES.about, locale),
          },
        ])}
      />

      <PageBanner
        eyebrow={tIntro("eyebrow")}
        title={`${tIntro("headingLine1")} ${tIntro("headingLine2")}`}
        description={
          locale === "en" &&
          company.description &&
          !isPlaceholderValue(company.description)
            ? company.description
            : tIntro("lead")
        }
        breadcrumbLabel={tNav("about")}
        backgroundImageSrc={ZEP_MEDIA_BY_ID["img-019"].src}
        backgroundImageAlt={tMedia("altByAssetId.img-019")}
        backgroundBlurDataURL={ZEP_MEDIA_BY_ID["img-019"].blurDataURL}
        backgroundObjectPosition="50% 35%"
      />

      {/* Company Introduction & History */}
      <section className="section-space">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="space-y-6 lg:col-span-6">
              <p className="text-eyebrow text-[var(--color-accent-ink)]">
                {tAbout("overview.eyebrow")}
              </p>
              <h2 className="text-h2 text-[var(--color-ink)]">
                {tAbout("overview.headingWithCity", {
                  city: tCommon("city"),
                  country: tCommon("country"),
                })}
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-ink)]">
                {tIntro("lead")}
              </p>
              <p className="text-sm leading-relaxed text-[var(--color-muted-ink)]">
                {tIntro("body")}
              </p>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal
                src={ZEP_MEDIA_SLOTS.companyIntro.src}
                alt={tMedia("companyIntroAlt")}
                aspectRatio="4 / 3"
                objectPosition="50% 38%"
                blurDataURL={ZEP_MEDIA_SLOTS.companyIntro.blurDataURL}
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
                {tAbout("vision.statement")}
              </h2>
            </div>

            <div className="border-t border-[rgba(244,241,234,0.18)] pt-8">
              <p className="text-eyebrow mb-4 text-[#C7A982]">
                {tMission("heading")}
              </p>
              <h2 className="text-h3 text-[#F4F1EA]">
                {tMission("statement")}
              </h2>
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
              const title = key
                ? tAbout(`values.items.${key}.title`)
                : value.title;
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

      {/* Leadership & Team (hidden until real profiles are published) */}
      {regularTeam.length > 0 ? (
        <section className="section-space">
          <Container>
            <SectionHeading
              eyebrow={tAbout("leadership.teamEyebrow")}
              title={tAbout("leadership.teamHeading")}
              alignment="split"
            />

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {regularTeam.map((member) => {
                const isDefaultMock = member.id === "zep-team-01";
                const role = isDefaultMock
                  ? tAbout("team.items.zep-team-01.role")
                  : member.role;
                const bio = isDefaultMock
                  ? tAbout("team.items.zep-team-01.bio", {
                      city: tCommon("city"),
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
          </Container>
        </section>
      ) : null}

      <AchievementsSection metrics={achievements} />

      {/* Certifications & Awards (shown only once verified items exist) */}
      {certifications.length > 0 ? (
        <section className="pb-[var(--section-space)]">
          <Container>
            <SectionHeading
              eyebrow={tAbout("credentials.eyebrow")}
              title={tAbout("credentials.title")}
              alignment="left"
            />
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
          </Container>
        </section>
      ) : null}

      <FinalCtaSection locale={locale} />
    </>
  );
}
