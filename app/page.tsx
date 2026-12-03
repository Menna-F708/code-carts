import PageHero from "@/components/shared/page-hero";
import TrustStrip from "@/components/sections/trust-strip";
import ServicesSection from "@/components/sections/services/services-section";
import ProjectsSection from "@/components/sections/projects/projects-section";
import ProcessSection from "@/components/sections/process/process-section";
import TeamSection from "@/components/sections/team/team-section";
import FaqSection from "@/components/sections/faq/faq-section";
import ContactSection from "@/components/sections/contact/contact-section";
import Footer from '../components/shared/footer'
export default function Home() {
  return (
    <>
      <PageHero
        eyebrow="Digital product & development team"
        title={
          <>
            We turn ideas
            <br className="hidden sm:block" /> into{" "}
            <span className="text-[#E85D04]">
              digital
              <br className="hidden sm:block" /> products.
            </span>
          </>
        }
        description="From first sketch to final launch, one team plans, designs and builds your product: UI/UX design, frontend and backend development, guided by business analysis."
        buttonText="Start a Project"
        buttonHref="/contact"
        secondaryButtonText="Explore Our Work"
        secondaryButtonHref="/projects"
      />
      <TrustStrip />
      <ServicesSection />
      <ProjectsSection />
      <ProcessSection />
      <TeamSection />
      <FaqSection />
      <ContactSection />
      <Footer/>
    </>
  );
}