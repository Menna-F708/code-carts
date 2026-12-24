"use client";

import * as React from "react";
import { FolderIcon, FolderOpenIcon, PlusIcon, SearchIcon } from "lucide-react";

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
import DeleteProjectDialog from "./delete-project-dialog";
import ProjectFormSheet, {
  type ProjectFormValues,
  type SheetMode,
} from "./project-form-sheet";
import {
  adminProjects,
  categoryOptions,
  statusOptions,
  type AdminProject,
} from "./projects-data";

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

export default function ProjectsManager() {
  const [list, setList] = React.useState<AdminProject[]>(adminProjects);
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("All categories");
  const [status, setStatus] = React.useState("All statuses");

  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [mode, setMode] = React.useState<SheetMode>("add");
  const [current, setCurrent] = React.useState<AdminProject | null>(null);
  const [deleting, setDeleting] = React.useState<AdminProject | null>(null);

  const rows = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.filter(
      (p) =>
        (!q || p.name.toLowerCase().includes(q)) &&
        (category === "All categories" || p.category === category) &&
        (status === "All statuses" || p.status === status),
    );
  }, [list, query, category, status]);

  const total = list.length;
  const published = list.filter((p) => p.status === "Published").length;
  const draft = total - published;

  function open(m: SheetMode, p: AdminProject | null) {
    setMode(m);
    setCurrent(p);
    setSheetOpen(true);
  }

  function close() {
    setSheetOpen(false);
    setCurrent(null);
  }

  function handleSave(v: ProjectFormValues) {
    if (mode === "edit" && current) {
      setList((l) =>
        l.map((p) =>
          p.id === current.id ? { ...p, ...v, updated: today() } : p,
        ),
      );
    } else {
      setList((l) => [
        {
          id: crypto.randomUUID(),
          note: "Portfolio concept",
          thumb: "#E8EEF9",
          ...v,
          updated: today(),
        },
        ...l,
      ]);
    }
    close();
  }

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
          type="button"
          onClick={() => open("add", null)}
          className="h-9 gap-1.5 rounded-lg bg-[#E85D04] px-4 text-xs font-semibold text-white hover:bg-[#cf5203]"
        >
          <PlusIcon className="size-3.5" />
          Add New Project
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Projects"
          value={total}
          note="All entries"
          icon={FolderIcon}
        />
        <StatCard
          label="Published Projects"
          value={published}
          note="Published entries"
          icon={FolderOpenIcon}
        />
        <StatCard
          label="Draft Projects"
          value={draft}
          note="Unpublished"
          icon={FolderIcon}
        />
      </div>

      <p className="text-xs font-normal leading-[18px] text-[#A3A3A3]">
        Sample data · conceptual portfolio entries, not real client deployments.
      </p>

      <section className="rounded-xl border border-[#E8E8E8] bg-white">
        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#111111]">
              All projects
            </h2>
            <span className="text-[10px] text-[#A3A3A3]">{total} projects</span>
          </div>

          <div className="relative w-full sm:w-[260px]">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#A3A3A3]" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects by name..."
              aria-label="Search projects by name"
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
                  {categoryOptions.map((o) => (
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
                  {statusOptions.map((o) => (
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
                <th className="w-[120px] px-5 py-0 font-normal">
                  Project Thumbnail
                </th>
                <th className="px-3 py-0 font-normal">Project Name</th>
                <th className="px-3 py-0 font-normal">Category</th>
                <th className="px-3 py-0 font-normal">Technologies</th>
                <th className="px-3 py-0 font-normal">Status</th>
                <th className="px-3 py-0 font-normal">Last Updated</th>
                <th className="px-5 py-0 font-normal">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr
                  key={p.id}
                  className="h-[84px] border-b border-[#E8E8E8] text-xs text-[#525252]"
                >
                  <td className="w-[120px] px-5 py-3">
                    <span
                      className="block h-12 w-16 shrink-0 rounded-md border border-[#E8E8E8]"
                      style={{ backgroundColor: p.thumb }}
                    />
                  </td>
                  <td className="px-3 py-3">
                    <span className="block text-xs font-medium text-[#111111]">
                      {p.name}
                    </span>
                    <span className="block text-[11px] text-[#A3A3A3]">
                      {p.note}
                    </span>
                  </td>
                  <td className="px-3 py-3">{p.category}</td>
                  <td className="px-3 py-3">{p.tech}</td>
                  <td className="px-3 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium",
                        p.status === "Published"
                          ? "bg-[#E8F7EE] text-[#16A34A]"
                          : "bg-[#FFF1E8] text-[#E85D04]",
                      )}
                    >
                      <span
                        className={cn(
                          "size-1 rounded-full",
                          p.status === "Published"
                            ? "bg-[#16A34A]"
                            : "bg-[#E85D04]",
                        )}
                      />
                      {p.status}
                    </span>
                  </td>
                  <td className="px-3 py-3">{p.updated}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3 text-xs font-medium">
                      <button
                        type="button"
                        onClick={() => open("view", p)}
                        className="text-[#E85D04] hover:underline"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => open("edit", p)}
                        className="text-[#E85D04] hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleting(p)}
                        className="text-[#DC2626] hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-10 text-center text-xs text-[#525252]"
                  >
                    No projects match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#E8E8E8] p-6">
          <div className="flex items-center justify-between text-xs leading-[18px] text-[#A3A3A3]">
            <span>
              Showing {rows.length ? 1 : 0}–{rows.length} of {total} projects
            </span>
            <span>Last updated · Newest first</span>
          </div>
        </div>
      </section>

      <ProjectFormSheet
        open={sheetOpen}
        mode={mode}
        project={current}
        onClose={close}
        onSave={handleSave}
      />
      <DeleteProjectDialog
        project={deleting}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          setList((l) => l.filter((x) => x.id !== deleting?.id));
          setDeleting(null);
        }}
      />
    </div>
  );
}