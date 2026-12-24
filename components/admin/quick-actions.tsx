import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { quickActions } from "./admin-data";

export default function QuickActions() {
  return (
    <section className="rounded-xl border border-[#E8E8E8] bg-white p-5">
      <h2 className="text-sm font-semibold leading-5 text-[#111111]">
        Quick Actions
      </h2>
      <p className="mt-1 text-[11px] font-normal leading-4 text-[#525252]">
        The everyday essentials, one click away.
      </p>

      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {quickActions.map(({ title, text, href, icon: Icon }) => (
          <li key={title}>
            <Link
              href={href}
              className="group flex h-full items-start gap-3 rounded-lg border border-[#E8E8E8] p-3 transition-colors hover:border-[#E85D04]"
            >
              <Icon
                className="mt-0.5 size-4 shrink-0 text-[#525252]"
                strokeWidth={1.5}
              />
              <span className="flex flex-1 flex-col">
                <span className="text-[11px] font-medium leading-4 text-[#111111]">
                  {title}
                </span>
                <span className="text-[10px] font-normal leading-4 text-[#525252]">
                  {text}
                </span>
              </span>
              <ArrowUpRightIcon className="size-3 shrink-0 text-[#A3A3A3] group-hover:text-[#E85D04]" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}