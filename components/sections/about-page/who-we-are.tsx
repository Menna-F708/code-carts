import SectionHeader from "@/components/shared/section-header";
import { cn } from "@/lib/utils";
import { headingClass, missionVision } from "./about-data";

export default function WhoWeAre() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-6 py-14 md:px-8 md:py-16 lg:gap-16 lg:px-20 lg:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          {/* Text */}
          <div className="flex w-full flex-col lg:max-w-[600px]">
            <SectionHeader
              eyebrow="Who we are"
              title="More Than Developers. Your Digital Technology Partners."
              className={headingClass}
            />
            <p className="mt-6 text-base font-normal leading-6 text-[#525252]">
              Code Crest brings together design, development, and technical
              expertise to help businesses transform their ideas into powerful
              digital experiences.
            </p>
            <p className="mt-4 text-sm font-normal leading-5 text-[#525252]">
              From the first concept to the final deployment, we work as one
              team to deliver solutions that are functional, scalable, and built
              around real user needs.
            </p>
          </div>

          {/* Diagram */}
          {/* Diagram */}
          <div className="relative w-full rounded-2xl bg-[#111111] p-6 lg:h-[320px] lg:w-[520px] lg:shrink-0">
            <p className="text-[10px] font-normal uppercase tracking-wider text-[#A3A3A3]">
              Connected by a shared purpose
            </p>

            {/* Lines: تحت الكبسولات */}
            <svg
              className="absolute inset-0 z-0 hidden h-full w-full lg:block"
              viewBox="0 0 520 320"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="117"
                y1="116"
                x2="212"
                y2="141"
                stroke="#E85D04"
                strokeWidth="1.5"
              />
              <line
                x1="398"
                y1="116"
                x2="308"
                y2="141"
                stroke="#E85D04"
                strokeWidth="1.5"
              />
              <line
                x1="125"
                y1="224"
                x2="212"
                y2="179 "
                stroke="#E85D04"
                strokeWidth="1.5"
              />
              <line
                x1="400"
                y1="224"
                x2="308"
                y2="179"
                stroke="#E85D04"
                strokeWidth="1.5"
              />
            </svg>

            <div className="relative z-10 mt-6 grid grid-cols-2 gap-4 lg:static lg:mt-0">
              {["Design", "Develop", "Support", "Deploy"].map((label, i) => (
                <span
                  key={label}
                  className={cn(
                    "flex h-11 items-center justify-center rounded-full border border-white/30 bg-[#111111] text-xs text-white lg:absolute lg:w-[112px]",
                    i === 0 && "lg:left-6 lg:top-[70px]",
                    i === 1 && "lg:right-6 lg:top-[72px]",
                    i === 2 && "lg:bottom-[52px] lg:left-6",
                    i === 3 && "lg:bottom-[52px] lg:right-6",
                  )}
                >
                  {label} 
                </span>
              ))}
            </div>

            <span className="relative z-10 mx-auto mt-4 flex h-[52px] w-[128px] items-center justify-center rounded-full bg-[#E85D04] text-sm font-semibold text-white lg:absolute lg:left-1/2 lg:top-1/2 lg:mt-0 lg:-translate-x-1/2 lg:-translate-y-1/2">
              One team
            </span>
          </div>
        </div>

        {/* Mission / Vision */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {missionVision.map(({ title, text, icon: Icon, highlighted }) => (
            <div
              key={title}
              className={cn(
                "flex flex-col gap-3 rounded-2xl border bg-white p-6 lg:p-8",
                highlighted ? "border-[#E85D04]" : "border-[#E8E8E8]",
              )}
            >
              <Icon className="size-5 text-[#E85D04]" strokeWidth={1.5} />
              <h3 className="mt-2 text-base font-semibold uppercase leading-6 text-[#111111]">
                {title}
              </h3>
              <p className="text-sm font-normal leading-5 text-[#525252]">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
