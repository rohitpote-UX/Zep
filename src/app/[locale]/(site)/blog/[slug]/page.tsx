import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import {
  getLiveBlogDetail,
  getLiveCompanySnapshot,
} from "@/lib/api/content-service";
import { SITE_ROUTES } from "@/lib/constants";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
} from "@/lib/seo/structured-data";
import { buildPageMetadata } from "@/lib/utils";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  Badge,
  Button,
  Card,
  Container,
  Divider,
  ImageReveal,
} from "@/components/ui";

export const dynamic = "force-dynamic";

interface BlogArticlePageProps {
  readonly params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const resolvedLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const routePrefix = resolvedLocale === "mr" ? "/mr" : "";

  const [{ article }, tErrors] = await Promise.all([
    getLiveBlogDetail(slug),
    getTranslations({ locale: resolvedLocale, namespace: "errors" }),
  ]);

  if (!article) {
    return buildPageMetadata({
      title: tErrors("articleNotFound.title"),
      description: tErrors("articleNotFound.description"),
      path: `${routePrefix}${SITE_ROUTES.blog}/${slug}`,
      robots: "noindex, nofollow",
    });
  }

  return buildPageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `${routePrefix}${SITE_ROUTES.blog}/${article.slug}`,
    image: article.coverImage.src,
  });
}

export default async function BlogDetailPage({ params }: BlogArticlePageProps) {
  const { locale: rawLocale, slug } = await params;
  if (!hasLocale(routing.locales, rawLocale)) {
    notFound();
  }
  setRequestLocale(rawLocale);
  const routePrefix = rawLocale === "mr" ? "/mr" : "";

  const [{ article, related }, companySnap, tNav, tBlog, tCommon] =
    await Promise.all([
      getLiveBlogDetail(slug),
      getLiveCompanySnapshot(),
      getTranslations("navigation"),
      getTranslations("blog"),
      getTranslations("common"),
    ]);

  if (!article) {
    notFound();
  }

  const brandName = companySnap.company?.name ?? tCommon("brandName");
  const resolvedInquiryButton =
    rawLocale === "mr"
      ? tBlog("detail.startProjectFallback")
      : companySnap.company?.primaryConversion ||
        tBlog("detail.startProjectFallback");

  return (
    <article className="pt-28 pb-[var(--section-space)] sm:pt-36 lg:pt-44">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: tNav("home"), path: `${routePrefix || "/"}` },
          { name: tNav("blog"), path: `${routePrefix}${SITE_ROUTES.blog}` },
          {
            name: article.title,
            path: `${routePrefix}${SITE_ROUTES.blog}/${article.slug}`,
          },
        ])}
      />
      <JsonLd data={buildArticleSchema(article, companySnap.company)} />

      <Container>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={SITE_ROUTES.blog}
            className="inline-flex min-h-10 items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-muted-ink)] hover:text-[var(--color-ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{tBlog("detail.backToJournal")}</span>
          </Link>

          <Badge variant="stone">{article.category}</Badge>
        </div>

        <header className="max-w-4xl">
          <h1 className="text-h1 text-[var(--color-ink)]">{article.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.14em] text-[var(--color-muted-ink)]">
            <span className="font-semibold text-[var(--color-ink)]">
              {article.author.name} ({article.author.role})
            </span>
            <span>&middot;</span>
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
            <span>&middot;</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
              {tBlog("directory.minRead", {
                minutes: article.readingTimeMinutes,
              })}
            </span>
          </div>
        </header>

        <div className="mt-10">
          <ImageReveal
            src={article.coverImage.src}
            alt={article.coverImage.alt}
            aspectRatio="16 / 9"
            priority
            sizes="100vw"
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {article.sections.length > 1 ? (
            <aside className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <Card variant="outlined" padding="md">
                <p className="text-eyebrow mb-4 text-[var(--color-accent-ink)]">
                  {tBlog("detail.contents")}
                </p>
                <ol className="space-y-2.5 text-sm">
                  {article.sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-baseline gap-2.5 text-[var(--color-muted-ink)] transition-colors hover:text-[var(--color-ink)]"
                      >
                        <span className="font-mono text-xs text-[var(--color-accent-ink)]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </Card>
            </aside>
          ) : null}

          <div
            className={
              article.sections.length > 1
                ? "space-y-10 lg:col-span-8"
                : "mx-auto max-w-3xl space-y-10 lg:col-span-12"
            }
          >
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 space-y-4"
              >
                <h2 className="text-h3 text-[var(--color-ink)]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={pIdx}
                    className="leading-relaxed text-[var(--color-muted-ink)]"
                  >
                    {para}
                  </p>
                ))}
              </section>
            ))}

            <Divider className="my-10" />

            <Card variant="elevated" padding="lg" className="space-y-4">
              <p className="text-eyebrow text-[var(--color-accent-ink)]">
                {tBlog("detail.inquiryEyebrow")}
              </p>
              <h2 className="text-h3 text-[var(--color-ink)]">
                {tBlog("detail.inquiryHeading")}
              </h2>
              <p className="text-sm text-[var(--color-muted-ink)]">
                {tBlog("detail.inquiryBody", { brandName })}
              </p>
              <Button
                href={SITE_ROUTES.contact}
                variant="primary"
                size="md"
                icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
              >
                {resolvedInquiryButton}
              </Button>
            </Card>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-20 border-t border-[var(--color-line)] pt-14">
            <h2 className="text-h2 mb-8 text-[var(--color-ink)]">
              {tBlog("detail.relatedHeading")}
            </h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {related.map((item) => (
                <Card key={item.id} variant="outlined" padding="md">
                  <p className="text-eyebrow text-[var(--color-accent-ink)]">
                    {item.category}
                  </p>
                  <h3 className="text-h3 mt-2 text-[var(--color-ink)]">
                    <Link href={`${SITE_ROUTES.blog}/${item.slug}`}>
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm text-[var(--color-muted-ink)]">
                    {item.excerpt}
                  </p>
                </Card>
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </article>
  );
}
