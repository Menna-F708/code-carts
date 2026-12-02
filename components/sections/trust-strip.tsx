import * as React from "react";
import Image from "next/image";

const steps = [
  { label: "Design", icon: "/icons/bi_vector-pen.png" },
  { label: "Develop", icon: "/icons/Vectorb.png" },
  { label: "Deploy", icon: "/icons/heroicons_rocket-launch.png" },
];

export default function TrustStrip() {
  return (
    <section className="w-full  border-neutral-200 bg-[#FAFAFA]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-8 md:gap-6 md:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-0 lg:px-20 lg:py-10">
        {/* Trust statement */}
        <div className="flex items-center gap-3 lg:gap-6">
          <Image
            src="/icons/Vector.png"
            alt=""
            width={32}
            height={24}
            className="size-8 shrink-0 object-contain lg:size-9"
          />
          <p className="text-lg font-normal leading-7 text-neutral-900 lg:max-w-[260px]">
            Trusted by startups, businesses and individuals.
          </p>
          <span
            className="ml-2 hidden h-12 w-px bg-neutral-200 lg:block"
            aria-hidden="true"
          />
        </div>

        {/* Steps */}
        <ul className="flex w-full items-center justify-between gap-3 md:gap-0 lg:w-auto lg:justify-start lg:gap-10">
          {steps.map((step, index) => (
            <React.Fragment key={step.label}>
              <li className="flex items-center gap-2 font-sans text-[16px] font-normal leading-[24px] text-neutral-600 md:gap-2.5 md:text-[18px]">
                <Image
                  src={step.icon}
                  alt=""
                  width={26}
                  height={26}
                  className="size-6 object-contain md:size-7"
                />
                {step.label}
              </li>
              {index < steps.length - 1 && (
                <li
                  className="hidden size-1.5 rounded-full bg-[#E8590C] lg:block"
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          ))}
        </ul>
      </div>
    </section>
  );
}