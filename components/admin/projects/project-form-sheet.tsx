"use client";

import { UploadIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { Textarea } from "@/components/ui/textarea";
import { projectCategories, type AdminProject } from "./projects-data";

const labelClass = "text-[11px] font-medium text-[#111111]";
const fieldClass =
  "h-10 rounded-md border border-[#E8E8E8] !bg-white px-3 text-xs shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0";
const areaClass =
  "resize-none rounded-md border border-[#E8E8E8] !bg-white px-3 py-2 text-xs shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0";
const contentClass =
  "z-[200] rounded-xl border border-[#E8E8E8] !bg-white p-1.5 shadow-xl";
const itemClass =
  "cursor-pointer rounded-lg px-3 py-2 text-xs data-[highlighted]:bg-[#FFF1E8] data-[highlighted]:text-[#E85D04]";

export type ProjectFormValues = {
  name: string;
  description: string;
  details: string;
  category: string;
  tech: string;
  status: "Published" | "Draft";
};

export type SheetMode = "add" | "edit" | "view";

type Props = {
  open: boolean;
  mode: SheetMode;
  project: AdminProject | null;
  onClose: () => void;
  onSave: (values: ProjectFormValues) => void;
};

function Dropzone({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-dashed border-[#E8E8E8] bg-[#FAFAFA] p-6 text-center">
      <UploadIcon className="size-4 text-[#525252]" />
      <span className="text-[11px] font-medium text-[#111111]">{title}</span>
      <span className="text-[10px] text-[#A3A3A3]">{hint}</span>
    </div>
  );
}

export default function ProjectFormSheet({
  open,
  mode,
  project,
  onClose,
  onSave,
}: Props) {
  const readOnly = mode === "view";
  const title =
    mode === "add"
      ? "Add project"
      : mode === "edit"
        ? "Edit project"
        : "Project details";

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="right"
        className="w-full gap-0 overflow-y-auto bg-white p-0 sm:max-w-[480px]"
      >
        <form
          key={`${mode}-${project?.id ?? "new"}`}
          onSubmit={(e) => {
            e.preventDefault();
            if (readOnly) return onClose();
            const fd = new FormData(e.currentTarget);
            onSave({
              name: String(fd.get("name") ?? ""),
              description: String(fd.get("description") ?? ""),
              details: String(fd.get("details") ?? ""),
              category: String(fd.get("category") ?? ""),
              tech: String(fd.get("tech") ?? "")
                .replaceAll(",", " ·")
                .replace(/\s+/g, " ")
                .trim(),
              status: (fd.get("status") as "Published" | "Draft") ?? "Draft",
            });
          }}
          className="flex min-h-full flex-col"
        >
          <div className="border-b border-[#E8E8E8] p-6">
            <SheetTitle className="text-base font-semibold text-[#111111]">
              {title}
            </SheetTitle>
            <SheetDescription className="mt-1 text-[11px] text-[#525252]">
              {project
                ? `${project.name} · ${project.note}`
                : "Create a new portfolio project."}
            </SheetDescription>
            {!readOnly && (
              <p className="mt-3 text-[10px] text-[#A3A3A3]">
                Fields marked * are required.
              </p>
            )}
          </div>

          <fieldset
            disabled={readOnly}
            className="flex flex-1 flex-col gap-5 p-6"
          >
            <h3 className="text-xs font-semibold text-[#111111]">
              Project overview
            </h3>

            <div className="flex flex-col gap-2">
              <Label htmlFor="p-name" className={labelClass}>
                Project Name *
              </Label>
              <Input
                id="p-name"
                name="name"
                required
                defaultValue={project?.name}
                className={fieldClass}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="p-desc" className={labelClass}>
                Short Description *
              </Label>
              <Textarea
                id="p-desc"
                name="description"
                required
                defaultValue={project?.description}
                className={`${areaClass} h-[84px]`}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label className={labelClass}>Project Category *</Label>
              <Select
                name="category"
                defaultValue={project?.category ?? projectCategories[0]}
              >
                <SelectTrigger className={`${fieldClass} w-full`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  alignItemWithTrigger={false}
                  side="bottom"
                  sideOffset={6}
                  className={contentClass}
                >
                  {projectCategories.map((c) => (
                    <SelectItem key={c} value={c} className={itemClass}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <h3 className="mt-2 text-xs font-semibold text-[#111111]">
              Project media
            </h3>
            <div className="flex flex-col gap-2">
              <Label className={labelClass}>Project Cover Image *</Label>
              <Dropzone
                title="Replace cover image"
                hint="PNG, JPG or WebP · Recommended 1600 × 1000 px · Max 5 MB"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label className={labelClass}>Project Gallery</Label>
              <Dropzone
                title="Add gallery images"
                hint="PNG, JPG or WebP · Up to 8 images · 5 MB each"
              />
            </div>

            <h3 className="mt-2 text-xs font-semibold text-[#111111]">
              Build and services
            </h3>
            <div className="flex flex-col gap-2">
              <Label htmlFor="p-tech" className={labelClass}>
                Technologies Used *
              </Label>
              <Input
                id="p-tech"
                name="tech"
                required
                defaultValue={project?.tech.replaceAll(" · ", ", ")}
                className={fieldClass}
              />
              <span className="text-[10px] text-[#A3A3A3]">
                Separate technologies with commas.
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="p-details" className={labelClass}>
                Project Details *
              </Label>
              <Textarea
                id="p-details"
                name="details"
                required
                defaultValue={project?.details}
                className={`${areaClass} h-[110px]`}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label className={labelClass}>Publication Status *</Label>
              <Select name="status" defaultValue={project?.status ?? "Draft"}>
                <SelectTrigger className={`${fieldClass} w-full`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  alignItemWithTrigger={false}
                  side="bottom"
                  sideOffset={6}
                  className={contentClass}
                >
                  {["Published", "Draft"].map((s) => (
                    <SelectItem key={s} value={s} className={itemClass}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </fieldset>

          <div className="sticky bottom-0 flex items-center justify-between border-t border-[#E8E8E8] bg-white p-4">
            <span className="text-[10px] text-[#A3A3A3]">
              {readOnly ? "Read-only view" : "Changes are not saved yet"}
            </span>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="h-9 rounded-lg border-[#E8E8E8] bg-white px-4 text-xs font-medium text-[#111111]"
              >
                {readOnly ? "Close" : "Cancel"}
              </Button>
              {!readOnly && (
                <Button
                  type="submit"
                  className="h-9 rounded-lg bg-[#E85D04] px-4 text-xs font-semibold text-white hover:bg-[#cf5203]"
                >
                  {mode === "add" ? "Add project" : "Save changes"}
                </Button>
              )}
            </div>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}