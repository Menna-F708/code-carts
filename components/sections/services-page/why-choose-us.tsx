 import SectionHeader from "@/components/shared/section-header";
import { whyChooseUs } from "./services-data";

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-[#FFFCFA]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-14 md:px-8 md:py-16 lg:gap-12 lg:px-20 lg:py-24">
        <SectionHeader
          eyebrow="Why choose us"
          title="One Team. Every Step of Your Digital Journey."
          className="max-w-none [&_h2]:text-[28px] [&_h2]:font-bold [&_h2]:leading-[36px] [&_h2]:tracking-[-0.015em] md:[&_h2]:text-4xl md:[&_h2]:leading-[44px] lg:[&_h2]:text-[48px] lg:[&_h2]:leading-[56px] xl:[&_h2]:whitespace-nowrap"
        />

        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {whyChooseUs.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex flex-col gap-4">
              <span className="flex size-10 items-center justify-center rounded-lg bg-[#FFF1E8]">
                <Icon className="size-5 text-[#E85D04]" strokeWidth={1.5} />
              </span>
              <h3 className="text-xl font-semibold leading-7 text-[#111111]">
                {title}
              </h3>
              <p className="max-w-[260px] text-sm font-normal leading-5 text-[#525252]">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}