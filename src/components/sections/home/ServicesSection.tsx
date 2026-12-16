"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  Columns3,
  Hammer,
  Home,
  KeyRound,
  PackageCheck,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SwipeHint } from "@/components/ui/SwipeHint";
import {
  ASSET_KEY_BY_SRC,
  ZEP_SERVICE_SLUGS,
  type ZepServiceKey,
} from "@/i18n/mappings";
import type { ZepLocale } from "@/data/zep";
import type { ServiceDetail } from "@/lib/api/types";
import { SITE_ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ApiStatusNotice, Container, SectionHeading } from "@/components/ui";

const SERVICE_ACCENTS = [
  {
    card: "bg-[var(--color-terracotta-tint)] border-[var(--color-terracotta)]",
    solid: "bg-[var(--color-terracotta-ink)] text-[#F4F1EA]",
    rowBg: "hover:bg-[var(--color-terracotta-tint)]/45",
    iconCircle: "bg-[var(--color-terracotta-tint)] text-[var(--color-terracotta-ink)] border-[var(--color-terracotta)]/30",
    Icon: Home,
  },
  {
    card: "bg-[var(--color-dusk-tint)] border-[var(--color-dusk)]",
    solid: "bg-[var(--color-dusk)] text-[#F4F1EA]",
    rowBg: "hover:bg-[var(--color-dusk-tint)]/55",
    iconCircle: "bg-[var(--color-dusk-tint)] text-[var(--color-dusk)] border-[var(--color-dusk)]/30",
    Icon: Building2,
  },
  {
    card: "bg-[var(--color-sage-tint)] border-[var(--color-basalt-green)]",
    solid: "bg-[var(--color-basalt-green)] text-[#F4F1EA]",
    rowBg: "hover:bg-[var(--color-sage-tint)]/55",
    iconCircle: "bg-[var(--color-sage-tint)] text-[var(--color-basalt-green)] border-[var(--color-basalt-green)]/30",
    Icon: KeyRound,
  },
  {
    card: "bg-[var(--color-marigold-tint)] border-[var(--color-marigold)]",
    solid: "bg-[var(--color-marigold)] text-[#20211F]",
    rowBg: "hover:bg-[var(--color-marigold-tint)]/55",
    iconCircle: "bg-[var(--color-marigold-tint)] text-[#7A5205] border-[var(--color-marigold)]/45",
    Icon: Hammer,
  },
  {
    card: "bg-[var(--color-terracotta-tint)] border-[var(--color-terracotta)]",
    solid: "bg-[var(--color-terracotta-ink)] text-[#F4F1EA]",
    rowBg: "hover:bg-[var(--color-terracotta-tint)]/45",
    iconCircle: "bg-[var(--color-terracotta-tint)] text-[var(--color-terracotta-ink)] border-[var(--color-terracotta)]/30",
    Icon: Columns3,
  },
  {
    card: "bg-[var(--color-sage-tint)] border-[var(--color-basalt-green)]",
    solid: "bg-[var(--color-basalt-green)] text-[#F4F1EA]",
    rowBg: "hover:bg-[var(--color-sage-tint)]/55",
    iconCircle: "bg-[var(--color-sage-tint)] text-[var(--color-basalt-green)] border-[var(--color-basalt-green)]/30",
    Icon: ClipboardCheck,
  },
  {
    card: "bg-[var(--color-dusk-tint)] border-[var(--color-dusk)]",
    solid: "bg-[var(--color-dusk)] text-[#F4F1EA]",
    rowBg: "hover:bg-[var(--color-dusk-tint)]/55",
    iconCircle: "bg-[var(--color-dusk-tint)] text-[var(--color-dusk)] border-[var(--color-dusk)]/30",
    Icon: PackageCheck,
  },
] as const;

export interface ServicesSectionProps {
  readonly services: readonly ServiceDetail[];
  readonly unavailable?: boolean;
  readonly eyebrow?: string;
  readonly title?: string;
  readonly description?: string;
  readonly ctaLabel?: string;
  readonly locale?: ZepLocale;
}

