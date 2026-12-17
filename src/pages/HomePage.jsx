import { useLocale, useTranslations } from "use-intl";
import { ZEP_MEDIA_BY_ID, ZEP_MEDIA_SLOTS } from "@/data/zep-media";
import {
  getStrengths,
  getAchievements,
  getCompany,
  getFeaturedProjects,
  getGallery,
  getProjects,
  getServices,
  getTestimonials,
} from "@/lib/content";
import { SITE_ROUTES } from "@/lib/constants";
import { buildPageMetadata, localizePath } from "@/lib/seo/metadata";
import { isPlaceholderValue } from "@/lib/utils";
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
import { KaradSection } from "@/components/sections/home/KaradSection";
import { OngoingProjectsSection } from "@/components/sections/home/OngoingProjectsSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { TestimonialsSection } from "@/components/sections/home/TestimonialsSection";
import { WhyZepSection } from "@/components/sections/home/WhyZepSection";

/** Real ZEP photos that rotate behind the hero headline on larger screens. */
const HERO_SLIDE_IDS = ["img-083", "img-029", "img-065"];

export function getMetadata({ t, locale }) {
  return buildPageMetadata({
    title: t("metadata.home.title"),
    description: t("metadata.home.description"),
    path: localizePath(SITE_ROUTES.home, locale),
  });
}

export function HomePage() {
  const locale = useLocale();

  const company = getCompany();
  const featuredProjects = getFeaturedProjects();
  const projects = getProjects();
  const services = getServices();
  const achievements = getAchievements();
  const gallery = getGallery();
  const testimonials = getTestimonials();
  const tHero = useTranslations("home.hero");
  const tIntro = useTranslations("home.intro");
  const tServices = useTranslations("services");
  const tMedia = useTranslations("media");

  return (
    <>
      <HeroSection
        eyebrow={tHero("eyebrow")}
        headlineLine1={tHero("headlineLine1")}
        headlineLine2={tHero("headlineLine2")}
        description={tHero("description")}
        primaryCta={tHero("primaryCta")}
        secondaryCta={tHero("secondaryCta")}
        secondaryHref={SITE_ROUTES.services}
        desktopImageSrc={ZEP_MEDIA_SLOTS.desktopHero.src}
        desktopImageAlt={tMedia("altByAssetId.img-037")}
        mobileImageSrc={ZEP_MEDIA_SLOTS.mobileHero.src}
        mobileFallbackSrc={ZEP_MEDIA_SLOTS.mobileHero.fallbackSrc}
        desktopVideoSrc="/media/hero-desktop.mp4"
        desktopSlides={HERO_SLIDE_IDS.map((id) => ({
          src: ZEP_MEDIA_BY_ID[id].src,
          alt: tMedia(`altByAssetId.${id}`),
        }))}
        caption={tHero("caption")}
        phoneDisplay={company.contact.phoneDisplay}
        phoneTel={company.contact.phoneRaw}
        whatsappDigits={company.contact.whatsappNumber}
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
          company.description &&
          !isPlaceholderValue(company.description)
            ? company.description
            : tIntro("lead")
        }
        body={tIntro("body")}
        ctaLabel={tIntro("cta")}
        imageSrc={ZEP_MEDIA_SLOTS.companyIntro.src}
        imageAlt={tMedia("companyIntroAlt")}
        imageBlurDataURL={ZEP_MEDIA_SLOTS.companyIntro.blurDataURL}
        imageFallbackSrc={ZEP_MEDIA_SLOTS.companyIntro.fallbackSrc}
        imageObjectPosition="50% 38%"
      />

      <AchievementsSection metrics={achievements} />

      <FeaturedProjectsSection projects={featuredProjects} locale={locale} />

      <ServicesSection
        services={services}
        eyebrow={tServices("section.eyebrow")}
        title={tServices("section.title")}
        description={tServices("section.description")}
        ctaLabel={tServices("actions.exploreService")}
        locale={locale}
      />

      <ApproachSection locale={locale} />

      <SiteFilmsSection />

      <OngoingProjectsSection projects={projects} />

      <WhyZepSection
        strengths={getStrengths()}
        imageSrc={ZEP_MEDIA_SLOTS.whyZepStudio.src}
        imageAlt={tMedia("whyZepStudioAlt")}
        imageBlurDataURL={ZEP_MEDIA_SLOTS.whyZepStudio.blurDataURL}
        imageFallbackSrc={ZEP_MEDIA_SLOTS.whyZepStudio.fallbackSrc}
        locale={locale}
      />

      <CatalanVaultSection />

      <GalleryPreviewSection items={gallery} />

      <TestimonialsSection testimonials={testimonials} />

      <KaradSection />

      <FinalCtaSection locale={locale} />
    </>
  );
}
