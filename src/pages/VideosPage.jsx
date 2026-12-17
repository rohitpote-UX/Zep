import { useLocale, useTranslations } from "use-intl";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata, localizePath } from "@/lib/seo/metadata";
import { PageBanner } from "@/components/sections/PageBanner";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";
import { VideoShowcaseSection } from "@/components/sections/videos/VideoShowcaseSection";
import { JsonLd } from "@/components/seo/JsonLd";

export function getMetadata({ t, locale }) {
  return buildPageMetadata({
    title: t("metadata.videos.title"),
    description: t("metadata.videos.description"),
    path: localizePath(SITE_ROUTES.videos, locale),
  });
}

export function VideosPage() {
  const locale = useLocale();

  const tVideos = useTranslations("videos");
  const tMedia = useTranslations("media");
  const tNav = useTranslations("navigation");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: localizePath(SITE_ROUTES.home, locale) },
          {
            name: tNav("videos"),
            path: localizePath(SITE_ROUTES.videos, locale),
          },
        ])}
      />

      <PageBanner
        eyebrow={tVideos("banner.eyebrow")}
        title={tVideos("banner.title")}
        description={tVideos("banner.description")}
        breadcrumbLabel={tNav("videos")}
        backgroundImageSrc={ZEP_MEDIA_BY_ID["img-034"].src}
        backgroundImageAlt={tMedia("altByAssetId.img-034")}
        backgroundBlurDataURL={ZEP_MEDIA_BY_ID["img-034"].blurDataURL}
        backgroundObjectPosition="50% 35%"
      />

      <VideoShowcaseSection />

      <FinalCtaSection locale={locale} />
    </>
  );
}
