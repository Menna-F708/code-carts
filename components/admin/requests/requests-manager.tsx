"use client";

import * as React from "react";
import { FolderIcon, SearchIcon } from "lucide-react";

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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import RequestDetails from "./request-details";
import {
  clientRequests,
  dateFilterOptions,
  formatDate,
  serviceFilterOptions,
  statusFilterOptions,
  statusStyles,
  type ClientRequest,
  type RequestStatus,
} from "./requests-data";

const PAGE_SIZE = 6;

const triggerClass =
  "h-12 w-full rounded-lg border border-[#E8E8E8] !bg-white px-4 text-sm shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0";
const contentClass =
  "z-[200] rounded-xl border border-[#E8E8E8] !bg-white p-1.5 shadow-xl";
const itemClass =
  "cursor-pointer rounded-lg px-3 py-2 text-sm data-[highlighted]:bg-[#FFF1E8] data-[highlighted]:text-[#E85D04]";

const DAY = 24 * 60 * 60 * 1000;
const REF_DATE = new Date("2026-11-05T00:00:00").getTime();

function matchesDate(iso: string, filter: string) {
  const age = (REF_DATE - new Date(iso + "T00:00:00").getTime()) / DAY;
  if (filter === "Last 7 days") return age <= 7;
  if (filter === "Last 30 days") return age <= 30;
  if (filter === "Older") return age > 30;
  return true;
}

