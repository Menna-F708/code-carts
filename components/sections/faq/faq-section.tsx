import Image from "next/image";
import Link from "next/link";
import { MinusIcon, PlusIcon } from "lucide-react";
  
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { contactPoints, faqs } from "./faq-data";

export default function FaqSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 md:px-8 md:py-16 lg:px-20 lg:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          {/* Left */}
          <div className="flex w-full flex-col lg:w-[380px] lg:shrink-0">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-[#E85D04]">
              <span className="h-px w-6 bg-[#E85D04]" aria-hidden="true" />
              FAQ
            </p>

            <h2 className="mt-4 text-[28px] font-semibold leading-[36px] tracking-[-0.005em] text-[#111111] md:text-4xl md:leading-[44px] lg:text-[40px] lg:leading-[48px]">
              Frequently asked <span className="text-[#E85D04]">questions</span>
            </h2>

            <p className="mt-4 text-base font-normal leading-6 text-[#525252] lg:mt-6">
              Development, hosting and ongoing care, explained. Can&rsquo;t find
              your answer? Contact us to discuss your requirements.
            </p>

            <Button
              render={<Link href="https://wa.me/" target="_blank" />}
              nativeButton={false}
              className="mt-6 h-11 w-full rounded-full bg-[#E85D04] px-6 text-sm font-semibold text-white hover:bg-[#cf5203] md:w-fit"
            >
              Chat on WhatsApp
            </Button>

            <ul className="mt-8 flex flex-col gap-4">
              {contactPoints.map((point) => (
                <li
                  key={point.text}
                  className="flex items-center gap-3 text-sm font-normal leading-5 text-[#525252]"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#FFF1E8]">
                    <Image
                      src={point.icon}
                      alt=""
                      width={21}
                      height={21}
                      className="size-4 object-contain"
                    />
                  </span>
                  {point.text}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: accordion */}
          <Accordion
            defaultValue={["item-0"]}
            className="flex w-full flex-col gap-4 lg:max-w-[790px]"
          >
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="group border-0 border-b-0 bg-transparent not-last:border-b-0 data-[open]:border-b-0"
              >
                {/* Question card */}
                <AccordionTrigger className="flex h-[72px] w-full items-center justify-between gap-4 rounded-xl border border-[#E8E8E8] bg-white px-6 py-0 text-left text-lg font-medium leading-7 text-[#111111] hover:no-underline [&>svg]:hidden">
                  <span className="flex-1">{faq.question}</span>

                  <span className="flex size-[38px] shrink-0 items-center justify-center rounded-lg border border-[#E8E8E8] bg-white">
                    <PlusIcon
                      className="size-[21px] text-[#111111] group-data-[open]:hidden"
                      strokeWidth={1.5}
                    />
                    <MinusIcon
                      className="hidden size-[21px] text-[#E85D04] group-data-[open]:block"
                      strokeWidth={1.5}
                    />
                  </span>
                </AccordionTrigger>

                {/* Answer */}
                <AccordionContent className="border-0 px-6 pb-2 pt-5 text-lg font-normal leading-7 text-[#525252]">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
} 