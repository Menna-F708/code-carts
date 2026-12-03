import Link from "next/link";

import FaqAccordion from "@/components/shared/faq-accordion";
import { Button } from "@/components/ui/button";
import { serviceFaqs } from "./services-data";

export default function CommonQuestions() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 md:px-8 md:py-16 lg:px-20 lg:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          {/* Left */}
          <div className="flex w-full flex-col lg:w-[400px] lg:shrink-0">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-[#E85D04]">
              <span className="h-px w-6 bg-[#E85D04]" aria-hidden="true" />
              Common questions
            </p>

            <h2 className="mt-4 text-[28px] font-bold leading-[36px] tracking-[-0.015em] text-[#111111] md:text-4xl md:leading-[44px] lg:text-[40px] lg:leading-[48px]">
              Questions About Our Services?
            </h2>

            <p className="mt-4 max-w-[400px] text-lg font-normal text-[#525252]">
              Development, hosting and ongoing care, explained. Can&rsquo;t find
              your answer? Contact us to discuss your requirements.
            </p>
            <Button
              variant="outline"
              render={<Link href="/contact" />}
              nativeButton={false}
              className="mt-6 h-10 w-fit rounded-full border-[#E85D04] bg-transparent px-5 text-xs font-semibold text-[#111111] hover:bg-[#FFF1E8]"
            >
              Contact Us
            </Button>
          </div>

          <FaqAccordion
            items={serviceFaqs}
            size="md"
            className="lg:max-w-[760px]"
          />
        </div>
      </div>
    </section>
  );
}