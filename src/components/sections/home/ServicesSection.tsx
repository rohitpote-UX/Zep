"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  ASSET_KEY_BY_SRC,
  ZEP_SERVICE_SLUGS,
  type ZepServiceKey,
} from "@/i18n/mappings";
import type { ZepLocale } from "@/data/zep";
import type { ServiceDetail } from "@/lib/api/types";
import { SITE_ROUTES } from "@/lib/constants";
import { ApiStatusNotice, Container, SectionHeading } from "@/components/ui";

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
    <section className="section-space">
      <Container>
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
          <div className="mt-14 divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
            {services.map((service) => {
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

              return (
                <article
                  key={service.id}
                  className="group grid grid-cols-1 gap-6 py-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-10"
                >
                  <div className="flex items-baseline gap-4 lg:col-span-4">
                    <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[var(--color-accent-ink)]">
                      {service.code}
                    </span>
                    <h3 className="text-h3 text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-accent-ink)]">
                      {serviceTitle}
                    </h3>
                  </div>

                  <div className="lg:col-span-4">
                    <p className="text-sm leading-relaxed text-[var(--color-muted-ink)]">
                      {serviceSummary}
                    </p>
                  </div>

                  <div className="lg:col-span-2">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface)]">
                      <Image
                        src={
                          erroredSrcs[service.image.src] &&
                          service.image.fallbackSrc &&
                          service.image.fallbackSrc !== service.image.src
                            ? service.image.fallbackSrc
                            : service.image.src
                        }
                        alt={resolvedAlt}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1023px) 100vw, 18vw"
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
                        className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <div className="flex lg:col-span-2 lg:justify-end">
                    <Link
                      href={`${SITE_ROUTES.services}#${service.slug}`}
                      data-cursor="link"
                      className="inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-ink)] transition-colors hover:text-[var(--color-accent-ink)]"
                    >
                      <span>{resolvedCta}</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
