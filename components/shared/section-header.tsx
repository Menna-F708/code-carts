import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  className?: string;
  variant?: "light" | "dark";
};

export default function SectionHeader({
  eyebrow,
  title,
  className,
  variant = "light",
}: SectionHeaderProps) {
  return (
    <div className={cn("w-full max-w-[640px]", className)}>
      <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-[#E8590C]">
        <span className="h-px w-6 bg-[#E8590C]" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 text-[28px] font-semibold leading-[36px] tracking-[-0.005em] md:text-4xl md:leading-[44px] lg:text-5xl lg:leading-[56px]",
          variant === "dark" ? "text-white" : "text-[#111111]",
        )}
      >
        {title}
      </h2>
    </div>
  );
}  