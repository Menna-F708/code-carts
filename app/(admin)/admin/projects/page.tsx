import type { Metadata } from "next";

import ProjectsManager from "@/components/admin/projects/projects-manager";

export const metadata: Metadata = {
  title: "Projects | Dashboard",
  robots: { index: false },
};

export default function AdminProjectsPage() {
  return <ProjectsManager />;
}