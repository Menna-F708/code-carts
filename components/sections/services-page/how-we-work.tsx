import { cn } from "@/lib/utils";
import SectionHeader from "@/components/shared/section-header";
import { workSteps } from "./services-data";

export default function HowWeWork() {
  return (
    <section className="w-full bg-[#111111]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-14 md:px-8 md:py-16 lg:gap-12 lg:px-20 lg:py-24">
        <SectionHeader
          variant="dark"
          eyebrow="How we work"
          title="From Idea to Launch, Step by Step."
          className="max-w-none [&_h2]:text-[28px] [&_h2]:font-bold [&_h2]:leading-[36px] [&_h2]:tracking-[-0.015em] md:[&_h2]:text-4xl md:[&_h2]:leading-[44px] lg:[&_h2]:text-[48px] lg:[&_h2]:leading-[56px]"
        />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
          {workSteps.map((step, index) => {
            const isLast = index === workSteps.length - 1;
            return (
              <li
                key={step.number}
                className="relative flex gap-5 pb-8 lg:flex-col lg:gap-0 lg:pb-0"
              >
                {/* Marker + connector */}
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

                {/* Content */}
                <div className={cn("flex flex-col gap-2 lg:pr-4")}>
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
      </div>
    </section>
  );
}
