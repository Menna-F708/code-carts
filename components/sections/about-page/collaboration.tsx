import ProcessSteps from "@/components/shared/process-steps";
import SectionHeader from "@/components/shared/section-header";
import { collabSteps, headingClass } from "./about-data";

export default function Collaboration() {
  return (
    <section className="w-full bg-[#111111]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-14 md:px-8 md:py-16 lg:gap-16 lg:px-20 lg:py-24">
        <SectionHeader
          variant="dark"
          eyebrow="Our collaboration"
          title="One Team. Different Skills. One Shared Goal."
          className={`${headingClass} lg:[&_h2]:max-w-[900px]`}
        />
        <ProcessSteps steps={collabSteps} />
      </div>
    </section>
  );
} 