export function ServicesSection({
  services,
  unavailable = false,
  eyebrow,
  title,
  description,
  ctaLabel,
}: ServicesSectionProps) {
  const locale = useLocale();
  const tServices = useTranslations("services");
  const tMedia = useTranslations("media");
  const [erroredSrcs, setErroredSrcs] = useState<Record<string, boolean>>({});

  const resolvedEyebrow = eyebrow ?? tServices("section.eyebrow");
  const resolvedTitle = title ?? tServices("section.title");
  const resolvedDescription = description ?? tServices("section.description");
  const resolvedCta = ctaLabel ?? tServices("actions.exploreService");

  return (
    <section className="section-space relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-40 h-[28rem] w-[28rem] rounded-full bg-[var(--color-marigold)]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-[var(--color-terracotta)]/12 blur-3xl"
      />
      <Container className="relative">
        <SectionHeading
          eyebrow={resolvedEyebrow}
          title={resolvedTitle}
          description={resolvedDescription}
          alignment="split"
        />

        {unavailable ? (
          <div className="mt-12">
            <ApiStatusNotice contextLabel={tServices("section.noticeContext")} />
          </div>
        ) : services.length === 0 ? (
          <div className="mt-12 border border-[var(--color-line)] p-8 text-sm text-[var(--color-muted-ink)]">
            {tServices("section.emptyState")}
          </div>
        ) : (
          <>
          <SwipeHint className="mt-10 lg:hidden" />
          {/* Phones/tablets: swipeable cards. Desktop: a full, colourful card grid. */}
          <div className="-mx-[var(--page-gutter)] mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--page-gutter)] px-[var(--page-gutter)] pb-6 [scrollbar-width:none] lg:mx-0 lg:mt-12 lg:grid lg:snap-none lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
            {services.map((service, index) => {
              const accent =
                SERVICE_ACCENTS[index % SERVICE_ACCENTS.length] ?? SERVICE_ACCENTS[0];
              const ServiceIcon = accent.Icon;
              const knownSlug = ZEP_SERVICE_SLUGS.has(service.slug)
                ? (service.slug as ZepServiceKey)
                : null;
              const serviceTitle = knownSlug
                ? tServices(`items.${knownSlug}.title`)
                : locale === "mr" && service.titleMr
                  ? service.titleMr
                  : service.title;
              const serviceSummary = knownSlug
                ? tServices(`items.${knownSlug}.description`)
                : locale === "mr" && service.descriptionMr
                  ? service.descriptionMr
                  : service.summary;
              const assetKey = ASSET_KEY_BY_SRC[service.image.src];
              const resolvedAlt = assetKey
                ? tMedia(`altByAssetId.${assetKey}`)
                : locale === "mr"
                  ? `${serviceTitle} — ZEP Construction`
                  : service.image.alt;
              const isFeatured = index === 0;
              const imageSrc =
                erroredSrcs[service.image.src] &&
                service.image.fallbackSrc &&
                service.image.fallbackSrc !== service.image.src
                  ? service.image.fallbackSrc
                  : service.image.src;

              return (
                <article
                  key={service.id}
                  className={cn(
                    "group relative flex w-[80vw] max-w-sm shrink-0 snap-start flex-col overflow-hidden border-t-4 shadow-[0_14px_30px_-20px_rgba(32,33,31,0.45)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out)] hover:-translate-y-1.5 hover:shadow-[0_26px_44px_-22px_rgba(32,33,31,0.55)] motion-reduce:transition-none sm:w-[46vw] lg:w-auto lg:max-w-none",
                    accent.card,
                    isFeatured && "lg:col-span-2"
                  )}
                >
                  <div
                    className={cn(
                      "relative w-full overflow-hidden bg-[var(--color-surface)]",
                      isFeatured ? "aspect-[16/10] lg:aspect-[16/8]" : "aspect-[16/10]"
                    )}
                  >
                    <Image
                      src={imageSrc}
                      alt={resolvedAlt}
                      fill
                      loading="lazy"
                      sizes={
                        isFeatured
                          ? "(max-width: 639px) 80vw, (max-width: 1023px) 46vw, 48vw"
                          : "(max-width: 639px) 80vw, (max-width: 1023px) 46vw, 24vw"
                      }
                      placeholder={
                        service.image.blurDataURL && !erroredSrcs[service.image.src]
                          ? "blur"
                          : undefined
                      }
                      blurDataURL={
                        !erroredSrcs[service.image.src]
                          ? service.image.blurDataURL
                          : undefined
                      }
                      onError={() => {
                        if (
                          service.image.fallbackSrc &&
                          service.image.fallbackSrc !== service.image.src
                        ) {
                          setErroredSrcs((prev) => ({
                            ...prev,
                            [service.image.src]: true,
                          }));
                        }
                      }}
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#20211F]/45 via-transparent to-transparent"
                    />
                    <span
                      className={cn(
                        "absolute top-3 left-3 px-2.5 py-1 font-mono text-xs font-bold tracking-[0.14em]",
                        accent.solid
                      )}
                    >
                      {service.code}
                    </span>
                  </div>

                  <div className="relative flex flex-1 flex-col px-5 pt-0 pb-5 sm:px-6 sm:pb-6">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "-mt-7 mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full shadow-lg ring-4 ring-[#F4F1EA]",
                        accent.solid
                      )}
                    >
                      <ServiceIcon className="h-6 w-6" strokeWidth={1.8} />
                    </span>
                    <h3 className="font-display text-2xl leading-tight tracking-[-0.015em] text-[#20211F] sm:text-[1.7rem]">
                      {serviceTitle}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#464842]">
                      {serviceSummary}
                    </p>
                    <Link
                      href={`${SITE_ROUTES.services}#${service.slug}`}
                      data-cursor="link"
                      className="mt-auto inline-flex min-h-11 items-center gap-2 pt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#20211F] transition-colors hover:text-[var(--color-terracotta-ink)]"
                    >
                      <span>{resolvedCta}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.8}
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
          </>
        )}
      </Container>
    </section>
  );
}
