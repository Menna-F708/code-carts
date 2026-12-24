"use client";

import { LayersIcon } from "lucide-react";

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
import { serviceCategories, type AdminService } from "./services-data";

const labelClass = "text-[11px] font-medium text-[#111111]";
const fieldClass =
  "h-10 rounded-md border border-[#E8E8E8] !bg-white px-3 text-xs shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0";
const areaClass =
  "resize-none rounded-md border border-[#E8E8E8] !bg-white px-3 py-2 text-xs shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0";
const contentClass =
  "z-[200] rounded-xl border border-[#E8E8E8] !bg-white p-1.5 shadow-xl";
const itemClass =
  "cursor-pointer rounded-lg px-3 py-2 text-xs data-[highlighted]:bg-[#FFF1E8] data-[highlighted]:text-[#E85D04]";

export type ServiceFormValues = {
  name: string;
  description: string;
  fullDescription: string;
  category: string;
  tech: string;
  order: number;
  status: "Active" | "Draft";
};

type Props = {
  open: boolean;
  service: AdminService | null; // null = إضافة
  onClose: () => void;
  onSave: (values: ServiceFormValues) => void;
};

export default function ServiceFormSheet({
  open,
  service,
  onClose,
  onSave,
}: Props) {
  const Icon = service?.icon ?? LayersIcon;

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="right"
        className="w-full gap-0 overflow-y-auto bg-white p-0 sm:max-w-[480px]"
      >
        <form
          key={service?.id ?? "new"}
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            onSave({
              name: String(fd.get("name") ?? ""),
              description: String(fd.get("description") ?? ""),
              fullDescription: String(fd.get("fullDescription") ?? ""),
              category: String(fd.get("category") ?? ""),
              tech: String(fd.get("tech") ?? ""),
              order: Number(fd.get("order") ?? 1),
              status: (fd.get("status") as "Active" | "Draft") ?? "Draft",
            });
          }}
          className="flex min-h-full flex-col"
        >
          <div className="border-b border-[#E8E8E8] p-6">
            <SheetTitle className="text-base font-semibold text-[#111111]">
              {service ? "Edit service" : "Add service"}
            </SheetTitle>
            <SheetDescription className="mt-1 text-[11px] text-[#525252]">
              Manage service details and publication.
            </SheetDescription>
            <p className="mt-3 text-[10px] text-[#A3A3A3]">
              Fields marked * are required.
            </p>
          </div>

          <div className="flex flex-1 flex-col gap-5 p-6">
            <h3 className="text-xs font-semibold text-[#111111]">
              Service details
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="s-name" className={labelClass}>
                  Service Name *
                </Label>
                <Input
                  id="s-name"
                  name="name"
                  required
                  defaultValue={service?.name}
                  className={fieldClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label className={labelClass}>Category *</Label>
                <Select
                  name="category"
                  required
                  defaultValue={service?.category ?? serviceCategories[0]}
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
                    {serviceCategories.map((c) => (
                      <SelectItem key={c} value={c} className={itemClass}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="s-short" className={labelClass}>
                Short Description *
              </Label>
              <Textarea
                id="s-short"
                name="description"
                required
                defaultValue={service?.description}
                className={`${areaClass} h-[84px]`}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="s-full" className={labelClass}>
                Full Description *
              </Label>
              <Textarea
                id="s-full"
                name="fullDescription"
                required
                defaultValue={service?.fullDescription}
                className={`${areaClass} h-[110px]`}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label className={labelClass}>Service Icon *</Label>
              <div className="flex items-center justify-between rounded-md border border-[#E8E8E8] p-2">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-[#FFF1E8]">
                    <Icon className="size-4 text-[#E85D04]" strokeWidth={1.5} />
                  </span>
                  <span className="text-[10px] text-[#525252]">Layers</span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="h-8 rounded-md border-[#E8E8E8] bg-white px-3 text-[11px] font-medium text-[#111111]"
                >
                  Choose icon
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="s-tech" className={labelClass}>
                Technologies (optional)
              </Label>
              <Input
                id="s-tech"
                name="tech"
                defaultValue={service?.tech}
                className={fieldClass}
              />
              <span className="text-[10px] text-[#A3A3A3]">
                Separate technologies or tools with commas.
              </span>
            </div>

            <h3 className="mt-2 text-xs font-semibold text-[#111111]">
              Order &amp; publication
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="s-order" className={labelClass}>
                  Display Order *
                </Label>
                <Input
                  id="s-order"
                  name="order"
                  type="number"
                  min={1}
                  required
                  defaultValue={service?.order ?? 1}
                  className={fieldClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label className={labelClass}>Publication Status *</Label>
                <Select name="status" defaultValue={service?.status ?? "Draft"}>
                  <SelectTrigger className={`${fieldClass} w-full`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent
                    alignItemWithTrigger={false}
                    side="bottom"
                    sideOffset={6}
                    className={contentClass}
                  >
                    {["Active", "Draft"].map((s) => (
                      <SelectItem key={s} value={s} className={itemClass}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <span className="text-[10px] text-[#A3A3A3]">
              Lower numbers appear first. Draft services are hidden from the
              services page.
            </span>
          </div>

          <div className="sticky bottom-0 flex items-center justify-between border-t border-[#E8E8E8] bg-white p-4">
            <span className="text-[10px] text-[#A3A3A3]">
              Changes are not saved yet
            </span>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="h-9 rounded-lg border-[#E8E8E8] bg-white px-4 text-xs font-medium text-[#111111]"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-9 rounded-lg bg-[#E85D04] px-4 text-xs font-semibold text-white hover:bg-[#cf5203]"
              >
                {service ? "Save changes" : "Add service"}
              </Button>
            </div>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}