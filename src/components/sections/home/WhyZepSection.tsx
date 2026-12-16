import { CheckCircle2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { STRENGTH_KEY_BY_ID } from "@/i18n/mappings";
import type { ZepLocale } from "@/data/zep";
import type { CompanyStrength } from "@/lib/api/types";
import { Container, ImageReveal, RevealText, SectionHeading } from "@/components/ui";

export interface WhyZepSectionProps {
  readonly strengths: readonly CompanyStrength[];
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly imageBlurDataURL?: string;
  readonly imageFallbackSrc?: string;
  readonly caption?: string;
  readonly locale?: ZepLocale;
}

export function WhyZepSection({
  strengths,
  imageSrc,
  imageAlt,
  imageBlurDataURL,
  imageFallbackSrc,
  caption,
}: WhyZepSectionProps) {
  const tStrengths = useTranslations("strengths");

  if (strengths.length === 0) {
    return null;
  }

  return (
    <section className="section-space border-y border-[var(--color-terracotta)]/15 bg-[var(--color-terracotta-tint)] text-[#20211F]">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SectionHeading
              eyebrow={tStrengths("section.eyebrow")}
              title={tStrengths("section.title")}
              description={tStrengths("section.description")}
            />

            {/* Photo hidden on phones to keep the page short; the same team appears in the intro */}
            <div className="mt-10 hidden border border-[var(--color-terracotta)]/25 bg-[var(--color-paper)] p-2.5 shadow-sm sm:block">
              <ImageReveal
                src={imageSrc}
                alt={imageAlt}
                aspectRatio="4 / 5"
                revealDirection="left"
                sizes="(max-width: 1023px) 100vw, 40vw"
                blurDataURL={imageBlurDataURL}
                fallbackSrc={imageFallbackSrc}
                caption={caption}
              />
            </div>
          </div>

          <div className="divide-y divide-[var(--color-terracotta)]/20 border-y border-[var(--color-terracotta)]/25 lg:col-span-7">
            {strengths.map((strength, idx) => {
              const key = STRENGTH_KEY_BY_ID[strength.id];
              const resolvedTitle = key
                ? tStrengths(`items.${key}.title`)
                : strength.title;
              const resolvedDescription = key
                ? tStrengths(`items.${key}.description`)
                : strength.description;

              return (
                <RevealText
                  key={strength.id}
                  delay={idx * 0.06}
                  y={20}
                  className="py-8 sm:py-9"
                >
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="flex shrink-0 flex-col items-center gap-2 pt-1">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-basalt-green)] text-[#F4F1EA]"
                      >
                        <CheckCircle2 className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <span className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--color-terracotta-ink)]">
                        {strength.code}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-h3 text-[#20211F]">
                        {resolvedTitle}
                      </h3>
                      <p className="mt-2.5 text-[#464842]">
                        {resolvedDescription}
                      </p>
                    </div>
                  </div>
                </RevealText>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
