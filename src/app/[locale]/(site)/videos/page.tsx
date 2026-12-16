import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata } from "@/lib/utils";
import { PageBanner } from "@/components/sections/PageBanner";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";
import { VideoShowcaseSection } from "@/components/sections/videos/VideoShowcaseSection";
import { JsonLd } from "@/components/seo/JsonLd";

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
    title: tMeta("videos.title"),
    description: tMeta("videos.description"),
    path:
      resolvedLocale === "mr"
        ? `/mr${SITE_ROUTES.videos}`
        : SITE_ROUTES.videos,
  });
}

export default async function VideosPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : routing.defaultLocale;
  setRequestLocale(locale);

  const [tVideos, tMedia, tNav] = await Promise.all([
    getTranslations({ locale, namespace: "videos" }),
    getTranslations({ locale, namespace: "media" }),
    getTranslations({ locale, namespace: "navigation" }),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: SITE_ROUTES.home },
          { name: tNav("videos"), path: SITE_ROUTES.videos },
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
