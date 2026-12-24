import type { Metadata } from "next";
import Link from "next/link";
import { FolderIcon, FolderOpenIcon, PlusIcon } from "lucide-react";

import ProjectsTable from "@/components/admin/projects/projects-table";
import StatCard from "@/components/admin/stat-card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Projects | Dashboard",
  robots: { index: false },
};

export default function AdminProjectsPage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold leading-8 text-[#111111]">
            Projects
          </h2>
          <p className="mt-1 text-xs text-[#525252]">
            Manage and organize your portfolio projects.
          </p>
        </div>
        <Button
          render={<Link href="/admin/projects/new" />}
          nativeButton={false}
          className="h-9 gap-1.5 rounded-lg bg-[#E85D04] px-4 text-xs font-semibold text-white hover:bg-[#cf5203]"
        >
          <PlusIcon className="size-3.5" />
          Add New Project
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Projects"
          value={24}
          note="All entries"
          icon={FolderIcon}
        />
        <StatCard
          label="Published Projects"
          value={18}
          note="Published entries"
          icon={FolderOpenIcon}
        />
        <StatCard
          label="Draft Projects"
          value={6}
          note="Unpublished"
          icon={FolderIcon}
        />
      </div>

      <p className="text-xs font-normal leading-[18px] text-[#A3A3A3]">
        Sample data · 24 conceptual portfolio entries, not real client
        deployments.
      </p>

      <ProjectsTable />
    </div>
  );
}