import type { Metadata } from "next";

import PageHero from "@/components/shared/page-hero";

export const metadata: Metadata = {
  title: "About | Code Crest",
  description: "Meet the team behind Code Crest.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        compact
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        eyebrow="About us"
        eyebrowStyle="line"
        title={
          <>
            Building Digital
            <br className="hidden lg:block" /> Experiences That
            <br className="hidden lg:block" />{" "}
            <span className="text-[#E85D04]">Make a Difference.</span>
          </>
        }
        description="We are a passionate technology team turning big ideas into digital products through thoughtful design and modern technology."
        buttonText="Let's Work Together"
        buttonHref="/contact"
      />
     </>
  );
} 