import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  breadcrumb?: Crumb[];
  eyebrow?: string;
  eyebrowStyle?: "dot" | "line";
  title: ReactNode;
  description: string;
  buttonText?: string;
  buttonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
  compact?: boolean;
};

export default function PageHero({
  breadcrumb,
  eyebrow,
  eyebrowStyle = "dot",
  title,
  description,
  buttonText,
  buttonHref,
  secondaryButtonText,
  secondaryButtonHref,
  compact = false,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative isolate flex w-full items-center overflow-hidden bg-[#111111]",
        compact
          ? "min-h-[480px] md:min-h-[520px] lg:min-h-[560px]"
          : "min-h-[600px] md:min-h-[680px] lg:min-h-[750px]",
      )}
    >
      <Image
        src="/images/Hero Background.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[75%_center] md:object-right"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/40 to-black/60 md:bg-gradient-to-r md:from-black/80 md:via-black/30 md:to-transparent"
        aria-hidden="true"
      />

      <div
        className={cn(
          "mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-20",
          compact
            ? "pb-12 pt-28 md:pt-32 lg:pb-16 lg:pt-40"
            : "pb-16 pt-32 md:pt-36 lg:pb-24 lg:pt-44",
        )}
      >
        <div className={compact ? "max-w-[560px]" : "max-w-[760px]"}>
          {breadcrumb && breadcrumb.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-5 lg:mb-6">
              <ol className="flex items-center gap-2 text-xs font-normal leading-4 md:text-sm md:leading-5">
                {breadcrumb.map((crumb, index) => {
                  const isLast = index === breadcrumb.length - 1;
                  return (
                    <li key={crumb.label} className="flex items-center gap-2">
                      {crumb.href && !isLast ? (
                        <Link
                          href={crumb.href}
                          className="text-[#A3A3A3] transition-colors hover:text-white"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span
                          className="text-white"
                          aria-current={isLast ? "page" : undefined}
                        >
                          {crumb.label}
                        </span>
                      )}
                      {!isLast && (
                        <span className="text-[#A3A3A3]" aria-hidden="true">
                          /
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          {eyebrow && (
            <p className="mb-4 flex items-center gap-3 text-[10px] font-medium uppercase tracking-wider text-[#E85D04] md:text-xs">
              {eyebrowStyle === "line" ? (
                <span className="h-px w-6 bg-[#E85D04]" aria-hidden="true" />
              ) : (
                <span className="size-1.5 rounded-full bg-[#E85D04]" />
              )}
              <span
                className={eyebrowStyle === "dot" ? "text-neutral-300" : ""}
              >
                {eyebrow}
              </span>
            </p>
          )}

          <h1
            className={cn(
              "font-bold tracking-tight text-white",
              compact
                ? "text-[32px] leading-[1.15] sm:text-4xl lg:text-5xl lg:leading-[1.15]"
                : "text-4xl leading-[1.1] sm:text-5xl lg:text-[64px]",
            )}
          >
            {title}
          </h1>

          <p
            className={cn(
              "mt-5 font-normal text-[#A3A3A3] md:mt-6",
              compact
                ? "max-w-[460px] text-sm leading-5 lg:text-base lg:leading-6"
                : "max-w-[560px] text-base leading-6 lg:text-lg lg:leading-7",
            )}
          >
            {description}
          </p>

          {(buttonText || secondaryButtonText) && (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-10 md:gap-4">
              {buttonText && buttonHref && (
                <Link
                  href={buttonHref}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[#E85D04] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#cf5203]"
                >
                  {buttonText}
                </Link>
              )}
              {secondaryButtonText && secondaryButtonHref && (
                <Link
                  href={secondaryButtonHref}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {secondaryButtonText}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}