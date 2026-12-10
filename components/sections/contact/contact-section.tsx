import SectionHeader from "@/components/shared/section-header";
import ProjectInquiryForm from "./contact-form";
import { contactCards } from "./contact-data";

export default function ProjectInquiry() {
  return (
    <section className="w-full bg-[#FAFAFA]">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 md:px-8 md:py-16 lg:px-20 lg:py-20">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          {/* Left */}
          <div className="flex w-full flex-col lg:w-[400px] lg:shrink-0">
            <SectionHeader
              eyebrow="Get in touch"
              title="A Great Project Starts With a Conversation."
              className="max-w-none [&_h2]:text-[28px] [&_h2]:font-bold [&_h2]:leading-[36px] [&_h2]:tracking-[-0.015em] md:[&_h2]:text-4xl md:[&_h2]:leading-[44px] lg:[&_h2]:text-[40px] lg:[&_h2]:leading-[48px]"
            />

            <p className="mt-5 text-sm font-normal leading-5 text-[#525252]">
              Share your idea through the form, or connect with us directly.
            </p>

            <ul className="mt-8 flex flex-col gap-3">
              {contactCards.map(({ label, value, icon: Icon }) => (
                <li
                  key={label}
                  className="flex items-center gap-4 rounded-xl border border-[#E8E8E8] bg-white p-4"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF1E8]">
                    <Icon className="size-4 text-[#E85D04]" strokeWidth={1.5} />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs font-medium leading-4 text-[#111111]">
                      {label}
                    </span>
                    <span className="text-[11px] font-normal leading-4 text-[#525252]">
                      {value}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right */}
          <div className="w-full lg:max-w-[720px]">
            <ProjectInquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}