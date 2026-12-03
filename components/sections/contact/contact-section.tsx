import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import ContactForm from "./contact-form";
import { contactInfo } from "./contact-data";

export default function ContactSection() {
  return (
    <section id="contact" className="w-full bg-[#FAFAFA]">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-14 md:px-8 md:py-16 lg:px-20 lg:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          {/* Left */}
          <div className="flex w-full flex-col lg:max-w-[560px]">
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-wider text-[#E85D04]">
              <span className="h-px w-6 bg-[#E85D04]" aria-hidden="true" />
              Let&rsquo;s work together
            </p>

            <h2 className="mt-4 text-[28px] font-semibold leading-[36px] tracking-[-0.005em] text-[#111111] md:text-4xl md:leading-[44px] lg:text-5xl lg:leading-[56px]">
              Have a Project <span className="text-[#E85D04]">in Mind?</span>
            </h2>

            <p className="mt-5 text-base font-normal leading-6 text-[#525252] lg:mt-6">
              Let&rsquo;s turn your idea into a powerful digital experience.
              Tell us what you&rsquo;re planning, and let&rsquo;s build
              something great together.
            </p>

            <Button
              render={<Link href="https://wa.me/" target="_blank" />}
              nativeButton={false}
              className="mt-6 h-12 w-full rounded-full bg-[#E85D04] px-6 text-sm font-semibold text-white hover:bg-[#cf5203] md:w-fit"
            >
              Let&rsquo;s Talk About Your Project
            </Button>

            <p className="mt-4 text-xs font-normal leading-4 text-[#525252]">
              Prefer a conversation? Connect on WhatsApp.
            </p>

            <div className="my-8 h-px w-full bg-[#E8E8E8]" aria-hidden="true" />

            <ul className="flex flex-col gap-6">
              {contactInfo.map((item) => (
                <li key={item.label} className="flex items-center gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FFF1E8]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="size-5 object-contain"
                    />
                  </span>
                  <div className="flex flex-col">
                    <span className="text-xs font-medium leading-4 text-[#111111]">
                      {item.label}
                    </span>
                    <span className="text-xs font-normal leading-4 text-[#525252]">
                      {item.value}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: form */}
          <div className="w-full lg:max-w-[640px]">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
