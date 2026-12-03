import Link from "next/link";

export default function ServicesCta() {
  return (
    <section className="w-full bg-[#111111]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 py-14 text-center md:px-8 md:py-16 lg:px-20 lg:py-24">
        <h2 className="max-w-[820px] text-[28px] font-bold leading-[36px] tracking-[-0.015em] text-white md:text-4xl md:leading-[44px] lg:text-[48px] lg:leading-[56px]">
          Have an Idea? Let&rsquo;s Build It Together.
        </h2>

        <p className="mt-4 max-w-[560px] text-base font-normal leading-6 text-[#A3A3A3] lg:text-lg lg:leading-7">
          Whether you are starting from scratch or improving an existing
          product, our team is ready to help you take the next step.
        </p>

        <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-full bg-[#E85D04] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#cf5203]"
          >
            Start Your Project
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}