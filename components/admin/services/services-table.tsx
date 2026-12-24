"use client";

import * as React from "react";
import { SearchIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  adminServices,
  serviceCategoryOptions,
  serviceStatusOptions,
  type AdminService,
} from "./services-data";

const triggerClass =
  "h-12 w-full rounded-lg border border-[#E8E8E8] !bg-white px-4 text-sm shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0";
const contentClass =
  "z-[200] rounded-xl border border-[#E8E8E8] !bg-white p-1.5 shadow-xl";
const itemClass =
  "cursor-pointer rounded-lg px-3 py-2 text-sm data-[highlighted]:bg-[#FFF1E8] data-[highlighted]:text-[#E85D04]";

export default function ServicesTable() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("All categories");
  const [status, setStatus] = React.useState("All statuses");
  const [list, setList] = React.useState<AdminService[]>(adminServices);

  const rows = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.filter(
      (s) =>
        (!q || s.name.toLowerCase().includes(q)) &&
        (category === "All categories" || s.category === category) &&
        (status === "All statuses" || s.status === status),
    );
  }, [list, query, category, status]);

  return (
    <section className="rounded-xl border border-[#E8E8E8] bg-white">
      <div className="flex flex-col gap-4 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#111111]">All services</h2>
          <span className="text-[10px] text-[#A3A3A3]">
            {list.length} services
          </span>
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
            <Select value={category} onValueChange={(v) => v && setCategory(v)}>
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
            <tr className="h-12 border-y border-[#E8E8E8] bg-[#FAFAFA] text-xs font-normal text-[#525252]">
              <th className="w-[100px] px-5 py-0 font-normal">Service Icon</th>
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
                  key={s.name}
                  className="h-[84px] border-b border-[#E8E8E8] text-xs text-[#525252]"
                >
                  <td className="w-[100px] px-5 py-3">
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
                        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium",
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
                        className="text-[#E85D04] hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setList((l) => l.filter((x) => x.name !== s.name))
                        }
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
          Showing 1–{rows.length} of {list.length} services
        </span>
        <span>Last updated · Newest first</span>
      </div>
    </section>
  );
}