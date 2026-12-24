import Link from "next/link";

import { cn } from "@/lib/utils";
import { recentRequests, statusStyles } from "./admin-data";

export default function RecentRequests() {
  return (
    <section className="rounded-xl border border-[#E8E8E8] bg-white">
      <div className="flex items-start justify-between gap-4 p-5 pb-4">
        <div>
          <h2 className="text-sm font-semibold leading-5 text-[#111111]">
            Recent client requests
          </h2>
          <p className="mt-1 text-[11px] font-normal leading-4 text-[#525252]">
            The latest submissions, ready for your team to follow up.
          </p>
        </div>
        <Link
          href="/admin/requests"
          className="shrink-0 text-[11px] font-medium text-[#E85D04] hover:underline"
        >
          View all requests
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left">
          <thead>
            <tr className="border-y border-[#E8E8E8] bg-[#FAFAFA] text-[10px] font-medium text-[#525252]">
              <th className="px-5 py-3 font-medium">Client Name</th>
              <th className="px-5 py-3 font-medium">Project Type</th>
              <th className="px-5 py-3 font-medium">Submission Date</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 text-right font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {recentRequests.map((r) => (
              <tr
                key={r.name}
                className="border-b border-[#E8E8E8] text-[11px] text-[#111111] last:border-b-0"
              >
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#F5F5F5] text-[9px] font-semibold text-[#525252]">
                      {r.initials}
                    </span>
                    {r.name}
                  </div>
                </td>
                <td className="px-5 py-3 text-[#525252]">{r.type}</td>
                <td className="px-5 py-3 text-[#525252]">{r.date}</td>
                <td className="px-5 py-3">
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
                <td className="px-5 py-3 text-right">
                  <Link
                    href="/admin/requests"
                    className="text-[11px] font-medium text-[#E85D04] hover:underline"
                  >
                    View Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between px-5 py-3 text-[10px] text-[#A3A3A3]">
        <span>5 most recent requests · 2 of 5 new requests shown</span>
        <span>Newest first</span>
      </div>
    </section>
  );
}
 