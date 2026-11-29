"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { BlogArticle } from "@/lib/api/types";
import { SITE_ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ApiStatusNotice, Badge, Button, Card, ImageReveal } from "@/components/ui";

export interface BlogDirectoryProps {
  readonly articles: readonly BlogArticle[];
  readonly unavailable?: boolean;
}

export function BlogDirectory({
  articles,
  unavailable = false,
}: BlogDirectoryProps) {
  const tBlog = useTranslations("blog.directory");
  const tCommon = useTranslations("common");

  const approvedArticles = useMemo(
    () => articles.filter((article) => article.approved),
    [articles]
  );

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(approvedArticles.map((article) => article.category))),
    ],
    [approvedArticles]
  );

  const [selectedCategory, setSelectedCategory] = useState("All");

  const featuredArticle = useMemo(
    () =>
      approvedArticles.find((article) => article.featured) ??
      approvedArticles[0],
    [approvedArticles]
  );

  const visibleArticles = useMemo(() => {
    if (selectedCategory === "All") {
      return approvedArticles;
    }
    return approvedArticles.filter(
      (article) => article.category === selectedCategory
    );
  }, [approvedArticles, selectedCategory]);

  if (unavailable) {
    return <ApiStatusNotice contextLabel={tBlog("noticeContext")} />;
  }

  if (approvedArticles.length === 0) {
    return (
      <Card
        variant="elevated"
        padding="lg"
        className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
      >
        <div className="space-y-4 lg:col-span-8">
          <Badge variant="stone">{tBlog("emptyBadge")}</Badge>
          <h2 className="text-h2 text-[var(--color-ink)]">
            {tBlog("emptyTitle")}
          </h2>
          <p className="max-w-2xl text-[var(--color-muted-ink)]">
            {tBlog("emptyBody")}
          </p>
        </div>
        <div className="flex lg:col-span-4 lg:justify-end">
          <Button
            href={SITE_ROUTES.projects}
            variant="outline"
            size="md"
            icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
          >
            {tBlog("emptyCta")}
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-14">
      {featuredArticle ? (
        <article className="grid grid-cols-1 gap-10 border-b border-[var(--color-line)] pb-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Link
              href={`${SITE_ROUTES.blog}/${featuredArticle.slug}`}
              data-cursor="view"
              className="block"
            >
              <ImageReveal
                src={featuredArticle.coverImage.src}
                alt={featuredArticle.coverImage.alt}
                aspectRatio="16 / 10"
                priority
                interactiveCursor
              />
            </Link>
          </div>
          <div className="space-y-5 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="accent">{tBlog("featuredBadge")}</Badge>
              <span className="text-eyebrow text-[var(--color-muted-ink)]">
                {featuredArticle.category}
              </span>
            </div>

            <h2 className="text-h2 text-[var(--color-ink)]">
              <Link
                href={`${SITE_ROUTES.blog}/${featuredArticle.slug}`}
                className="transition-colors hover:text-[var(--color-accent-ink)]"
              >
                {featuredArticle.title}
              </Link>
            </h2>

            <p className="text-[var(--color-muted-ink)]">
              {featuredArticle.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.12em] text-[var(--color-muted-ink)]">
              <span>{featuredArticle.author.name}</span>
              <span>&middot;</span>
              <time dateTime={featuredArticle.publishedAt}>
                {featuredArticle.publishedAt}
              </time>
              <span>&middot;</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
                {tBlog("minRead", { minutes: featuredArticle.readingTimeMinutes })}
              </span>
            </div>

            <Button
              href={`${SITE_ROUTES.blog}/${featuredArticle.slug}`}
              variant="text"
              size="md"
              icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
            >
              {tBlog("readArticle")}
            </Button>
          </div>
        </article>
      ) : null}

      <div className="flex flex-wrap gap-2.5">
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "min-h-10 border px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors",
                active
                  ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                  : "border-[var(--color-line)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              )}
            >
              {category === "All" ? tCommon("all") : category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visibleArticles.map((article) => (
          <article key={article.id} className="group flex flex-col">
            <Link
              href={`${SITE_ROUTES.blog}/${article.slug}`}
              className="block space-y-4"
            >
              <ImageReveal
                src={article.coverImage.src}
                alt={article.coverImage.alt}
                aspectRatio="4 / 3"
                interactiveCursor
              />
              <div className="space-y-3 border-b border-[var(--color-line)] pb-6">
                <p className="text-eyebrow text-[var(--color-accent-ink)]">
                  {article.category}
                </p>
                <h3 className="text-h3 text-[var(--color-ink)] group-hover:text-[var(--color-accent-ink)]">
                  {article.title}
                </h3>
                <p className="text-sm text-[var(--color-muted-ink)]">
                  {article.excerpt}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.12em] text-[var(--color-muted-ink)]">
                  <span>{article.author.name}</span>
                  <span>&middot;</span>
                  <time dateTime={article.publishedAt}>{article.publishedAt}</time>
                  <span>&middot;</span>
                  <span>{tBlog("minShort", { minutes: article.readingTimeMinutes })}</span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
