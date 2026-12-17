import { useLocale, useTranslations } from "use-intl";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { getGallery } from "@/lib/content";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata, localizePath } from "@/lib/seo/metadata";
import { PageBanner } from "@/components/sections/PageBanner";
import { GalleryAwwwardsShowcase } from "@/components/sections/gallery/GalleryAwwwardsShowcase";
import { GalleryDirectory } from "@/components/sections/gallery/GalleryDirectory";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui";

export function getMetadata({ t, locale }) {
  return buildPageMetadata({
    title: t("metadata.gallery.title"),
    description: t("metadata.gallery.description"),
    path: localizePath(SITE_ROUTES.gallery, locale),
  });
}

export function GalleryPage() {
  const locale = useLocale();
  const gallery = getGallery();
  const tGallery = useTranslations("gallery");
  const tMedia = useTranslations("media");
  const tNav = useTranslations("navigation");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: localizePath(SITE_ROUTES.home, locale) },
          {
            name: tNav("gallery"),
            path: localizePath(SITE_ROUTES.gallery, locale),
          },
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
          <GalleryDirectory items={gallery} />
        </Container>
      </section>

      <GalleryAwwwardsShowcase />
    </>
  );
}
