import Link from "next/link";

import { Button } from "@/components/ui/button";

const details = [
  {
    label: "The Challenge",
    text: "Make product discovery feel effortless.",
  },
  {
    label: "The Approach",
    text: "Clear collections. Thoughtful product details.",
  },
  {
    label: "The Build",
    text: "A responsive storefront, from browse to checkout.",
  },
];

export default function ProjectStory() {
  return (
    <section className="w-full bg-[#111111]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 py-14 md:px-8 md:py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:px-20 lg:py-24">
        {/* Left */}
        {/* Left: 520 x 306 | gap 24 */}
        <div className="flex w-full flex-col gap-6 lg:w-[520px] lg:shrink-0">
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-[#E85D04]">
            <span className="h-px w-6 bg-[#E85D04]" aria-hidden="true" />
            Behind the build
          </p>

          <h2 className="max-w-[460px] text-[32px] font-bold leading-[40px] tracking-[-0.015em] text-white md:text-4xl md:leading-[44px] lg:text-[44px] lg:leading-[52px]">
            Every Project Has a Story.
          </h2>

          <p className="max-w-[520px] text-base font-normal leading-6 text-[#A3A3A3]">
            Discover the challenges, creative decisions, and technical solutions
            behind our work.
          </p>

          <Button
            render={<Link href="/projects" />}
            nativeButton={false}
            className="h-11 w-full rounded-full bg-[#E85D04] px-6 text-sm font-semibold text-white hover:bg-[#cf5203] sm:w-fit"
          >
            Explore Our Projects
          </Button>
        </div>

        {/* Right: concept card (664 x 343) */}
        <div className="flex w-full flex-col gap-6 rounded-2xl border border-[#3A3A3A] p-6 md:p-8 lg:w-[664px] lg:shrink-0">
          {/* Title row */}
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-semibold leading-8 text-white">
              Nova Commerce
            </h3>
            <span className="text-sm font-normal uppercase leading-5 text-[#E85D04]">
              Concept
            </span>
          </div>

          {/* Divider under title */}
          <div className="h-px w-full bg-[#3A3A3A]" aria-hidden="true" />

          {/* Details */}
          <dl className="flex flex-col gap-6">
            {details.map((d, i) => (
              <div key={d.label} className="flex flex-col gap-2">
                <dt className="text-sm font-normal uppercase leading-5 text-[#E85D04]">
                  {d.label}
                </dt>
                <dd className="text-lg font-normal leading-7 text-[#D4D4D4]">
                  {d.text}
                </dd>

                {i < details.length - 1 && (
                  <div
                    className="mt-4 h-px w-full bg-[#3A3A3A]"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}