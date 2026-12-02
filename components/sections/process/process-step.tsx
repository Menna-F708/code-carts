 import { cn } from "@/lib/utils";

type ProcessStepProps = {
  number: string;
  title: string;
  description: string;
  tags: string[];
  isLast?: boolean;
};

export default function ProcessStep({
  number,
  title,
  description,
  tags,
  isLast = false,
}: ProcessStepProps) {
  return (
    <li className="relative flex gap-5 lg:flex-col lg:gap-0">
      {/* Marker + connector */}
      <div className="flex flex-col items-center lg:mb-6 lg:flex-row lg:items-center">
        <span
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-[#E85D04] text-base font-semibold text-white lg:size-14 lg:text-lg",
            isLast ? "bg-[#E85D04]" : "bg-[#111111]",
          )}
        >
          {number}
        </span>

        {!isLast && (
          <span
            className="mt-2 w-px flex-1 bg-white/20 lg:mt-0 lg:ml-0 lg:h-px lg:w-auto lg:flex-1"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Content */}
      <div
        className={cn(
          "flex flex-1 flex-col pb-10 lg:pb-0 lg:pr-8",
          isLast && "lg:pr-0",
        )}
      >
        <h3 className="text-2xl font-semibold leading-8 text-white">{title}</h3>

        <p className="mt-3 text-[16px] font-normal leading-[24px] text-[#A3A3A3] lg:min-h-[96px]">
          {description}
        </p>
        <div className="my-5 h-px w-full bg-[#3A3A3A]" aria-hidden="true" />
        <p className="text-[11px] font-normal leading-4 text-[#A3A3A3]">
          {tags.join(" · ")}
        </p>
      </div>
    </li>
  );
} 