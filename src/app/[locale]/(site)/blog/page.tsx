import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import {
  getLiveBlogPosts,
  getLiveCompanySnapshot,
} from "@/lib/api/content-service";
import { SITE_ROUTES } from "@/lib/constants";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { buildPageMetadata } from "@/lib/utils";
import { PageBanner } from "@/components/sections/PageBanner";
import { BlogDirectory } from "@/components/sections/blog/BlogDirectory";
import { FinalCtaSection } from "@/components/sections/home/FinalCtaSection";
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
    title: tMeta("blog.title"),
    description: tMeta("blog.description"),
    path: resolvedLocale === "mr" ? `/mr${SITE_ROUTES.blog}` : SITE_ROUTES.blog,
  });
}

export default async function BlogPage({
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

  const [blogRes, companySnap, tNav, tMedia, tBlog] = await Promise.all([
    getLiveBlogPosts(),
    getLiveCompanySnapshot(),
    getTranslations("navigation"),
    getTranslations("media"),
    getTranslations("blog"),
  ]);

  const resolvedCtaLabel =
    rawLocale === "mr"
      ? tBlog("detail.startProjectFallback")
      : companySnap.company?.primaryConversion ||
        tBlog("detail.startProjectFallback");

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: `${routePrefix || "/"}` },
          { name: tNav("blog"), path: `${routePrefix}${SITE_ROUTES.blog}` },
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
          <BlogDirectory
            articles={blogRes.data}
            unavailable={blogRes.source === "unavailable"}
          />
        </Container>
      </section>

      <FinalCtaSection ctaLabel={resolvedCtaLabel} />
    </>
  );
}
