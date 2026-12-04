import type { Metadata } from "next";

import PageHero from "@/components/shared/page-hero";
import ContactSection from "@/components/sections/contact/contact-section";

export const metadata: Metadata = {
  title: "Contact | Code Crest",
  description: "Tell us about your project and let's build something great.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        compact
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Let's talk"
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
        description="Have a project in mind? Tell us what you're planning, and let's start building something great together."
        buttonText="Tell Us About Your Project"
        buttonHref="#contact"
      />
      <ContactSection />
    </>
  );
}