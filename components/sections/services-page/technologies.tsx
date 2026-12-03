import SectionHeader from "@/components/shared/section-header";
import { techStack } from "./services-data";

export default function Technologies() {
  return (
    <section className="w-full bg-[#FAFAFA]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-14 md:px-8 md:py-16 lg:gap-12 lg:px-20 lg:py-24">
        <SectionHeader
          eyebrow="Our tech stack"
          title="Powered by the Right Technologies."
          className="max-w-none [&_h2]:text-[28px] [&_h2]:font-bold [&_h2]:leading-[36px] [&_h2]:tracking-[-0.015em] md:[&_h2]:text-4xl md:[&_h2]:leading-[44px] lg:[&_h2]:text-[48px] lg:[&_h2]:leading-[56px]"
        />

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {techStack.map((group) => (
            <li
              key={group.title}
              className="flex min-h-[160px] flex-col gap-4 rounded-2xl border border-[#E8E8E8] bg-white p-6"
            >
              <h3 className="text-base font-semibold leading-6 text-[#111111]">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-[#E8E8E8] bg-[#FAFAFA] px-2.5 py-1 text-[11px] font-normal leading-4 text-[#525252]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <p className="text-xs font-normal leading-4 text-[#525252]">
          Sample technologies shown for illustration; the stack is confirmed for
          each project.
        </p>
      </div>
    </section>
  );
}
