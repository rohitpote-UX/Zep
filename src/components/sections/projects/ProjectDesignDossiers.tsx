"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, FileText, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container, RevealText } from "@/components/ui";

interface DesignDossier {
  readonly id: "d1" | "d2" | "d3";
  readonly number: string;
  readonly src: string;
}

const DESIGN_DOSSIERS: readonly DesignDossier[] = [
  {
    id: "d1",
    number: "01",
    src: "/documents/projects/model-rev-2.pdf",
  },
  {
    id: "d2",
    number: "02",
    src: "/documents/projects/mr-omkar-saheb.pdf",
  },
  {
    id: "d3",
    number: "03",
    src: "/documents/projects/mr-saurabh-sir.pdf",
  },
];

/**
 * Architectural PDF dossier section on the Projects page allowing visitors to
 * preview, inspect full-screen, or open ZEP Construction's 3D design PDFs.
 */
export function ProjectDesignDossiers() {
  const tDossiers = useTranslations("projects.dossiers");
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => {
    setViewerIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setViewerIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + DESIGN_DOSSIERS.length) % DESIGN_DOSSIERS.length;
    });
  }, []);

  const handleNext = useCallback(() => {
    setViewerIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % DESIGN_DOSSIERS.length;
    });
  }, []);

  useEffect(() => {
    if (viewerIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      } else if (event.key === "ArrowLeft") {
        handlePrev();
      } else if (event.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewerIndex, handleClose, handlePrev, handleNext]);

  const activeDossier =
    viewerIndex !== null ? DESIGN_DOSSIERS[viewerIndex] : null;

  return (
    <section className="section-space border-t border-[var(--color-line)] bg-[var(--color-surface)]/50">
      <Container>
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <RevealText y={14}>
              <div className="mb-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--color-accent-ink)]"
                />
                <p className="text-eyebrow text-[var(--color-accent-ink)]">
                  {tDossiers("eyebrow")}
                </p>
              </div>
            </RevealText>

            <RevealText delay={0.05} y={24}>
              <h2 className="text-h1 text-[var(--color-ink)]">
                {tDossiers("title")}
              </h2>
            </RevealText>
          </div>

          <div className="lg:col-span-5">
            <RevealText delay={0.1} y={16}>
              <p className="text-sm leading-relaxed text-[var(--color-muted-ink)] sm:text-base">
                {tDossiers("description")}
              </p>
            </RevealText>
          </div>
        </div>

        {/* 3-Column Architectural PDF Dossier Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {DESIGN_DOSSIERS.map((doc, idx) => {
            const title = tDossiers(`items.${doc.id}.title`);
            const caption = tDossiers(`items.${doc.id}.caption`);
            const tag = tDossiers(`items.${doc.id}.tag`);
            const size = tDossiers(`items.${doc.id}.size`);

            return (
              <article
                key={doc.id}
                className="group relative flex flex-col border border-[var(--color-line)] bg-[var(--color-paper)] p-3 transition-all duration-500 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:border-[var(--color-accent-ink)]/60 hover:shadow-[0_24px_52px_-24px_rgba(32,33,31,0.22)] sm:p-4"
              >
                {/* Architectural corner registration marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 left-1.5 h-2.5 w-2.5 border-t border-l border-[var(--color-accent-ink)]/50 transition-colors group-hover:border-[var(--color-accent-ink)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1.5 bottom-1.5 h-2.5 w-2.5 border-r border-b border-[var(--color-accent-ink)]/50 transition-colors group-hover:border-[var(--color-accent-ink)]"
                />

                {/* Folio Top Metadata Strip */}
                <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--color-line)] pb-2.5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink)]">
                    {`${tDossiers("folioPrefix")} ${doc.number}`}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-[var(--color-muted-ink)]">
                      {size}
                    </span>
                    <span className="border border-[var(--color-line)] bg-[var(--color-surface)] px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-ink)]">
                      {tDossiers("fileBadge")}
                    </span>
                  </div>
                </div>

                {/* Live Embedded PDF Preview Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--color-line)] bg-[#20211F]">
                  <iframe
                    src={`${doc.src}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                    title={title}
                    className="pointer-events-none h-full w-full bg-white"
                  />

                  <button
                    type="button"
                    onClick={() => setViewerIndex(idx)}
                    data-cursor="view"
                    aria-label={`${tDossiers("viewDrawing")}: ${title}`}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#20211F]/25 opacity-0 backdrop-blur-[1px] transition-opacity duration-300 group-hover:bg-[#20211F]/55 group-hover:opacity-100 focus-visible:opacity-100"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center border border-[#F4F1EA]/60 bg-[#20211F]/85 text-[#F4F1EA]">
                      <Expand className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <span className="border border-[#F4F1EA]/30 bg-[#20211F]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F4F1EA]">
                      {tDossiers("viewDrawing")}
                    </span>
                  </button>
                </div>

                {/* Editorial Details */}
                <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--color-accent-ink)]">
                      {tag}
                    </span>
                    <h3 className="font-display mt-1.5 text-xl leading-snug text-[var(--color-ink)]">
                      {title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted-ink)] sm:text-[13px]">
                      {caption}
                    </p>
                  </div>

                  {/* Dual Action Bar: View Inline Modal or Open PDF */}
                  <div className="flex items-center gap-2.5 border-t border-[var(--color-line)] pt-3.5">
                    <button
                      type="button"
                      onClick={() => setViewerIndex(idx)}
                      className="inline-flex flex-1 items-center justify-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-paper)] transition-colors hover:border-[var(--color-accent-ink)] hover:bg-[var(--color-accent-ink)]"
                    >
                      <FileText className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{tDossiers("viewDrawing")}</span>
                    </button>

                    <a
                      href={doc.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 border border-[var(--color-line)] bg-transparent px-3.5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] hover:bg-[var(--color-surface)]"
                    >
                      <span>{tDossiers("openPdf")}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Container>

      {/* Full-Screen Architectural PDF Viewer Modal */}
      {activeDossier ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tDossiers(`items.${activeDossier.id}.title`)}
          className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-[#20211F]/95 p-3 backdrop-blur-md sm:p-6"
          onClick={handleClose}
        >
          <div
            className="relative flex h-[90vh] w-full max-w-6xl flex-col border border-[#F4F1EA]/20 bg-[#20211F] p-3 shadow-2xl sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Top Viewer Header */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#F4F1EA]/15 pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C7A982]">
                  {`${tDossiers("folioPrefix")} ${activeDossier.number}`}
                </span>
                <h3 className="font-display text-lg text-[#F4F1EA] sm:text-2xl">
                  {tDossiers(`items.${activeDossier.id}.title`)}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={activeDossier.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 border border-[#F4F1EA]/25 px-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4F1EA] transition-colors hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#20211F]"
                >
                  <span>{tDossiers("openPdf")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={tDossiers("previousFolio")}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#20211F]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={tDossiers("nextFolio")}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#20211F]"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label={tDossiers("closeViewer")}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#F4F1EA]/25 text-[#F4F1EA] transition-colors hover:border-[#F4F1EA] hover:bg-[#F4F1EA] hover:text-[#20211F]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Full Interactive PDF Viewport */}
            <div className="relative flex-1 overflow-hidden border border-[#F4F1EA]/15 bg-white">
              <iframe
                key={activeDossier.src}
                src={activeDossier.src}
                title={tDossiers(`items.${activeDossier.id}.title`)}
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
