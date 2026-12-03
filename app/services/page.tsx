import type { Metadata } from "next";

import PageHero from "@/components/shared/page-hero";
 import ServicesGrid from "@/components/sections/services-page/services-grid";
import ServicesCta from "@/components/sections/services-page/services-cta";
import WhyChooseUs from "@/components/sections/services-page/why-choose-us";
import HowWeWork from "@/components/sections/services-page/how-we-work";
import Technologies from "@/components/sections/services-page/technologies";
import CommonQuestions from "@/components/sections/services-page/common-questions";
import Footer from '../../components/shared/footer'
export const metadata: Metadata = {
  title: "Services | Code Crest",
  description:
    "UI/UX design, frontend and backend development, hosting and ongoing support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="What we do"
        eyebrowStyle="line"
        title={
          <>
            Everything You Need
            <br className="hidden lg:block" /> to Build Your{" "}
            <span className="text-[#E85D04]">
              Digital
              <br className="hidden lg:block" /> Future.
            </span>
          </>
        }
        description="From the first spark of an idea to a fully deployed digital product, we provide the expertise and technology to bring your vision to life."
        buttonText="Start Your Project"
        buttonHref="/contact"
        secondaryButtonText="Explore Our Services"
        secondaryButtonHref="#services"
      />
      <ServicesGrid />
      <WhyChooseUs />
      <HowWeWork />
      <Technologies />
      <CommonQuestions />
      <ServicesCta />
      <Footer/>
    </>
  );
}