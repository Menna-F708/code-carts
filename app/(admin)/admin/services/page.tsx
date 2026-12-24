import type { Metadata } from "next";
import Link from "next/link";
import { LayersIcon, PlusIcon } from "lucide-react";

import ServicesTable from "@/components/admin/services/services-table";
import StatCard from "@/components/admin/stat-card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Services | Dashboard",
  robots: { index: false },
};

export default function AdminServicesPage() {
  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold leading-8 text-[#111111]">
            Services Management
          </h2>
          <p className="mt-1 text-xs text-[#525252]">
            Manage the services offered by Code Crest.
          </p>
        </div>
        <Button
          render={<Link href="/admin/services/new" />}
          nativeButton={false}
          className="h-9 gap-1.5 rounded-lg bg-[#E85D04] px-4 text-xs font-semibold text-white hover:bg-[#cf5203]"
        >
          <PlusIcon className="size-3.5" />
          Add New Service
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Services"
          value={6}
          note="All services"
          icon={LayersIcon}
        />
        <StatCard
          label="Active Services"
          value={5}
          note="Available to clients"
          icon={LayersIcon}
        />
        <StatCard
          label="Draft Services"
          value={1}
          note="Not yet published"
          icon={LayersIcon}
        />
      </div>

      <p className="text-xs font-normal leading-[18px] text-[#A3A3A3]">
        Sample data · Internal workspace
      </p>

      <ServicesTable />
    </div>
  );
}
