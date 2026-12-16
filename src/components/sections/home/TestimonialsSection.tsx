import { Quote, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import type { TestimonialItem } from "@/lib/api/types";
import { Card, Container, RevealText, SectionHeading } from "@/components/ui";

export interface TestimonialsSectionProps {
  readonly testimonials: readonly TestimonialItem[];
}

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  const tTest = useTranslations("home.testimonials");
  const approvedTestimonials = testimonials.filter((item) => item.approved);

  // Hide the whole section until real, client-approved reviews exist.
  if (approvedTestimonials.length === 0) {
    return null;
  }

  return (
    <section className="section-space border-t border-[var(--color-marigold)]/30 bg-[var(--color-marigold-tint)] text-[#20211F]">
      <Container>
        <SectionHeading
          eyebrow={tTest("eyebrow")}
          title={tTest("title")}
          alignment="split"
          description={tTest("descriptionPublished")}
        />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {approvedTestimonials.map((item) => (
              <Card
                key={item.id}
                variant="outlined"
                padding="lg"
                className="border-[var(--color-marigold)]/45 bg-[var(--color-paper)] shadow-sm"
              >
                <RevealText y={16}>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <Quote
                      aria-hidden="true"
                      className="h-8 w-8 text-[var(--color-terracotta)]"
                      strokeWidth={1.5}
                    />
                    <div aria-hidden="true" className="flex items-center gap-1 text-[var(--color-marigold)]">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-4 w-4 fill-[var(--color-marigold)] text-[var(--color-marigold)]"
                        />
                      ))}
                    </div>
                  </div>
                  <blockquote className="font-display text-2xl leading-snug text-[#20211F] sm:text-3xl">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <footer className="mt-7 border-t border-[var(--color-line)] pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#20211F]">
                      {item.author}
                    </p>
                    {item.role || item.projectName ? (
                      <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#575952]">
                        {[item.role, item.projectName].filter(Boolean).join(" · ")}
                      </p>
                    ) : null}
                  </footer>
                </RevealText>
              </Card>
            ))}
          </div>
      </Container>
    </section>
  );
}
