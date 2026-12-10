import { cn } from "@/lib/utils";

type Step = { number: string; title: string; description: string };

type ProcessStepsProps = {
  steps: Step[];
  className?: string;
};

export default function ProcessSteps({ steps, className }: ProcessStepsProps) {
  const cols = steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-6";

  return (
    <ol
      className={cn(
        "grid grid-cols-1 sm:grid-cols-2 lg:gap-4",
        cols,
        className,
      )}
    >
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li
            key={step.number}
            className="relative flex gap-5 pb-8 lg:flex-col lg:gap-0 lg:pb-0"
          >
            <div className="flex flex-col items-center lg:mb-6 lg:flex-row">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-[#E85D04] bg-[#111111] text-base font-semibold text-white">
                {step.number}
              </span>
              {!isLast && (
                <span
                  className="mt-2 w-px flex-1 bg-white/20 lg:mt-0 lg:h-px lg:w-auto lg:flex-1"
                  aria-hidden="true"
                />
              )}
            </div>

            <div className="flex flex-col gap-2 lg:pr-4">
              <h3 className="text-xl font-semibold leading-7 text-white">
                {step.title}
              </h3>
              <p className="text-sm font-normal leading-5 text-[#A3A3A3]">
                {step.description}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
 