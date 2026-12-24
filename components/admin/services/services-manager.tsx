"use client";

import * as React from "react";
import { LayersIcon, PlusIcon, SearchIcon } from "lucide-react";

import StatCard from "@/components/admin/stat-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import DeleteServiceDialog from "./delete-service-dialog";
import ServiceFormSheet, { type ServiceFormValues } from "./service-form-sheet";
import {
  adminServices,
  serviceCategoryOptions,
  serviceStatusOptions,
  type AdminService,
} from "./services-data";
import { LayersIcon as DefaultIcon } from "lucide-react";

const triggerClass =
  "h-12 w-full rounded-lg border border-[#E8E8E8] !bg-white px-4 text-sm shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0";
const contentClass =
  "z-[200] rounded-xl border border-[#E8E8E8] !bg-white p-1.5 shadow-xl";
const itemClass =
  "cursor-pointer rounded-lg px-3 py-2 text-sm data-[highlighted]:bg-[#FFF1E8] data-[highlighted]:text-[#E85D04]";

function today() {
  return new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function ServicesManager() {
  const [list, setList] = React.useState<AdminService[]>(adminServices);
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("All categories");
  const [status, setStatus] = React.useState("All statuses");

  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<AdminService | null>(null);
  const [deleting, setDeleting] = React.useState<AdminService | null>(null);

  const rows = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return list
      .filter(
        (s) =>
          (!q || s.name.toLowerCase().includes(q)) &&
          (category === "All categories" || s.category === category) &&
          (status === "All statuses" || s.status === status),
      )
      .sort((a, b) => a.order - b.order);
  }, [list, query, category, status]);

  const total = list.length;
  const active = list.filter((s) => s.status === "Active").length;
  const draft = total - active;

  function openAdd() {
    setEditing(null);
    setSheetOpen(true);
  }

  function openEdit(s: AdminService) {
    setEditing(s);
    setSheetOpen(true);
  }

  function closeSheet() {
    setSheetOpen(false);
    setEditing(null);
  }

  function handleSave(v: ServiceFormValues) {
    if (editing) {
      setList((l) =>
        l.map((s) =>
          s.id === editing.id ? { ...s, ...v, updated: today() } : s,
        ),
      );
    } else {
      setList((l) => [
        ...l,
        { id: crypto.randomUUID(), ...v, updated: today(), icon: DefaultIcon },
      ]);
    }
    closeSheet();
  }

  return (
    <div className="flex w-full flex-col gap-6">
      {/* Heading */}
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
          type="button"
          onClick={openAdd}
          className="h-9 gap-1.5 rounded-lg bg-[#E85D04] px-4 text-xs font-semibold text-white hover:bg-[#cf5203]"
        >
          <PlusIcon className="size-3.5" />
          Add New Service
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Services"
          value={total}
          note="All services"
          icon={LayersIcon}
        />
        <StatCard
          label="Active Services"
          value={active}
          note="Available to clients"
          icon={LayersIcon}
        />
        <StatCard
          label="Draft Services"
          value={draft}
          note="Not yet published"
          icon={LayersIcon}
        />
      </div>

      <p className="text-xs font-normal leading-[18px] text-[#A3A3A3]">
        Sample data · Internal workspace
      </p>

      {/* Table card */}
      <section className="rounded-xl border border-[#E8E8E8] bg-white">
        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#111111]">
              All services
            </h2>
            <span className="text-[10px] text-[#A3A3A3]">{total} services</span>
          </div>

          <div className="relative w-full sm:w-[260px]">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#A3A3A3]" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services by name..."
              aria-label="Search services by name"
              className="h-9 rounded-lg border border-[#E8E8E8] !bg-[#FAFAFA] pl-9 text-xs shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-col gap-2 sm:w-[200px]">
              <span className="text-sm leading-5 text-[#111111]">Category</span>
              <Select
                value={category}
                onValueChange={(v) => v && setCategory(v)}
              >
                <SelectTrigger className={triggerClass}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  alignItemWithTrigger={false}
                  side="bottom"
                  sideOffset={6}
                  className={contentClass}
                >
                  {serviceCategoryOptions.map((o) => (
                    <SelectItem key={o} value={o} className={itemClass}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2 sm:w-[200px]">
              <span className="text-sm leading-5 text-[#111111]">
                Publication status
              </span>
              <Select value={status} onValueChange={(v) => v && setStatus(v)}>
                <SelectTrigger className={triggerClass}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  alignItemWithTrigger={false}
                  side="bottom"
                  sideOffset={6}
                  className={contentClass}
                >
                  {serviceStatusOptions.map((o) => (
                    <SelectItem key={o} value={o} className={itemClass}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead>
              <tr className="h-12 whitespace-nowrap border-y border-[#E8E8E8] bg-[#FAFAFA] text-xs font-normal text-[#525252]">
                {" "}
                <th className="w-[130px] whitespace-nowrap px-5 py-0 font-normal">
                  Service Icon
                </th>
                <th className="px-3 py-0 font-normal">Service Name</th>
                <th className="px-3 py-0 font-normal">Short Description</th>
                <th className="px-3 py-0 font-normal">Category</th>
                <th className="px-3 py-0 font-normal">Status</th>
                <th className="px-3 py-0 font-normal">Last Updated</th>
                <th className="px-5 py-0 font-normal">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((s) => {
                const Icon = s.icon;
                return (
                  <tr
                    key={s.id}
                    className="h-[84px] border-b border-[#E8E8E8] text-xs text-[#525252]"
                  >
                    <td className="w-[130px] px-5 py-3">
                      <span className="flex size-10 items-center justify-center rounded-lg bg-[#FFF1E8]">
                        <Icon
                          className="size-4 text-[#E85D04]"
                          strokeWidth={1.5}
                        />
                      </span>
                    </td>
                    <td className="px-3 py-3 text-xs font-medium text-[#111111]">
                      {s.name}
                    </td>
                    <td className="max-w-[160px] px-3 py-3">{s.description}</td>
                    <td className="px-3 py-3">{s.category}</td>
                    <td className="px-3 py-3">
                      <span
                        className={cn(
                          "inline-flex h-[26px] items-center gap-1.5 rounded-md px-[9px] py-1 text-[11px] font-medium leading-4",
                          s.status === "Active"
                            ? "bg-[#E8F7EE] text-[#16A34A]"
                            : "bg-[#FFF1E8] text-[#E85D04]",
                        )}
                      >
                        <span
                          className={cn(
                            "size-1 rounded-full",
                            s.status === "Active"
                              ? "bg-[#16A34A]"
                              : "bg-[#E85D04]",
                          )}
                        />
                        {s.status}
                      </span>
                    </td>
                    <td className="px-3 py-3">{s.updated}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3 text-xs font-medium">
                        <button
                          type="button"
                          onClick={() => openEdit(s)}
                          className="text-[#E85D04] hover:underline"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleting(s)}
                          className="text-[#DC2626] hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-xs text-[#525252]"
                  >
                    No services match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-[#E8E8E8] p-5 text-xs leading-[18px] text-[#A3A3A3]">
          <span>
            Showing {rows.length ? 1 : 0}–{rows.length} of {total} services
          </span>
          <span>Last updated · Newest first</span>
        </div>
      </section>

      <ServiceFormSheet
        open={sheetOpen}
        service={editing}
        onClose={closeSheet}
        onSave={handleSave}
      />
      <DeleteServiceDialog
        service={deleting}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          setList((l) => l.filter((x) => x.id !== deleting?.id));
          setDeleting(null);
        }}
      />
    </div>
  );
}
