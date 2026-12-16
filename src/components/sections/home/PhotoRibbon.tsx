"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ZEP_MEDIA_BY_ID } from "@/data/zep-media";
import { SITE_ROUTES } from "@/lib/constants";
import { ensureGsapRegistered, ScrollTrigger } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type RibbonLabel =
  | "foundation"
  | "structure"
  | "masonry"
  | "stone"
  | "slab"
  | "interior"
  | "finished"
  | "supervision";

/** Real, privacy-CLEAR site photos only (no 3D renders). Order = visual rhythm. */
const ROW_A: readonly (readonly [string, RibbonLabel])[] = [
  ["img-063", "foundation"],
  ["img-111", "slab"],
  ["img-019", "supervision"],
  ["img-036", "finished"],
  ["img-083", "stone"],
  ["img-085", "interior"],
  ["img-045", "foundation"],
  ["img-029", "masonry"],
  ["img-108", "finished"],
  ["img-074", "structure"],
  ["img-103", "interior"],
  ["img-033", "masonry"],
  ["img-112", "slab"],
  ["img-014", "supervision"],
  ["img-025", "stone"],
];

const ROW_B: readonly (readonly [string, RibbonLabel])[] = [
  ["img-037", "finished"],
  ["img-080", "slab"],
  ["img-008", "supervision"],
  ["img-065", "masonry"],
  ["img-084", "interior"],
  ["img-059", "foundation"],
  ["img-034", "finished"],
  ["img-027", "masonry"],
  ["img-109", "interior"],
  ["img-061", "structure"],
  ["img-093", "interior"],
  ["img-072", "foundation"],
  ["img-018", "supervision"],
  ["img-035", "masonry"],
  ["img-026", "masonry"],
];

const LABEL_TONE: Record<RibbonLabel, string> = {
  foundation: "bg-[var(--color-marigold)] text-[#20211F]",
  structure: "bg-[var(--color-dusk-tint)] text-[#20211F]",
  masonry: "bg-[var(--color-terracotta)] text-[#20211F]",
  stone: "bg-[#F4F1EA] text-[#20211F]",
  slab: "bg-[var(--color-terracotta-tint)] text-[#20211F]",
  interior: "bg-[var(--color-sage-tint)] text-[#20211F]",
  finished: "bg-[var(--color-marigold-tint)] text-[#20211F]",
  supervision: "bg-[var(--color-whatsapp)] text-[#20211F]",
};

const TOTAL = ROW_A.length + ROW_B.length;

type MediaKey = keyof typeof ZEP_MEDIA_BY_ID;

