import SectionHeader from "@/components/shared/section-header";
import { capabilities, headingClass } from "./about-data";

export default function Capabilities() {
  return (
    <section className="w-full bg-[#FAFAFA]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-14 md:px-8 md:py-16 lg:px-20 lg:py-24">
        <SectionHeader
          eyebrow="Our capabilities"
          title="Driven by Technology. Focused on Results."
          className={`${headingClass} lg:[&_h2]:max-w-[900px]`}
        />

        <ul className="flex flex-col gap-4">
          {capabilities.map(({ title, icon: Icon }) => (
            <li
              key={title}
              className="flex flex-col gap-3 rounded-xl border border-[#E8E8E8] bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                <Icon className="size-5 text-[#E85D04]" strokeWidth={1.5} />
                <h3 className="text-base font-semibold leading-6 text-[#111111]">
                  {title}
                </h3>
              </div>
              <div className="flex items-center gap-8 text-[10px] text-[#525252] sm:gap-12">
                <span>[Technology name]</span>
                <span>[Tool name]</span>
              </div>
            </li>
          ))}
        </ul>

        <p className="text-xs font-normal leading-4 text-[#A3A3A3]">
          Technology details to be confirmed.
        </p>
      </div>
    </section>
  );
} 