"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";

export default function Loading() {
  const tAcc = useTranslations("accessibility");

  return (
    <section
      aria-busy="true"
      aria-label={tAcc("loadingPage")}
      className="pt-36 pb-24 sm:pt-44"
    >
      <Container>
        <div className="space-y-6">
          <div className="h-3 w-36 animate-pulse bg-[var(--color-surface)]" />
          <div className="h-14 w-3/4 animate-pulse bg-[var(--color-surface)] sm:h-20" />
          <div className="h-5 w-1/2 animate-pulse bg-[var(--color-surface)]" />
          <div className="mt-10 aspect-[16/9] w-full animate-pulse bg-[var(--color-surface)]" />
        </div>
      </Container>
    </section>
  );
}
