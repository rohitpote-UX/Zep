import { useLocale, useTranslations } from "use-intl";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { getBlogPosts, getCompany } from "@/lib/content";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata, localizePath } from "@/lib/seo/metadata";
import { PageBanner } from "@/components/sections/PageBanner";
import { BlogDirectory } from "@/components/sections/blog/BlogDirectory";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui";

export function getMetadata({ t, locale }) {
  return buildPageMetadata({
    title: t("metadata.blog.title"),
    description: t("metadata.blog.description"),
    path: localizePath(SITE_ROUTES.blog, locale),
  });
}

export function BlogPage() {
  const locale = useLocale();

  const articles = getBlogPosts();
  const company = getCompany();
  const tNav = useTranslations("navigation");
  const tMedia = useTranslations("media");
  const tBlog = useTranslations("blog");

  const resolvedCtaLabel =
    locale === "mr"
      ? tBlog("detail.startProjectFallback")
      : company.primaryConversion || tBlog("detail.startProjectFallback");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: localizePath(SITE_ROUTES.home, locale) },
          { name: tNav("blog"), path: localizePath(SITE_ROUTES.blog, locale) },
        ])}
      />

      <PageBanner
        eyebrow={tBlog("page.eyebrow")}
        title={tBlog("page.title")}
        description={tBlog("page.description")}
        breadcrumbLabel={tNav("blog")}
        backgroundImageSrc={ZEP_MEDIA_BY_ID["img-080"].src}
        backgroundImageAlt={tMedia("altByAssetId.img-080")}
        backgroundBlurDataURL={ZEP_MEDIA_BY_ID["img-080"].blurDataURL}
        backgroundObjectPosition="50% 45%"
      />

      <section className="section-space">
        <Container>
          <BlogDirectory articles={articles} />
        </Container>
      </section>

      <FinalCtaSection ctaLabel={resolvedCtaLabel} />
    </>
  );
}
