import Link from "next/link";

import { cn } from "@/lib/utils";

type CtaBannerProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryText: string;
  primaryHref: string;
  secondaryText: string;
  secondaryHref: string;
  variant?: "light" | "dark";
};

export default function CtaBanner({
  eyebrow,
  title,
  description,
  primaryText,
  primaryHref,
  secondaryText,
  secondaryHref,
  variant = "dark",
}: CtaBannerProps) {
  const isDark = variant === "dark";

  return (
    <section className={cn("w-full", isDark ? "bg-[#111111]" : "bg-[#FAFAFA]")}>
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-6 px-6 py-14 text-center md:px-8 md:py-16 lg:px-20 lg:py-24">
        {eyebrow && (
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-[#E85D04]">
            <span className="h-px w-6 bg-[#E85D04]" aria-hidden="true" />
            {eyebrow}
          </p>
        )}

        <h2
          className={cn(
            "max-w-[820px] text-[28px] font-bold leading-[36px] tracking-[-0.015em] md:text-4xl md:leading-[44px] lg:text-[48px] lg:leading-[56px]",
            isDark ? "text-white" : "text-[#111111]",
          )}
        >
          {title}
        </h2>

        <p
          className={cn(
            "max-w-[560px] text-base font-normal leading-6 lg:text-lg lg:leading-7",
            isDark ? "text-[#A3A3A3]" : "text-[#525252]",
          )}
        >
          {description}
        </p>

        <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
         <Link
            href={primaryHref}
            className="inline-flex h-12 items-center justify-center rounded-full bg-[#E85D04] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#cf5203]"
          >
            {primaryText}
          </Link>
          <Link
            href={secondaryHref}
            className={cn(
              "inline-flex h-12 items-center justify-center rounded-full border px-7 text-sm font-semibold transition-colors",
              isDark
                ? "border-white/40 text-white hover:bg-white/10"
                : "border-[#E8E8E8] bg-white text-[#111111] hover:border-[#E85D04]",
            )}
          >
            {secondaryText}
          </Link>
        </div>
      </div>
    </section>
  );
}
