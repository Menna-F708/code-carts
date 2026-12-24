import type { Metadata } from "next";

import Capabilities from "@/components/sections/about-page/capabilities";
import Collaboration from "@/components/sections/about-page/collaboration";
import TeamGrid from "@/components/sections/about-page/team-grid";
import Values from "@/components/sections/about-page/values";
import WhoWeAre from "@/components/sections/about-page/who-we-are";
import CtaBanner from "@/components/shared/banner";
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
            Building Digital Experiences That{" "}
            <span className="text-[#E85D04]">Make a Difference.</span>
          </>
        }
        description="We are a passionate technology team turning big ideas into digital products through thoughtful design and modern technology."
        buttonText="Let's Work Together"
        buttonHref="/contact"
      />
      <WhoWeAre />
      <Values />
      <TeamGrid />
      <Collaboration />
      <Capabilities />
      <CtaBanner
        variant="dark"
        title="Let's Build Something Great Together."
        description="Have an idea or a challenge to solve? Let's discuss how Code Crest can help turn your vision into a digital product."
        primaryText="Start Your Project"
        primaryHref="/contact"
        secondaryText="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
} 