import type { Metadata } from "next";

import ProjectInquiry from "@/components/sections/contact/contact-section";
import CtaBanner from "@/components/shared/banner";
import PageHero from "@/components/shared/page-hero";

export const metadata: Metadata = {
  title: "Contact | Code Crest",
  description: "Tell us about your project and let's build something great.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        compact
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        eyebrow="Let's work together"
        eyebrowStyle="line"
        title={
          <>
            Let&rsquo;s Bring Your{" "}
            <span className="text-[#E85D04]">
              Next
              <br className="hidden lg:block" /> Idea to Life.
            </span>
          </>
        }
        description="Have a project in mind? Tell us what you're planning. Let's build a digital experience that works for your business."
        buttonText="Tell Us About Your Project"
        buttonHref="#inquiry"
      />

      <div id="inquiry" className="scroll-mt-24">
        <ProjectInquiry />
      </div>

      <CtaBanner
        variant="dark"
        title="Not Sure Where to Start? Let's Talk."
        description="You don't need a finished brief. Share the idea, and we'll discuss what comes next."
        primaryText="Let's Discuss Your Project"
        primaryHref="#inquiry"
        secondaryText="Contact Us"
        secondaryHref="#inquiry"
      />
    </>
  );
}