export default function RequestsManager() {
  const [list, setList] = React.useState<ClientRequest[]>(clientRequests);
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("All statuses");
  const [service, setService] = React.useState("All services");
  const [date, setDate] = React.useState("Any date");
  const [page, setPage] = React.useState(1);

  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [open, setOpen] = React.useState(false);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return list
      .filter(
        (r) =>
          (!q ||
            r.name.toLowerCase().includes(q) ||
            r.email.toLowerCase().includes(q)) &&
          (status === "All statuses" || r.status === status) &&
          (service === "All services" || r.service === service) &&
          matchesDate(r.date, date),
      )
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [list, query, status, service, date]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const selected = list.find((r) => r.id === selectedId) ?? null;
  const count = (s: RequestStatus) => list.filter((r) => r.status === s).length;

  function resetPage<T>(setter: (v: T) => void) {
    return (v: T) => {
      setter(v);
      setPage(1);
    };
  }

  function select(id: string) {
    setSelectedId(id);
    setOpen(true);
  }

  function closeDetails() {
    setOpen(false);
  }

  function handleSave(id: string, newStatus: RequestStatus) {
    setList((l) =>
      l.map((r) => (r.id === id ? { ...r, status: newStatus } : r)),
    );
  }

  const filters = [
    {
      label: "Request status",
      value: status,
      set: resetPage(setStatus),
      options: statusFilterOptions,
    },
    {
      label: "Requested service",
      value: service,
      set: resetPage(setService),
      options: serviceFilterOptions,
    },
    {
      label: "Submission date",
      value: date,
      set: resetPage(setDate),
      options: dateFilterOptions,
    },
  ];

  return (
    <div className="flex w-full flex-col gap-6">
      <div>
        <h2 className="text-2xl font-semibold leading-8 text-[#111111]">
          Client Requests
        </h2>
        <p className="mt-1 text-xs text-[#525252]">
          Review and manage incoming project inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Requests"
          value={list.length}
          note="All inquiries"
          icon={FolderIcon}
        />
        <StatCard
          label="New Requests"
          value={count("New")}
          note="Awaiting review"
          icon={FolderIcon}
        />
        <StatCard
          label="In Discussion"
          value={count("In Discussion")}
          note="Scoping projects"
          icon={FolderIcon}
        />
        <StatCard
          label="Accepted"
          value={count("Accepted")}
          note="Ready to proceed"
          icon={FolderIcon}
        />
      </div>

      <div className="flex flex-col justify-between gap-1 text-xs text-[#A3A3A3] sm:flex-row">
        <span>Sample data · Fictional inquiries and contact details</span>
        <span>
          Also: {count("Contacted")} Contacted · {count("Rejected")} Rejected
        </span>
      </div>

      <section className="min-w-0 rounded-xl border border-[#E8E8E8] bg-white">
        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#111111]">
              All requests
            </h2>
            <span className="text-[10px] text-[#A3A3A3]">
              {list.length} requests
            </span>
          </div>

          <div className="relative w-full sm:w-[300px]">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#A3A3A3]" />
            <Input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search by client name or email..."
              aria-label="Search by client name or email"
              className="h-9 rounded-lg border border-[#E8E8E8] !bg-[#FAFAFA] pl-9 text-xs shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {filters.map((f) => (
              <div key={f.label} className="flex flex-col gap-2 sm:w-[200px]">
                <span className="text-sm leading-5 text-[#111111]">
                  {f.label}
                </span>
                <Select value={f.value} onValueChange={(v) => v && f.set(v)}>
                  <SelectTrigger className={triggerClass}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent
                    alignItemWithTrigger={false}
                    side="bottom"
                    sideOffset={6}
                    className={contentClass}
                  >
                    {f.options.map((o) => (
                      <SelectItem key={o} value={o} className={itemClass}>
                        {o}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left">
            <thead>
              <tr className="h-12 whitespace-nowrap border-y border-[#E8E8E8] bg-[#FAFAFA] text-xs font-normal text-[#525252]">
                <th className="px-5 py-0 font-normal">Client Name</th>
                <th className="px-3 py-0 font-normal">Email</th>
                <th className="px-3 py-0 font-normal">Requested Service</th>
                <th className="px-3 py-0 font-normal">Budget</th>
                <th className="px-3 py-0 font-normal">Submission Date</th>
                <th className="px-3 py-0 font-normal">Status</th>
                <th className="px-5 py-0 font-normal">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const active = open && r.id === selectedId;
                return (
                  <tr
                    key={r.id}
                    onClick={() => select(r.id)}
                    className={cn(
                      "h-[76px] cursor-pointer border-b border-[#E8E8E8] text-xs text-[#525252] transition-colors",
                      active ? "bg-[#FFF8F3]" : "hover:bg-[#FAFAFA]",
                    )}
                  >
                    <td className="px-5 py-3 font-medium text-[#111111]">
                      {r.name}
                    </td>
                    <td className="px-3 py-3">{r.email}</td>
                    <td className="max-w-[150px] px-3 py-3">{r.service}</td>
                    <td className="whitespace-nowrap px-3 py-3">{r.budget}</td>
                    <td className="whitespace-nowrap px-3 py-3">
                      {formatDate(r.date)}
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={cn(
                          "inline-flex h-[26px] items-center gap-1.5 rounded-md px-[9px] py-1 text-[11px] font-medium leading-4",
                          statusStyles[r.status].badge,
                        )}
                      >
                        <span
                          className={cn(
                            "size-1 rounded-full",
                            statusStyles[r.status].dot,
                          )}
                        />
                        {r.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          select(r.id);
                        }}
                        className="whitespace-nowrap text-xs font-medium text-[#E85D04] hover:underline"
                      >
                        View Details
                      </button>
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
                    No requests match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#E8E8E8] p-5">
          <div className="flex items-center justify-between text-xs text-[#A3A3A3]">
            <span>
              Showing {filtered.length ? (current - 1) * PAGE_SIZE + 1 : 0}–
              {(current - 1) * PAGE_SIZE + rows.length} of {filtered.length}{" "}
              requests
            </span>
            <span>Submission date · Newest first</span>
          </div>
          <div className="flex items-center justify-between text-xs text-[#525252]">
            <Button
              type="button"
              variant="outline"
              disabled={current === 1}
              onClick={() => setPage(current - 1)}
              className="h-9 rounded-lg border-[#E8E8E8] bg-white px-4 text-xs font-medium text-[#111111]"
            >
              Previous
            </Button>
            <span>
              Page {current} of {totalPages}
            </span>
            <Button
              type="button"
              variant="outline"
              disabled={current === totalPages}
              onClick={() => setPage(current + 1)}
              className="h-9 rounded-lg border-[#E8E8E8] bg-white px-4 text-xs font-medium text-[#111111]"
            >
              Next
            </Button>
          </div>
        </div>
      </section>

       <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          showCloseButton={false}
          initialFocus={false}
          className="w-full gap-0 bg-white p-0 outline-none focus:outline-none sm:max-w-[420px]"
        >
          <SheetTitle className="sr-only">Request details</SheetTitle>
          <SheetDescription className="sr-only">
            Client and project information
          </SheetDescription>
          <RequestDetails
            request={selected}
            onClose={closeDetails}
            onSave={handleSave}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
}