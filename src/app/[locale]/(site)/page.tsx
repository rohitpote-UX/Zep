import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ZEP_MEDIA_BY_ID, ZEP_MEDIA_SLOTS } from "@/data/zep-media";
import {
  extractStrengthsAndCerts,
  getLiveAchievements,
  getLiveCompanySnapshot,
  getLiveFeaturedProjects,
  getLiveGallery,
  getLiveProjects,
  getLiveServices,
  getLiveTestimonials,
} from "@/lib/api/content-service";
import { SITE_ROUTES } from "@/lib/constants";
import { buildPageMetadata, isPlaceholderValue } from "@/lib/utils";
import { AchievementsSection } from "@/components/sections/home/AchievementsSection";
import { ApproachSection } from "@/components/sections/home/ApproachSection";
import { CatalanVaultSection } from "@/components/sections/home/CatalanVaultSection";
import { CompanyIntroSection } from "@/components/sections/home/CompanyIntroSection";
import { FeaturedProjectsSection } from "@/components/sections/home/FeaturedProjectsSection";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";
import { GalleryPreviewSection } from "@/components/sections/home/GalleryPreviewSection";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { HeroStats } from "@/components/sections/home/HeroStats";
import { HeroTrustStrip } from "@/components/sections/home/HeroTrustStrip";
import { PhotoRibbon } from "@/components/sections/home/PhotoRibbon";
import { SiteFilmsSection } from "@/components/sections/home/SiteFilmsSection";
import { OngoingProjectsSection } from "@/components/sections/home/OngoingProjectsSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { WhyZepSection } from "@/components/sections/home/WhyZepSection";

export const dynamic = "force-dynamic";

/** Real ZEP photos that rotate behind the hero headline on larger screens. */
const HERO_SLIDE_IDS = ["img-083", "img-029", "img-065"] as const;

