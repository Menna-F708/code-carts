 import SectionHeader from "@/components/shared/section-header";
import { headingClass, values } from "./about-data";

export default function Values() {
  return (
    <section className="w-full bg-[#FFFCFA]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-14 md:px-8 md:py-16 lg:gap-12 lg:px-20 lg:py-24">
        <SectionHeader
          eyebrow="What drives us"
          title="The Principles Behind Everything We Build."
          className={`${headingClass} lg:[&_h2]:max-w-[900px]`}
        />

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ title, text, icon: Icon }) => (
            <li
              key={title}
              className="flex min-h-[176px] flex-col gap-3 rounded-2xl border border-[#E8E8E8] bg-white p-6"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-[#FFF1E8]">
                <Icon className="size-4 text-[#E85D04]" strokeWidth={1.5} />
              </span>
              <h3 className="mt-2 text-base font-semibold leading-6 text-[#111111]">
                {title}
              </h3>
              <p className="text-xs font-normal leading-5 text-[#525252]">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
} 