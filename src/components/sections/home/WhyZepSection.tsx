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
    <section className="section-space">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SectionHeading
              eyebrow={tStrengths("section.eyebrow")}
              title={tStrengths("section.title")}
              description={tStrengths("section.description")}
            />

            <div className="mt-10">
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

          <div className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)] lg:col-span-7">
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
                  className="py-8 sm:py-10"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-baseline">
                    <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[var(--color-accent-ink)] sm:col-span-2">
                      {strength.code}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="text-h3 text-[var(--color-ink)]">
                        {resolvedTitle}
                      </h3>
                      <p className="mt-3 text-[var(--color-muted-ink)]">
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
