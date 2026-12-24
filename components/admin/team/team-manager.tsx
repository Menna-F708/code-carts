"use client";

import * as React from "react";
import { FolderIcon, PlusIcon, SearchIcon } from "lucide-react";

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
import DeleteMemberDialog from "./delete-member-dialog";
import MemberFormSheet, { type MemberFormValues } from "./member-form-sheet";
import {
  initials,
  roleOptions,
  teamMembers,
  visibilityOptions,
  type TeamMember,
} from "./team-data";

const triggerClass =
  "h-12 w-full rounded-lg border border-[#E8E8E8] !bg-white px-4 text-sm shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0";
const contentClass =
  "z-[200] rounded-xl border border-[#E8E8E8] !bg-white p-1.5 shadow-xl";
const itemClass =
  "cursor-pointer rounded-lg px-3 py-2 text-sm data-[highlighted]:bg-[#FFF1E8] data-[highlighted]:text-[#E85D04]";

export default function TeamManager() {
  const [list, setList] = React.useState<TeamMember[]>(teamMembers);
  const [query, setQuery] = React.useState("");
  const [role, setRole] = React.useState("All roles");
  const [visibility, setVisibility] = React.useState("All statuses");

  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<TeamMember | null>(null);
  const [deleting, setDeleting] = React.useState<TeamMember | null>(null);

  const rows = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return list.filter(
      (m) =>
        (!q || m.name.toLowerCase().includes(q)) &&
        (role === "All roles" || m.title === role) &&
        (visibility === "All statuses" || m.visibility === visibility),
    );
  }, [list, query, role, visibility]);

  const total = list.length;
  const active = list.filter((m) => m.visibility === "Visible").length;
  const hidden = total - active;

  function openAdd() {
    setEditing(null);
    setSheetOpen(true);
  }
  function openEdit(m: TeamMember) {
    setEditing(m);
    setSheetOpen(true);
  }
  function closeSheet() {
    setSheetOpen(false);
    setEditing(null);
  }

  function handleSave(v: MemberFormValues) {
    const social: TeamMember["social"] = v.linkedin
      ? "LinkedIn"
      : v.github
        ? "GitHub"
        : null;

    if (editing) {
      setList((l) =>
        l.map((m) => (m.id === editing.id ? { ...m, ...v, social } : m)),
      );
    } else {
      setList((l) => [...l, { id: crypto.randomUUID(), ...v, social }]);
    }
    closeSheet();
  }

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold leading-8 text-[#111111]">
            Team Management
          </h2>
          <p className="mt-1 text-xs text-[#525252]">
            Manage your team members.
          </p>
        </div>
        <Button
          type="button"
          onClick={openAdd}
          className="h-9 gap-1.5 rounded-lg bg-[#E85D04] px-4 text-xs font-semibold text-white hover:bg-[#cf5203]"
        >
          <PlusIcon className="size-3.5" />
          Add Team Member
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Members"
          value={total}
          note="All member profiles"
          icon={FolderIcon}
        />
        <StatCard
          label="Active Members"
          value={active}
          note="Visible on website"
          icon={FolderIcon}
        />
        <StatCard
          label="Hidden Members"
          value={hidden}
          note="Hidden from website"
          icon={FolderIcon}
        />
      </div>

      <p className="text-xs font-normal leading-[18px] text-[#A3A3A3]">
        Sample members · Photo placeholders
      </p>

      <section className="rounded-xl border border-[#E8E8E8] bg-white">
        <div className="flex flex-col gap-4 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#111111]">
              All members
            </h2>
            <span className="text-[10px] text-[#A3A3A3]">{total} members</span>
          </div>

          <div className="relative w-full sm:w-[260px]">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#A3A3A3]" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by member name..."
              aria-label="Search by member name"
              className="h-9 rounded-lg border border-[#E8E8E8] !bg-[#FAFAFA] pl-9 text-xs shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-col gap-2 sm:w-[200px]">
              <span className="text-sm leading-5 text-[#111111]">Role</span>
              <Select value={role} onValueChange={(v) => v && setRole(v)}>
                <SelectTrigger className={triggerClass}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  alignItemWithTrigger={false}
                  side="bottom"
                  sideOffset={6}
                  className={contentClass}
                >
                  {roleOptions.map((o) => (
                    <SelectItem key={o} value={o} className={itemClass}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2 sm:w-[200px]">
              <span className="text-sm leading-5 text-[#111111]">
                Visibility status
              </span>
              <Select
                value={visibility}
                onValueChange={(v) => v && setVisibility(v)}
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
                  {visibilityOptions.map((o) => (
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
          <table className="w-full min-w-[900px] text-left">
            <thead>
              <tr className="h-12 whitespace-nowrap border-y border-[#E8E8E8] bg-[#FAFAFA] text-xs font-normal text-[#525252]">
                <th className="w-[110px] px-5 py-0 font-normal">
                  Profile Photo
                </th>
                <th className="px-3 py-0 font-normal">Full Name</th>
                <th className="px-3 py-0 font-normal">Job Title</th>
                <th className="px-3 py-0 font-normal">Specialization</th>
                <th className="px-3 py-0 font-normal">Social Links</th>
                <th className="px-3 py-0 font-normal">Website Visibility</th>
                <th className="px-5 py-0 font-normal">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => (
                <tr
                  key={m.id}
                  className="h-[84px] border-b border-[#E8E8E8] text-xs text-[#525252]"
                >
                  <td className="w-[110px] px-5 py-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-[#F5F5F5] text-[10px] font-semibold text-[#525252]">
                      {initials(m.name)}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-xs font-medium text-[#111111]">
                    {m.name}
                  </td>
                  <td className="px-3 py-3">{m.title}</td>
                  <td className="px-3 py-3">{m.specialization}</td>
                  <td className="px-3 py-3">
                    {m.social ? (
                      <span className="text-[#E85D04]">{m.social}</span>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={cn(
                        "inline-flex h-[26px] items-center gap-1.5 rounded-md px-[9px] py-1 text-[11px] font-medium leading-4",
                        m.visibility === "Visible"
                          ? "bg-[#E8F7EE] text-[#16A34A]"
                          : "bg-[#FFF1E8] text-[#E85D04]",
                      )}
                    >
                      <span
                        className={cn(
                          "size-1 rounded-full",
                          m.visibility === "Visible"
                            ? "bg-[#16A34A]"
                            : "bg-[#E85D04]",
                        )}
                      />
                      {m.visibility}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3 text-xs font-medium">
                      <button
                        type="button"
                        onClick={() => openEdit(m)}
                        className="text-[#E85D04] hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleting(m)}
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
                    No members match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-[#E8E8E8] p-5 text-xs leading-[18px] text-[#A3A3A3]">
          <span>
            {active} visible · {hidden} hidden
          </span>
        </div>
      </section>

      <MemberFormSheet
        open={sheetOpen}
        member={editing}
        onClose={closeSheet}
        onSave={handleSave}
      />
      <DeleteMemberDialog
        member={deleting}
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          setList((l) => l.filter((x) => x.id !== deleting?.id));
          setDeleting(null);
        }}
      />
    </div>
  );
} 