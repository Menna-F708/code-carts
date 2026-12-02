import SectionHeader from "@/components/shared/section-header";
import ProcessStep from "./process-step";
import { steps } from "./process-data";

export default function ProcessSection() {
  return (
    <section className="w-full bg-[#111111]">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-14 md:px-8 md:py-16 lg:px-20 lg:py-24">
        {/* Header */}
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <SectionHeader
            variant="dark"
            eyebrow="Our Process"
            title="From idea to launch in four connected stages."
          />

          <p className="max-w-[400px] text-base font-normal leading-6 text-[#A3A3A3] lg:mt-9">
            Each stage builds on the last, so the decisions made early carry
            through design, development and delivery.
          </p>
        </div>

        {/* Steps */}
        <ol className="mt-10 grid grid-cols-1 lg:mt-16 lg:grid-cols-4 lg:gap-0">
          {steps.map((step, index) => (
            <ProcessStep
              key={step.number}
              {...step}
              isLast={index === steps.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}  