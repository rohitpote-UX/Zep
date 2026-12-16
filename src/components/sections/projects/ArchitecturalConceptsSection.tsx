import Image from "next/image";
import { useTranslations } from "next-intl";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { Badge, BeforeAfterSlider, Container, RevealText, SectionHeading } from "@/components/ui";

const CONCEPT_CARDS = [
  { id: "c1", media: ZEP_MEDIA_BY_ID["img-020"], titleKey: "c1" },
  { id: "c2", media: ZEP_MEDIA_BY_ID["img-021"], titleKey: "c2" },
  { id: "c3", media: ZEP_MEDIA_BY_ID["img-086"], titleKey: "c3" },
] as const;

/**
 * Showcases ZEP Construction's architectural 3D design visualization capabilities
 * clearly labeled as concept renders separate from built project photography.
 */
export function ArchitecturalConceptsSection() {
  const tConcepts = useTranslations("projects.concepts");
  const tMedia = useTranslations("media");

  return (
    <section className="section-space border-t border-[var(--color-line)] bg-[var(--color-dusk-tint)]/55 text-[#20211F]">
      <Container>
        <SectionHeading
          eyebrow={tConcepts("eyebrow")}
          title={tConcepts("title")}
          description={tConcepts("description")}
          alignment="split"
        />

        {/* Concept -> Built Proof Comparison */}
        <div className="mt-12 border border-[var(--color-dusk)]/20 bg-[var(--color-paper)] p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-eyebrow text-[var(--color-terracotta-ink)]">
                {tConcepts("comparisonEyebrow")}
              </p>
              <h3 className="text-h3 mt-1 text-[#20211F]">
                {tConcepts("comparisonTitle")}
              </h3>
            </div>
            <Badge tone="dusk">{tConcepts("badge")}</Badge>
          </div>

          <BeforeAfterSlider
            beforeSrc={ZEP_MEDIA_BY_ID["img-073"].src}
            beforeAlt={tMedia("altByAssetId.img-073")}
            beforeLabel={tConcepts("beforeLabel")}
            beforeBlurDataURL={ZEP_MEDIA_BY_ID["img-073"].blurDataURL}
            afterSrc={ZEP_MEDIA_BY_ID["img-037"].src}
            afterAlt={tMedia("altByAssetId.img-037")}
            afterLabel={tConcepts("afterLabel")}
            afterBlurDataURL={ZEP_MEDIA_BY_ID["img-037"].blurDataURL}
            caption={tConcepts("comparisonCaption")}
          />
        </div>

        {/* 3 Additional Concept Design Renders */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CONCEPT_CARDS.map((card, idx) => (
            <RevealText
              key={card.id}
              delay={idx * 0.06}
              y={18}
              className="flex flex-col border border-[var(--color-dusk)]/20 bg-[var(--color-paper)] p-3"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-surface)]">
                <Image
                  src={card.media.src}
                  alt={tMedia(`altByAssetId.${card.media.assetId}`)}
                  fill
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={card.media.blurDataURL}
                  sizes="(max-width: 767px) 100vw, 32vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-3 pt-4 pb-1">
                <div>
                  <Badge tone="dusk">{tConcepts("badge")}</Badge>
                  <h3 className="text-h3 mt-2.5 text-[#20211F]">
                    {tConcepts(`items.${card.titleKey}.title`)}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#464842]">
                    {tConcepts(`items.${card.titleKey}.caption`)}
                  </p>
                </div>
              </div>
            </RevealText>
          ))}
        </div>
      </Container>
    </section>
  );
}