function RibbonCard({
  id,
  label,
  index,
  duplicate,
}: {
  readonly id: string;
  readonly label: RibbonLabel;
  readonly index: number;
  readonly duplicate: boolean;
}) {
  const tRibbon = useTranslations("home.photoRibbon");
  const tMedia = useTranslations("media");
  const photo = ZEP_MEDIA_BY_ID[id as MediaKey];
  if (!photo) {
    return null;
  }
  // Keep every card inside a calm aspect range so the rows feel editorial.
  const ratio = Math.min(1.55, Math.max(0.72, photo.width / photo.height));
  const alt = tMedia(`altByAssetId.${id}` as "altByAssetId.img-037");

  return (
    <Link
      href={SITE_ROUTES.gallery}
      data-cursor="view"
      aria-hidden={duplicate || undefined}
      tabIndex={duplicate ? -1 : undefined}
      aria-label={duplicate ? undefined : `${tRibbon(`labels.${label}`)} — ${alt}`}
      style={{ aspectRatio: String(ratio) }}
      className="group/card relative block h-44 shrink-0 overflow-hidden bg-[#2A2B28] outline-offset-4 sm:h-60 lg:h-72"
    >
      <Image
        src={photo.src}
        alt={duplicate ? "" : alt}
        fill
        loading="lazy"
        sizes="(max-width: 639px) 260px, (max-width: 1023px) 360px, 440px"
        placeholder="blur"
        blurDataURL={photo.blurDataURL}
        className="object-cover transition-[transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] [filter:saturate(1.05)] group-hover/card:scale-[1.08] group-hover/card:[filter:saturate(1.25)] motion-reduce:transition-none"
      />
      {/* Warm sheen that sweeps across on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F4F1EA]/25 to-transparent transition-transform duration-[1100ms] ease-out group-hover/card:translate-x-full motion-reduce:hidden"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#141513]/85 via-[#141513]/10 to-transparent opacity-70 transition-opacity duration-500 group-hover/card:opacity-100"
      />
      <span className="absolute top-3 left-3 font-mono text-[0.65rem] font-bold tracking-[0.16em] text-[#F4F1EA]/90">
        {String(index + 1).padStart(2, "0")}
        <span className="text-[#F4F1EA]/45">/{TOTAL}</span>
      </span>
      <span className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-3">
        <span
          className={cn(
            "translate-y-1 whitespace-nowrap px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] transition-transform duration-500 group-hover/card:translate-y-0",
            LABEL_TONE[label]
          )}
        >
          {tRibbon(`labels.${label}`)}
        </span>
        <span className="flex h-9 w-9 translate-y-3 items-center justify-center rounded-full bg-[#F4F1EA] text-[#20211F] opacity-0 transition-all duration-500 group-hover/card:translate-y-0 group-hover/card:opacity-100">
          <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
        </span>
      </span>
    </Link>
  );
}

function RibbonRow({
  items,
  offset,
  rowRef,
  reduced,
}: {
  readonly items: readonly (readonly [string, RibbonLabel])[];
  readonly offset: number;
  readonly rowRef: (node: HTMLDivElement | null) => void;
  readonly reduced: boolean;
}) {
  const sets = reduced ? [false] : [false, true];
  return (
    <div
      className={cn(
        "relative",
        reduced
          ? "overflow-x-auto px-[var(--page-gutter)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          : "overflow-hidden"
      )}
    >
      <div ref={rowRef} className="flex w-max gap-4 will-change-transform sm:gap-6">
        {sets.map((duplicate) =>
          items.map(([id, label], i) => (
            <RibbonCard
              key={`${id}-${duplicate ? "b" : "a"}`}
              id={id}
              label={label}
              index={offset + i}
              duplicate={duplicate}
            />
          ))
        )}
      </div>
    </div>
  );
}

/**
 * Award-style "site reel": two infinite rows of real ZEP photos drifting in
 * opposite directions. Scroll speed accelerates and skews the rows; hovering
 * slows them down. Under prefers-reduced-motion the rows become static,
 * swipeable strips.
 */
export function PhotoRibbon() {
  const tRibbon = useTranslations("home.photoRibbon");
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([null, null]);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced) {
      return;
    }
    const gsap = ensureGsapRegistered();
    const rows = rowRefs.current.filter((r): r is HTMLDivElement => Boolean(r));
    const positions = rows.map(() => 0);
    const directions = [-1, 1];
    let velocityBoost = 0;
    let skew = 0;
    let hoverFactor = 1;
    let visible = false;
    let marqueeX = 0;

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(section);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const v = self.getVelocity();
        velocityBoost = gsap.utils.clamp(-14, 14, v / 160);
      },
    });

    const onEnter = () => {
      hoverFactor = 0.18;
    };
    const onLeave = () => {
      hoverFactor = 1;
    };
    rows.forEach((row) => {
      row.addEventListener("pointerenter", onEnter);
      row.addEventListener("pointerleave", onLeave);
    });

    const tick = (_time: number, deltaMs: number) => {
      if (!visible) {
        return;
      }
      const dt = Math.min(deltaMs, 50) / 16.67;
      velocityBoost *= 0.92;
      const targetSkew = gsap.utils.clamp(-7, 7, velocityBoost * -0.6);
      skew += (targetSkew - skew) * 0.12;

      rows.forEach((row, i) => {
        const half = row.scrollWidth / 2;
        if (half <= 0) {
          return;
        }
        const dir = directions[i] ?? -1;
        const speed = (0.55 * hoverFactor + Math.abs(velocityBoost)) * dt;
        let x = (positions[i] ?? 0) + dir * speed;
        if (x <= -half) x += half;
        if (x > 0) x -= half;
        positions[i] = x;
        row.style.transform = `translate3d(${x}px,0,0) skewX(${skew.toFixed(2)}deg)`;
      });

      const marquee = marqueeRef.current;
      if (marquee) {
        const half = marquee.scrollWidth / 2;
        marqueeX -= (0.35 + Math.abs(velocityBoost) * 0.5) * dt;
        if (half > 0 && marqueeX <= -half) marqueeX += half;
        marquee.style.transform = `translate3d(${marqueeX}px,0,0)`;
      }
    };
    gsap.ticker.add(tick);

    // Heading: words rise in once when the section arrives.
    const ctx = gsap.context(() => {
      gsap.from("[data-ribbon-word]", {
        yPercent: 110,
        rotate: 4,
        duration: 1,
        ease: "expo.out",
        stagger: 0.07,
        scrollTrigger: { trigger: headingRef.current, start: "top 85%", once: true },
      });
      gsap.from("[data-ribbon-row]", {
        clipPath: "inset(0 0 100% 0)",
        duration: 1.3,
        ease: "expo.inOut",
        stagger: 0.15,
        scrollTrigger: { trigger: section, start: "top 75%", once: true },
      });
    }, section);

    return () => {
      gsap.ticker.remove(tick);
      trigger.kill();
      io.disconnect();
      ctx.revert();
      rows.forEach((row) => {
        row.removeEventListener("pointerenter", onEnter);
        row.removeEventListener("pointerleave", onLeave);
      });
    };
  }, [reduced]);

  const titleWords = tRibbon("title").split(" ");
  const marqueeWords = tRibbon("marquee").split("|");

  return (
    <section
      ref={sectionRef}
      aria-labelledby="photo-ribbon-title"
      className="relative overflow-hidden bg-[#1B1C1A] py-16 text-[#F4F1EA] sm:py-24"
    >
      {/* Warm glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full bg-[var(--color-terracotta)]/35 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -bottom-48 h-[36rem] w-[36rem] rounded-full bg-[var(--color-marigold)]/25 blur-[120px]"
      />
      {/* Fine grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#F4F1EA_1px,transparent_1px),linear-gradient(90deg,#F4F1EA_1px,transparent_1px)] [background-size:64px_64px]"
      />

      <div className="relative mx-auto flex max-w-[var(--container-width)] flex-col gap-6 px-[var(--page-gutter)] lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-marigold)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-marigold)] opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-marigold)]" />
            </span>
            {tRibbon("eyebrow")}
          </p>
          <h2
            id="photo-ribbon-title"
            ref={headingRef}
            className="mt-4 max-w-3xl font-display text-[2.6rem] leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-7xl"
          >
            {titleWords.map((word, i) => (
              <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span
                  data-ribbon-word
                  className={cn(
                    "inline-block",
                    i === titleWords.length - 1 &&
                      "bg-gradient-to-r from-[var(--color-terracotta)] via-[var(--color-marigold)] to-[var(--color-marigold)] bg-clip-text text-transparent italic"
                  )}
                >
                  {word}
                  {i < titleWords.length - 1 ? " " : ""}
                </span>
              </span>
            ))}
          </h2>
        </div>
        <div className="max-w-sm lg:pb-3">
          <p className="text-base leading-relaxed text-[#F4F1EA]/75">{tRibbon("description")}</p>
          <Link
            href={SITE_ROUTES.gallery}
            className="group mt-5 inline-flex min-h-12 items-center gap-3 border border-[#F4F1EA]/30 px-5 text-xs font-bold uppercase tracking-[0.14em] transition-colors hover:border-[var(--color-marigold)] hover:bg-[var(--color-marigold)] hover:text-[#20211F]"
          >
            {tRibbon("cta")}
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </Link>
        </div>
      </div>

      <div className="relative mt-12 sm:mt-16">
        {/* Giant outlined words drifting behind the photos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden"
        >
          <div
            ref={marqueeRef}
            className="flex w-max gap-12 font-display text-[22vw] leading-none whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgba(244,241,234,0.14)] sm:text-[14vw]"
          >
            {[0, 1].map((set) =>
              marqueeWords.map((word, i) => (
                <span key={`${set}-${i}`}>
                  {word.trim()}
                  <span className="mx-[0.25em] inline-block h-[0.12em] w-[0.12em] translate-y-[-0.35em] rounded-full bg-[var(--color-terracotta)]/35 align-middle" />
                </span>
              ))
            )}
          </div>
        </div>

        <div className="relative flex flex-col gap-4 sm:gap-6">
          <div data-ribbon-row>
            <RibbonRow
              items={ROW_A}
              offset={0}
              reduced={reduced}
              rowRef={(node) => {
                rowRefs.current[0] = node;
              }}
            />
          </div>
          <div data-ribbon-row>
            <RibbonRow
              items={ROW_B}
              offset={ROW_A.length}
              reduced={reduced}
              rowRef={(node) => {
                rowRefs.current[1] = node;
              }}
            />
          </div>
        </div>
      </div>

      <p className="relative mt-8 px-[var(--page-gutter)] text-center text-[0.7rem] uppercase tracking-[0.2em] text-[#F4F1EA]/45">
        {tRibbon("hint")}
      </p>
    </section>
  );
}
