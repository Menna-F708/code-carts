import Link from "next/link";
import SectionHeader from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import TeamCard from "./team-card";
import { team } from "./team-data";

export default function TeamSection() {
  return (
    <section className="w-full bg-[#FFFCFA]">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 md:px-8 md:py-16 lg:px-20 lg:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          {/* Left */}
          <div className="flex w-full flex-col lg:w-[306px] lg:shrink-0">
            <SectionHeader
              eyebrow="Our Team"
              title="One team, from first sketch to final launch."
              className="max-w-none [&_h2]:text-2xl [&_h2]:leading-8 md:[&_h2]:text-4xl md:[&_h2]:leading-[44px] lg:[&_h2]:text-[40px] lg:[&_h2]:leading-[48px]"
            />

            <p className="mt-4 w-full text-base font-normal leading-6 text-[#525252] lg:mt-6 lg:max-w-[320px] lg:text-lg lg:leading-7">
              Design and engineering under one roof means fewer handoffs,
              clearer decisions and a product that feels consistent from the
              first screen.
            </p>

            <Button
              variant="outline"
              render={<Link href="/team" />}
              nativeButton={false}
              className="mt-6 h-12 w-full rounded-lg border-[#E8E8E8] bg-white text-base font-medium text-[#111111] hover:bg-neutral-50 md:w-fit md:px-5 lg:mt-10 lg:h-11 lg:text-sm"
            >
              Meet our team
            </Button>
          </div>

          {/* Right: cards */}
          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3 md:gap-4 lg:h-[436px] lg:w-[910px] lg:shrink-0 lg:gap-8">
            {team.map((member, index) => (
              <TeamCard key={index} {...member} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}