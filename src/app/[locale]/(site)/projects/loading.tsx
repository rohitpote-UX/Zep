"use client";

import { useTranslations } from "next-intl";
import { Container } from "@/components/ui";

export default function ProjectsLoading() {
  const tAcc = useTranslations("accessibility");

  return (
    <section
      aria-busy="true"
      aria-label={tAcc("loadingProjects")}
      className="pt-36 pb-24 sm:pt-44"
    >
      <Container>
        <div className="space-y-8">
          <div className="h-12 w-2/3 animate-pulse bg-[var(--color-surface)]" />
          <div className="h-36 w-full animate-pulse bg-[var(--color-surface)]" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="aspect-[4/3] animate-pulse bg-[var(--color-surface)]" />
            <div className="aspect-[4/3] animate-pulse bg-[var(--color-surface)]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
