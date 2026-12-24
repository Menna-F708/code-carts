"use client";

import { Trash2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { AdminService } from "./services-data";

type Props = {
  service: AdminService | null;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function DeleteServiceDialog({
  service,
  onCancel,
  onConfirm,
}: Props) {
  return (
    <Dialog open={!!service} onOpenChange={(o) => !o && onCancel()}>
      <DialogContent className="max-w-[400px] gap-4 rounded-2xl bg-white p-6">
        <span className="flex size-8 items-center justify-center rounded-lg bg-[#FEF2F2] text-[#DC2626]">
          <Trash2Icon className="size-4" />
        </span>

        <div>
          <DialogTitle className="text-base font-semibold text-[#111111]">
            Delete service?
          </DialogTitle>
          <p className="mt-1 text-[11px] font-medium text-[#525252]">
            {service?.name}
          </p>
          <DialogDescription className="mt-2 text-[11px] leading-4 text-[#525252]">
            This permanently removes this service and its content from Code
            Crest. This action cannot be undone.
          </DialogDescription>
        </div>

        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="h-9 rounded-lg border-[#E8E8E8] bg-white px-4 text-xs font-medium text-[#111111]"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            className="h-9 rounded-lg bg-[#DC2626] px-4 text-xs font-semibold text-white hover:bg-[#B91C1C]"
          >
            Delete Service
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
} 