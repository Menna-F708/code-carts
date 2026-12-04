import type { Metadata } from "next";

import PageHero from "@/components/shared/page-hero";
import ProjectCard from "@/components/sections/projects/project-card";
import { projects } from "@/components/sections/projects/projects-data";
import SectionHeader from "@/components/shared/section-header";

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

      <section className="w-full bg-white">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-14 md:px-8 md:py-16 lg:px-20 lg:py-24">
          <SectionHeader eyebrow="Our Projects" title="Explore our projects" />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}