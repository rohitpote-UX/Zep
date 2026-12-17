import { useTranslations } from "use-intl";
import { Image } from "@/components/ui/Image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ZEP_MEDIA_SLOTS } from "@/data/zep-media";
import { Button, Container } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_ROUTES } from "@/lib/constants";

export function getMetadata({ t }) {
  return buildPageMetadata({
    title: t("errors.notFound.title"),
    description: t("errors.notFound.description"),
    robots: "noindex, nofollow",
  });
}

export function NotFoundPage() {
  const t = useTranslations("errors.notFound");
  const tMedia = useTranslations("media");

  return (
    <section className="flex min-h-[82dvh] items-center pt-32 pb-20 sm:pt-40">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-eyebrow mb-4 text-[var(--color-accent-ink)]">
              {t("eyebrow")}
            </p>
            <h1 className="text-h1 text-[var(--color-ink)]">{t("title")}</h1>
            <p className="mt-6 max-w-xl text-[var(--color-muted-ink)]">
              {t("description")}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                href={SITE_ROUTES.home}
                variant="primary"
                size="md"
                icon={<ArrowLeft className="h-4 w-4" strokeWidth={1.5} />}
              >
                {t("backHome")}
              </Button>
              <Button
                href={SITE_ROUTES.projects}
                variant="outline"
                size="md"
                icon={<ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />}
              >
                {t("exploreProjects")}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--color-surface)]">
              <Image
                src={ZEP_MEDIA_SLOTS.whyZepStudio.src}
                alt={tMedia("whyZepStudioAlt")}
                fill
                blurDataURL={ZEP_MEDIA_SLOTS.whyZepStudio.blurDataURL}
                sizes="(max-width: 1023px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
