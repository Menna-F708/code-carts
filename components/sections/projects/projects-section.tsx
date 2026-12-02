import Link from "next/link";
import SectionHeader from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import ProjectCard from "./project-card";
import { projects } from "./projects-data";

export default function ProjectsSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 md:px-8 md:py-14 lg:px-20 lg:py-16">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow="Our Projects" title="Selected projects" />

          <Button
            variant="outline"
            render={<Link href="/projects" />}
            nativeButton={false}
            className="h-11 w-full rounded-lg border-[#E8590C] bg-transparent px-5 text-sm font-medium text-[#E8590C] hover:bg-[#FFF1E8] hover:text-[#E8590C] md:w-auto"
          >
            View all projects
          </Button>
        </div>

        {/* Cards */}
        <div className="mx-auto mt-8 grid w-full max-w-[1280px] grid-cols-1 gap-6 md:mt-10 md:grid-cols-2 lg:mt-16 lg:h-[390px] lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
  