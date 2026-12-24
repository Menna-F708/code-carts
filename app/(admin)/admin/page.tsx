import type { Metadata } from "next";
import Link from "next/link";
import { CalendarIcon, PlusIcon } from "lucide-react";

import { stats } from "@/components/admin/admin-data";
import QuickActions from "@/components/admin/quick-actions";
import RecentActivity from "@/components/admin/recent-activity";
import RecentRequests from "@/components/admin/recent-requests";
import StatCard from "@/components/admin/stat-card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Dashboard | Code Crest",
  robots: { index: false },
};

export default function AdminOverviewPage() {
  return (
    <div className="flex w-full flex-col gap-6">
       {/* Welcome */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold leading-8 text-[#111111]">
            Good morning, Alex
          </h2>
          <p className="mt-1 text-xs font-normal leading-4 text-[#525252]">
            You have 8 active projects and 5 new requests to review.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden flex-col items-end sm:flex">
            <span className="flex items-center gap-1.5 text-[10px] text-[#525252]">
              <CalendarIcon className="size-3" />
              Wednesday, 4 November 2026
            </span>
            <span className="text-[9px] text-[#A3A3A3]">
              Sample data · Internal workspace
            </span>
          </div>
          <Button
            render={<Link href="/admin/projects" />}
            nativeButton={false}
            className="h-9 rounded-lg bg-[#E85D04] px-4 text-xs font-semibold text-white hover:bg-[#cf5203]"
          >
            <PlusIcon className="size-3.5" />
            Add Project
          </Button>
        </div>
      </div>
      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>
      <RecentRequests />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <RecentActivity />
        <QuickActions />
      </div>
    </div>
  );
}
 