import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  label: string;
  value: number;
  note: string;
  icon: LucideIcon;
};

export default function StatCard({
  label,
  value,
  note,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#E8E8E8] bg-white p-5 lg:h-[106px]">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-normal leading-4 text-[#525252]">
          {label}
        </span>
        <Icon className="size-4 text-[#525252]" strokeWidth={1.5} />
      </div>
      <div className="flex items-end gap-2">
        <span className="text-4xl font-semibold leading-10 text-[#111111]">
          {value}
        </span>
        <span className="pb-1 text-[10px] font-normal text-[#A3A3A3]">
          {note}
        </span>
      </div>
    </div>
  );
}