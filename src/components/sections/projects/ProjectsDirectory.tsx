"use client";

import { useMemo, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import {
  PROJECT_CATEGORY_KEY_MAP,
  PROJECT_STATUS_KEY_MAP,
} from "@/i18n/mappings";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { ZepLocale } from "@/data/zep";
import type { ProjectDetail, ProjectStatus } from "@/lib/api/types";
import { MOTION_EASES } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ApiStatusNotice, Button, ProjectCard } from "@/components/ui";

const PAGE_SIZE = 4;

type SortOrder = "latest" | "oldest";

export interface ProjectsDirectoryProps {
  readonly projects: readonly ProjectDetail[];
  readonly categories: readonly string[];
  readonly unavailable?: boolean;
  readonly locale?: ZepLocale;
}

export function ProjectsDirectory({
  projects,
  categories,
  unavailable = false,
}: ProjectsDirectoryProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const [isPending, startTransition] = useTransition();
  const tProjects = useTranslations("projects");
  const tCommon = useTranslations("common");

  const resolvedCategories = useMemo(() => {
    if (categories.length > 0) {
      return categories;
    }
    return Array.from(new Set(projects.map((p) => p.category))).filter(Boolean);
  }, [categories, projects]);

  const availableStatuses = useMemo(() => {
    const order: readonly ProjectStatus[] = ["Completed", "Ongoing", "Upcoming"];
    return order.filter((status) =>
      projects.some((project) => project.status === status)
    );
  }, [projects]);

  const availableLocations = useMemo(
    () =>
      Array.from(new Set(projects.map((project) => project.location))).filter(
        Boolean
      ),
    [projects]
  );

  const availableYears = useMemo(
    () =>
      Array.from(new Set(projects.map((project) => project.year)))
        .filter(Boolean)
        .sort((a, b) => b.localeCompare(a)),
    [projects]
  );

  const activeCategory = searchParams.get("category") ?? "All";
  const activeStatus = searchParams.get("status") ?? "All";
  const activeLocation = searchParams.get("location") ?? "All";
  const activeYear = searchParams.get("year") ?? "All";
  const searchQuery = searchParams.get("q") ?? "";
  const sortOrder: SortOrder =
    searchParams.get("sort") === "oldest" ? "oldest" : "latest";
  const requestedPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const currentPage =
    Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const translateCategory = (cat: string) => {
    if (cat === "All") return tCommon("all");
    const key = PROJECT_CATEGORY_KEY_MAP[cat];
    return key ? tProjects(`categories.${key}`) : cat;
  };

  const translateStatus = (status: string) => {
    const key = PROJECT_STATUS_KEY_MAP[status];
    return key ? tProjects(`status.${key}`) : status;
  };

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (!value || value === "All" || (key === "page" && value === "1")) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }

    const queryString = next.toString();
    const targetUrl = queryString ? `${pathname}?${queryString}` : pathname;
    startTransition(() => {
      router.replace(targetUrl, { scroll: false });
    });
  };

  const resetAllFilters = () => {
    startTransition(() => {
      router.replace(pathname, { scroll: false });
    });
  };

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const matched = projects.filter((project) => {
      if (activeCategory !== "All" && project.category !== activeCategory) {
        return false;
      }
      if (activeStatus !== "All" && project.status !== activeStatus) {
        return false;
      }
      if (activeLocation !== "All" && project.location !== activeLocation) {
        return false;
      }
      if (activeYear !== "All" && project.year !== activeYear) {
        return false;
      }
      if (normalizedQuery.length > 0) {
        const haystack = [
          project.title,
          project.category,
          project.location,
          project.summary,
          project.year,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }
      return true;
    });

    return [...matched].sort((a, b) => {
      const yearA = Number.parseInt(a.year, 10) || 0;
      const yearB = Number.parseInt(b.year, 10) || 0;
      return sortOrder === "oldest" ? yearA - yearB : yearB - yearA;
    });
  }, [
    activeCategory,
    activeLocation,
    activeStatus,
    activeYear,
    projects,
    searchQuery,
    sortOrder,
  ]);

  if (unavailable) {
    return <ApiStatusNotice contextLabel={tProjects("directory.noticeContext")} />;
  }

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProjects = filteredProjects.slice(0, safePage * PAGE_SIZE);
  const hasMore = paginatedProjects.length < filteredProjects.length;

  const activeFilters: Array<{ key: string; label: string; value: string }> = [];
  if (activeCategory !== "All") {
    activeFilters.push({
      key: "category",
      label: tProjects("filters.chipCategory"),
      value: translateCategory(activeCategory),
    });
  }
  if (activeStatus !== "All") {
    activeFilters.push({
      key: "status",
      label: tProjects("filters.statusLabel"),
      value: translateStatus(activeStatus),
    });
  }
  if (activeLocation !== "All") {
    activeFilters.push({
      key: "location",
      label: tProjects("filters.locationLabel"),
      value: activeLocation,
    });
  }
  if (activeYear !== "All") {
    activeFilters.push({
      key: "year",
      label: tProjects("filters.yearLabel"),
      value: activeYear,
    });
  }
  if (searchQuery.trim().length > 0) {
    activeFilters.push({
      key: "q",
      label: tProjects("filters.searchLabel"),
      value: searchQuery.trim(),
    });
  }

  return (
    <div className="space-y-10">
      <div className="space-y-6 border border-[var(--color-line)] bg-[var(--color-surface)]/55 p-5 sm:p-8">
        <fieldset className="space-y-3">
          <legend className="text-eyebrow text-[var(--color-muted-ink)]">
            {tProjects("filters.categoryLegend")}
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {["All", ...resolvedCategories].map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => updateParams({ category, page: null })}
                  data-cursor="button"
                  className={cn(
                    "min-h-10 border px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors",
                    isActive
                      ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                      : "border-[var(--color-line)] bg-transparent text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                  )}
                >
                  {translateCategory(category)}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid grid-cols-1 gap-5 border-t border-[var(--color-line)] pt-6 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <label
              htmlFor="zep-project-search"
              className="text-eyebrow mb-2 block text-[var(--color-muted-ink)]"
            >
              {tProjects("filters.searchLabel")}
            </label>
            <div className="relative flex items-center">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--color-muted-ink)]"
                strokeWidth={1.5}
              />
              <input
                id="zep-project-search"
                type="search"
                value={searchQuery}
                onChange={(e) =>
                  updateParams({ q: e.target.value || null, page: null })
                }
                placeholder={tProjects("filters.searchPlaceholder")}
                className="min-h-11 w-full border border-[var(--color-line)] bg-[var(--color-paper)] pr-4 pl-10 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted-ink)]/70 focus:border-[var(--color-ink)] focus:outline-none"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="zep-filter-status"
              className="text-eyebrow mb-2 block text-[var(--color-muted-ink)]"
            >
              {tProjects("filters.statusLabel")}
            </label>
            <select
              id="zep-filter-status"
              value={activeStatus}
              onChange={(e) =>
                updateParams({ status: e.target.value, page: null })
              }
              className="min-h-11 w-full border border-[var(--color-line)] bg-[var(--color-paper)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-ink)] focus:outline-none"
            >
              <option value="All">{tProjects("filters.allStatuses")}</option>
              {availableStatuses.map((status) => (
                <option key={status} value={status}>
                  {translateStatus(status)}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="zep-filter-location"
              className="text-eyebrow mb-2 block text-[var(--color-muted-ink)]"
            >
              {tProjects("filters.locationLabel")}
            </label>
            <select
              id="zep-filter-location"
              value={activeLocation}
              onChange={(e) =>
                updateParams({ location: e.target.value, page: null })
              }
              className="min-h-11 w-full border border-[var(--color-line)] bg-[var(--color-paper)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-ink)] focus:outline-none"
            >
              <option value="All">{tProjects("filters.allLocations")}</option>
              {availableLocations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="zep-filter-year"
              className="text-eyebrow mb-2 block text-[var(--color-muted-ink)]"
            >
              {tProjects("filters.yearLabel")}
            </label>
            <select
              id="zep-filter-year"
              value={activeYear}
              onChange={(e) => updateParams({ year: e.target.value, page: null })}
              className="min-h-11 w-full border border-[var(--color-line)] bg-[var(--color-paper)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-ink)] focus:outline-none"
            >
              <option value="All">{tProjects("filters.allYears")}</option>
              {availableYears.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label
              htmlFor="zep-sort-order"
              className="text-eyebrow mb-2 block text-[var(--color-muted-ink)]"
            >
              {tProjects("filters.sortLabel")}
            </label>
            <select
              id="zep-sort-order"
              value={sortOrder}
              onChange={(e) =>
                updateParams({
                  sort: e.target.value === "oldest" ? "oldest" : null,
                })
              }
              className="min-h-11 w-full border border-[var(--color-line)] bg-[var(--color-paper)] px-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-ink)] focus:outline-none"
            >
              <option value="latest">{tProjects("filters.sortLatest")}</option>
              <option value="oldest">{tProjects("filters.sortOldest")}</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-line)] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              aria-live="polite"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-muted-ink)]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>
                {isPending
                  ? tProjects("directory.updating")
                  : filteredProjects.length === 1
                    ? tProjects("directory.countOne", {
                        count: filteredProjects.length,
                      })
                    : tProjects("directory.countMany", {
                        count: filteredProjects.length,
                      })}
              </span>
            </span>

            {activeFilters.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => updateParams({ [chip.key]: null, page: null })}
                className="inline-flex min-h-8 items-center gap-1.5 border border-[var(--color-ink)]/25 bg-[var(--color-paper)] px-3 py-1 text-xs text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              >
                <span className="text-[var(--color-muted-ink)]">
                  {chip.label}:
                </span>
                <span>{chip.value}</span>
                <X className="h-3 w-3" strokeWidth={1.5} />
              </button>
            ))}
          </div>

          {activeFilters.length > 0 ? (
            <button
              type="button"
              onClick={resetAllFilters}
              className="min-h-9 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-ink)] underline underline-offset-4 hover:text-[var(--color-ink)]"
            >
              {tProjects("filters.reset")}
            </button>
          ) : null}
        </div>
      </div>

      <div
        className={cn(
          "transition-opacity duration-200",
          isPending && "opacity-60"
        )}
      >
        {projects.length === 0 ? (
          <div className="border border-[var(--color-line)] bg-[var(--color-surface)]/40 px-6 py-16 text-center">
            <p className="text-eyebrow text-[var(--color-accent-ink)]">
              {tProjects("directory.eyebrow")}
            </p>
            <h2 className="text-h3 mt-3 text-[var(--color-ink)]">
              {tProjects("emptyState")}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[var(--color-muted-ink)]">
              {tProjects("directory.emptySubtext")}
            </p>
          </div>
        ) : paginatedProjects.length === 0 ? (
          <div className="border border-[var(--color-line)] bg-[var(--color-surface)]/40 px-6 py-16 text-center">
            <p className="text-eyebrow text-[var(--color-accent-ink)]">
              {tProjects("directory.noMatchesEyebrow")}
            </p>
            <h2 className="text-h3 mt-3 text-[var(--color-ink)]">
              {tProjects("directory.noMatchesTitle")}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[var(--color-muted-ink)]">
              {tProjects("directory.noMatchesBody")}
            </p>
            <div className="mt-8">
              <Button variant="primary" size="md" onClick={resetAllFilters}>
                {tProjects("filters.resetAll")}
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
              {paginatedProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 14 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.35,
                    delay: prefersReducedMotion ? 0 : Math.min(index * 0.05, 0.2),
                    ease: MOTION_EASES.framerOut,
                  }}
                >
                  <ProjectCard project={project} priority={index < 2} />
                </motion.div>
              ))}
            </div>

            {hasMore ? (
              <div className="mt-14 flex justify-center">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => updateParams({ page: String(safePage + 1) })}
                >
                  {tProjects("directory.loadMore", {
                    remaining: filteredProjects.length - paginatedProjects.length,
                  })}
                </Button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
