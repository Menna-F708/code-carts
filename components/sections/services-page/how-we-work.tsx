import ProcessSteps from "@/components/shared/process-steps";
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
        <ProcessSteps steps={workSteps} />
      </div>
    </section>
  );
}