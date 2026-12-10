import type { Metadata } from "next";

import PageHero from "@/components/shared/page-hero";
 import CtaBanner from "@/components/shared/banner";
import ProjectDiscovery from "@/components/sections/projects-page/project-discovery";
import ProjectStory from "@/components/sections/projects-page/project-story";

export const metadata: Metadata = {
  title: "Projects | Code Crest",
  description: "Selected digital products designed and built by Code Crest.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        compact
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        eyebrow="Our work"
        eyebrowStyle="line"
        title={
          <>
            Turning Ideas Into
            <br className="hidden lg:block" />{" "}
            <span className="text-[#E85D04]">Digital Experiences.</span>
          </>
        }
        description="Explore the digital products and web experiences we've designed and developed, from concept to launch."
        buttonText="Start a Project"
        buttonHref="/contact"
      />
      <ProjectDiscovery />
      <ProjectStory />
      <CtaBanner
        variant="light"
        eyebrow="Let's work together"
        title="Have an Idea for Your Next Project?"
        description="Let's turn your vision into a digital product. Our team is ready to help you bring it to life."
        primaryText="Start Your Project"
        primaryHref="/contact"
        secondaryText="Contact Us"
        secondaryHref="/contact"
      />{" "}
    </>
  );
}