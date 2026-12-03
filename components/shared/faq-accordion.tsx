"use client";

import { MinusIcon, PlusIcon } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

type FaqItem = { question: string; answer: string };

type FaqAccordionProps = {
  items: FaqItem[];
  className?: string;
  size?: "md" | "lg";
};

export default function FaqAccordion({
  items,
  className,
  size = "lg",
}: FaqAccordionProps) {
  const isLg = size === "lg";

  return (
    <Accordion
      defaultValue={["item-0"]}
      className={cn(
        "flex w-full flex-col",
        isLg ? "gap-4" : "gap-3",
        className,
      )}
    >
      {items.map((faq, index) => (
        <AccordionItem
          key={faq.question}
          value={`item-${index}`}
          className="group border-0 border-b-0 bg-transparent not-last:border-b-0 data-[open]:border-b-0"
        >
          <AccordionTrigger
            className={cn(
              "flex w-full items-center justify-between gap-4 border border-[#E8E8E8] bg-white text-left font-medium text-[#111111] hover:no-underline [&_[data-slot=accordion-trigger-icon]]:hidden",
              isLg
                ? "min-h-[68px] rounded-2xl px-6 py-4 text-lg leading-7"
                : "h-14 rounded-xl px-5 py-0 text-sm leading-5",
            )}
          >
            <span className="flex-1">{faq.question}</span>

            <span
              className={cn(
                "relative flex shrink-0 items-center justify-center border border-[#E8E8E8] bg-white transition-colors duration-300 group-data-[open]:border-[#E85D04]/40",
                isLg ? "size-[38px] rounded-lg" : "size-6 rounded-md",
              )}
            >
              <PlusIcon
                className={cn(
                  "absolute text-[#111111] transition-all duration-300 ease-out group-data-[open]:rotate-90 group-data-[open]:opacity-0",
                  isLg ? "size-[21px]" : "size-3.5",
                )}
                strokeWidth={1.5}
              />
              <MinusIcon
                className={cn(
                  "absolute -rotate-90 text-[#E85D04] opacity-0 transition-all duration-300 ease-out group-data-[open]:rotate-0 group-data-[open]:opacity-100",
                  isLg ? "size-[21px]" : "size-3.5",
                )}
                strokeWidth={1.5}
              />
            </span>
          </AccordionTrigger>

          <AccordionContent className="border-0 p-0">
            <div
              className={cn(
                "font-normal text-[#525252]",
                isLg
                  ? "px-6 pb-2 pt-5 text-lg leading-7"
                  : "px-5 pb-1 pt-4 text-xs leading-5",
              )}
            >
              {faq.answer}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}