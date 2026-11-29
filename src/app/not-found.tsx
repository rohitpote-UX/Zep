import Image from "next/image";
import Link from "next/link";
import { Instrument_Serif, Manrope } from "next/font/google";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ZEP_MEDIA_SLOTS } from "@/data/zep-media";
import { Container } from "@/components/ui";
import { SITE_ROUTES } from "@/lib/constants";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export default function RootNotFound() {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[var(--color-paper)] text-[var(--color-ink)] antialiased">
        <section className="flex min-h-[82dvh] items-center pt-20 pb-20 sm:pt-28">
          <Container>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-eyebrow mb-4 text-[var(--color-accent-ink)]">
                  Error 404 &middot; Route Not Found
                </p>
                <h1 className="text-h1 text-[var(--color-ink)]">
                  Looks like this path wasn&apos;t built.
                </h1>
                <p className="mt-6 max-w-xl text-[var(--color-muted-ink)]">
                  The architectural route or document you requested could not be
                  located. Return to our homepage or browse selected residential
                  and commercial commissions.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link
                    href={SITE_ROUTES.home}
                    className="inline-flex min-h-11 items-center gap-3 border border-[var(--color-ink)] bg-[var(--color-ink)] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-paper)] transition-colors hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[#20211F]"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                    <span>Back to Homepage</span>
                  </Link>
                  <Link
                    href={SITE_ROUTES.projects}
                    className="inline-flex min-h-11 items-center gap-3 border border-[var(--color-ink)]/35 px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
                  >
                    <span>Explore Projects</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--color-surface)]">
                  <Image
                    src={ZEP_MEDIA_SLOTS.whyZepStudio.src}
                    alt={ZEP_MEDIA_SLOTS.whyZepStudio.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={ZEP_MEDIA_SLOTS.whyZepStudio.blurDataURL}
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>
      </body>
    </html>
  );
}
