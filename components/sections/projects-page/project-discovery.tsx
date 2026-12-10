"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, SearchIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  categories,
  discoveryProjects,
  PAGE_SIZE,
  type Category,
} from "./projects-page-data";

export default function ProjectDiscovery() {
  const [category, setCategory] = React.useState<Category>("All Projects");
  const [query, setQuery] = React.useState("");
  const [page, setPage] = React.useState(1);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return discoveryProjects.filter((p) => {
      const matchCategory =
        category === "All Projects" || p.category === category;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-14 md:px-8 md:py-16 lg:gap-12 lg:px-20 lg:py-20">
        {/* Header + search */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="text-[28px] font-bold leading-[36px] tracking-[-0.015em] text-[#111111] md:text-4xl md:leading-[44px]">
              Explore our projects
            </h2>
            <p className="mt-2 text-sm font-normal leading-5 text-[#525252]">
              Six sample concepts. Not commissioned client work.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 lg:w-[320px]">
            <label
              htmlFor="project-search"
              className="text-[14px] font-normal leading-4 text-[#111111]"
            >
              Search projects by name
            </label>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#A3A3A3]" />
              <Input
                id="project-search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search projects..."
                className="h-11 rounded-lg border border-[#E8E8E8] !bg-white pl-9 text-sm shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0"
              />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4">
          <div className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCategory(c);
                  setPage(1);
                }}
                aria-pressed={category === c}
                className={cn(
                  "h-9 shrink-0 rounded-full border px-4 text-xs font-medium transition-colors",
                  category === c
                    ? "border-[#E85D04] bg-[#E85D04] text-white"
                    : "border-[#E8E8E8] bg-white text-[#525252] hover:border-[#E85D04] hover:text-[#E85D04]",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs font-normal leading-4 text-[#525252]">
            <p>
              Showing {visible.length} of {filtered.length} projects
            </p>
            <p className="hidden text-[10px] uppercase tracking-wider text-[#A3A3A3] sm:block">
              Sample projects
            </p>
          </div>
        </div>

        {/* Grid */}
        {/* Grid */}
        {visible.length > 0 ? (
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8E8E8] bg-white transition-colors duration-200 hover:border-[#E85D04]"
                >
                  {/* Image container: خلفية رمادية والصورة لازقة في الأسفل */}
                  <div className="flex h-[200px] w-full shrink-0 items-end justify-center bg-[#FAFAFA] px-5 md:h-[220px] lg:h-[256px]">
                    <div className="relative h-[85%] w-full overflow-hidden rounded-t-lg border border-b-0 border-[#E8E8E8] bg-white">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        quality={90}
                        sizes="(min-width: 1024px) 410px, (min-width: 768px) 50vw, 100vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <p className="text-[10px] font-medium uppercase tracking-wider text-[#E85D04]">
                      {p.label}
                    </p>
                    <h3 className="text-lg font-semibold leading-7 text-[#111111] transition-colors group-hover:text-[#E85D04]">
                      {p.name}
                    </h3>
                    <p className="text-sm font-normal leading-5 text-[#525252]">
                      {p.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-4">
                      <ul className="flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                          <li
                            key={t}
                            className="rounded-md border border-[#E8E8E8] bg-[#FAFAFA] px-2 py-0.5 text-[10px] leading-4 text-[#525252]"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#E85D04]">
                        View Project
                        <ArrowRightIcon className="size-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-16 text-center text-sm text-[#525252]">
            No projects match your search.
          </p>
        )} 

        {/* Pagination */}
        <div className="flex flex-col items-center gap-3">
          <nav
            aria-label="Pagination"
            className="flex items-center justify-center gap-6 text-base text-[#525252]"
          >
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={current === 1}
              className="transition-colors hover:text-[#E85D04] disabled:opacity-40 disabled:hover:text-[#525252]"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                aria-current={n === current ? "page" : undefined}
                className={cn(
                  "flex size-10 items-center justify-center rounded-lg border text-base",
                  n === current
                    ? "border-[#E85D04] text-[#E85D04]"
                    : "border-transparent hover:border-[#E8E8E8]",
                )}
              >
                {n}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={current === totalPages}
              className="transition-colors hover:text-[#E85D04] disabled:opacity-40 disabled:hover:text-[#525252]"
            >
              Next
            </button>
          </nav>

          <p className="text-[11px] font-normal leading-4 text-[#A3A3A3]">
            Page {current} of {totalPages}
            {" · "}
            {visible.length === filtered.length
              ? filtered.length === discoveryProjects.length
                ? "All six projects shown"
                : `All ${filtered.length} matching projects shown`
              : `Showing ${visible.length} of ${filtered.length} projects`}
          </p>
        </div>
      </div>
    </section>
  );
} 