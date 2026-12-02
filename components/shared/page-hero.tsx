import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  description: string;
  buttonText: string;
  buttonHref: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  buttonText,
  buttonHref,
  secondaryButtonText,
  secondaryButtonHref,
}: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[600px] w-full items-center overflow-hidden bg-[#0B0B0C] md:min-h-[680px] lg:h-[750px]">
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
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-16 pt-32 md:px-10 md:pt-36 lg:px-20">
        <div className="max-w-[640px]">
          {eyebrow && (
            <p className="mb-4 flex items-center gap-2 text-[10px] font-medium uppercase tracking-wider text-neutral-300 md:mb-6 md:text-xs">
              <span className="size-1.5 rounded-full bg-[#E8590C]" />
              {eyebrow}
            </p>
          )}

          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[64px]">
            {title}
          </h1>

          <p className="mt-5 max-w-[540px] text-[18px] font-normal leading-[28px] text-[#A3A3A3] md:mt-6">
            {description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-10 md:gap-4">
            <Link
              href={buttonHref}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#E8590C] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#cf4f0a]"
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