export async function generateMetadata({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const [{ raw }, tMeta] = await Promise.all([
    getLiveCompanySnapshot(),
    getTranslations({ locale: resolvedLocale, namespace: "metadata" }),
  ]);

  return buildPageMetadata({
    title:
      resolvedLocale === "mr"
        ? tMeta("home.title")
        : raw?.seo?.title || tMeta("home.title"),
    description:
      resolvedLocale === "mr"
        ? tMeta("home.description")
        : raw?.seo?.description || tMeta("home.description"),
    path: resolvedLocale === "mr" ? "/mr" : "/",
    image: raw?.seo?.image,
  });
}

export default async function HomePage({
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
    featuredRes,
    allProjectsRes,
    servicesRes,
    achievementsRes,
    galleryRes,
    testimonialsRes,
    tHero,
    tIntro,
    tServices,
    tMedia,
  ] = await Promise.all([
    getLiveCompanySnapshot(),
    getLiveFeaturedProjects(),
    getLiveProjects(),
    getLiveServices(),
    getLiveAchievements(),
    getLiveGallery(),
    getLiveTestimonials(),
    getTranslations({ locale, namespace: "home.hero" }),
    getTranslations({ locale, namespace: "home.intro" }),
    getTranslations({ locale, namespace: "services" }),
    getTranslations({ locale, namespace: "media" }),
  ]);

  const { company, raw } = companySnap;
  const { strengths } = extractStrengthsAndCerts(raw);

  const hasCustomApiHero = Boolean(
    locale === "en" && raw?.hero?.headline && !isPlaceholderValue(raw.hero.headline)
  );
  const apiHeadlineParts =
    hasCustomApiHero && raw?.hero?.headline
      ? raw.hero.headline.split(/\r?\n|(?<=\.)\s+/).filter(Boolean)
      : [];

  const headlineLine1 = apiHeadlineParts[0] ?? tHero("headlineLine1");
  const headlineLine2 =
    apiHeadlineParts.length > 0
      ? apiHeadlineParts.slice(1).join(" ") || undefined
      : tHero("headlineLine2");

  return (
    <>
      <HeroSection
        eyebrow={tHero("eyebrow")}
        headlineLine1={headlineLine1}
        headlineLine2={headlineLine2}
        description={
          locale === "en" &&
          raw?.hero?.subheadline &&
          !isPlaceholderValue(raw.hero.subheadline)
            ? raw.hero.subheadline
            : tHero("description")
        }
        primaryCta={
          locale === "en" &&
          raw?.hero?.primary_cta &&
          !isPlaceholderValue(raw.hero.primary_cta)
            ? raw.hero.primary_cta
            : tHero("primaryCta")
        }
        secondaryCta={tHero("secondaryCta")}
        secondaryHref={SITE_ROUTES.services}
        desktopImageSrc={
          raw?.hero?.image || ZEP_MEDIA_SLOTS.desktopHero.src
        }
        desktopImageAlt={tMedia("altByAssetId.img-037")}
        mobileImageSrc={
          raw?.hero?.mobile_image || ZEP_MEDIA_SLOTS.mobileHero.src
        }
        mobileImageAlt={tMedia("altByAssetId.img-108")}
        mobileFallbackSrc={ZEP_MEDIA_SLOTS.mobileHero.fallbackSrc}
        desktopVideoSrc={raw?.hero?.video ?? "/videos/hero-desktop.mp4"}
        desktopSlides={
          raw?.hero?.image
            ? []
            : HERO_SLIDE_IDS.map((id) => ({
                src: ZEP_MEDIA_BY_ID[id].src,
                alt: tMedia(`altByAssetId.${id}`),
              }))
        }
        caption={tHero("caption")}
        phoneDisplay={company?.contact.phoneDisplay}
        phoneTel={company?.contact.phoneRaw}
        whatsappDigits={company?.contact.whatsappNumber}
      />

      <HeroStats variant="mobileBand" />

      <HeroTrustStrip />

      <PhotoRibbon />

      <CompanyIntroSection
        eyebrow={tIntro("eyebrow")}
        headingLine1={tIntro("headingLine1")}
        headingLine2={tIntro("headingLine2")}
        introLead={
          locale === "en" &&
          company?.description &&
          !isPlaceholderValue(company.description)
            ? company.description
            : tIntro("lead")
        }
        body={
          locale === "en" &&
          raw?.about_content &&
          !isPlaceholderValue(raw.about_content)
            ? raw.about_content.replace(/<[^>]+>/g, " ").trim()
            : tIntro("body")
        }
        ctaLabel={tIntro("cta")}
        imageSrc={raw?.intro_image || ZEP_MEDIA_SLOTS.companyIntro.src}
        imageAlt={tMedia("companyIntroAlt")}
        imageBlurDataURL={
          raw?.intro_image ? undefined : ZEP_MEDIA_SLOTS.companyIntro.blurDataURL
        }
        imageFallbackSrc={ZEP_MEDIA_SLOTS.companyIntro.fallbackSrc}
        imageObjectPosition={raw?.intro_image ? undefined : "50% 38%"}
      />

      <AchievementsSection metrics={achievementsRes.data} />

      <FeaturedProjectsSection
        projects={featuredRes.data}
        unavailable={featuredRes.source === "unavailable"}
        locale={locale}
      />

      <ServicesSection
        services={servicesRes.data}
        unavailable={servicesRes.source === "unavailable"}
        eyebrow={tServices("section.eyebrow")}
        title={tServices("section.title")}
        description={tServices("section.description")}
        ctaLabel={tServices("actions.exploreService")}
        locale={locale}
      />

      <ApproachSection locale={locale} />

      <SiteFilmsSection />

      <OngoingProjectsSection projects={allProjectsRes.data} />

      <WhyZepSection
        strengths={strengths}
        imageSrc={raw?.studio_detail_image || ZEP_MEDIA_SLOTS.whyZepStudio.src}
        imageAlt={tMedia("whyZepStudioAlt")}
        imageBlurDataURL={
          raw?.studio_detail_image
            ? undefined
            : ZEP_MEDIA_SLOTS.whyZepStudio.blurDataURL
        }
        imageFallbackSrc={ZEP_MEDIA_SLOTS.whyZepStudio.fallbackSrc}
        locale={locale}
      />

      <CatalanVaultSection />

      <GalleryPreviewSection items={galleryRes.data} />

      <TestimonialsSection testimonials={testimonialsRes.data} />

      <FinalCtaSection locale={locale} />
    </>
  );
}
