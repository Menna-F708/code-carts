import SectionHeader from "@/components/shared/section-header";
import ProjectCard from "@/components/sections/projects/project-card";
import { projects } from "@/components/sections/projects/projects-data";

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-32 md:px-8 lg:px-20 lg:pt-40">
      <SectionHeader eyebrow="Our Projects" title="All projects" />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} {...project} />
        ))}
      </div>
    </main>
  );
}