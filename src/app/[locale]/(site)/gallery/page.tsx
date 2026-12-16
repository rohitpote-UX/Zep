import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { getLiveGallery } from "@/lib/api/content-service";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata } from "@/lib/utils";
import { PageBanner } from "@/components/sections/PageBanner";
import { GalleryAwwwardsShowcase } from "@/components/sections/gallery/GalleryAwwwardsShowcase";
import { GalleryDirectory } from "@/components/sections/gallery/GalleryDirectory";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui";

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
    title: tMeta("gallery.title"),
    description: tMeta("gallery.description"),
    path:
      resolvedLocale === "mr"
        ? `/mr${SITE_ROUTES.gallery}`
        : SITE_ROUTES.gallery,
  });
}

export default async function GalleryPage({
  params,
}: {
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = hasLocale(routing.locales, rawLocale)
    ? rawLocale
    : routing.defaultLocale;
  setRequestLocale(locale);

  const [galleryRes, tGallery, tMedia, tNav] = await Promise.all([
    getLiveGallery(),
    getTranslations({ locale, namespace: "gallery" }),
    getTranslations({ locale, namespace: "media" }),
    getTranslations({ locale, namespace: "navigation" }),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: SITE_ROUTES.home },
          { name: tNav("gallery"), path: SITE_ROUTES.gallery },
        ])}
      />

      <PageBanner
        eyebrow={tGallery("eyebrow")}
        title={tGallery("page.title")}
        description={tGallery("page.description")}
        breadcrumbLabel={tNav("gallery")}
        backgroundImageSrc={ZEP_MEDIA_BY_ID["img-111"].src}
        backgroundImageAlt={tMedia("altByAssetId.img-111")}
        backgroundBlurDataURL={ZEP_MEDIA_BY_ID["img-111"].blurDataURL}
      />

      <section className="section-space">
        <Container>
          <GalleryDirectory
            items={galleryRes.data}
            unavailable={galleryRes.source === "unavailable"}
          />
        </Container>
      </section>

      <GalleryAwwwardsShowcase />
    </>
  );
}
