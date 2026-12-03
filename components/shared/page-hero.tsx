import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  breadcrumb?: Crumb[];
  eyebrow?: string;
  eyebrowStyle?: "dot" | "line";
  title: ReactNode;
  description: string;
  buttonText: string;
  buttonHref: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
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
}: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[600px] w-full items-center overflow-hidden bg-[#111111] md:min-h-[680px] lg:min-h-[750px]">
      {/* Background */}
      <Image
        src="/images/Hero Background.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[70%_center] md:object-center"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/70 via-black/40 to-black/60 md:bg-gradient-to-r md:from-black/80 md:via-black/30 md:to-transparent"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-16 pt-32 md:px-10 md:pt-36 lg:px-20 lg:pb-24 lg:pt-44">
        <div className="max-w-[760px]">
          {/* Breadcrumb */}
          {breadcrumb && breadcrumb.length > 0 && (
            <nav aria-label="Breadcrumb" className="mb-6 lg:mb-8">
              <ol className="flex items-center gap-2 text-sm font-normal leading-5">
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

          {/* Eyebrow */}
          {eyebrow && (
            <p className="mb-4 flex items-center gap-3 text-[10px] font-medium uppercase tracking-wider text-[#E85D04] md:mb-6 md:text-xs">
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

          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[64px]">
            {title}
          </h1>

          <p className="mt-5 max-w-[560px] text-base font-normal leading-6 text-[#A3A3A3] md:mt-6 lg:text-lg lg:leading-7">
            {description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-10 md:gap-4">
            <Link
              href={buttonHref}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#E85D04] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#cf5203]"
            >
              {buttonText}
            </Link>

            {secondaryButtonText && secondaryButtonHref && (
              <Link
                href={secondaryButtonHref}
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {secondaryButtonText}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}