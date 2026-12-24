"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOutIcon, SettingsIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { adminNav } from "./admin-data";

export default function AdminNavContent({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : !!pathname?.startsWith(href);

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-col gap-1 px-5 pb-6 pt-6">
        <Link
          href="/admin"
          onClick={onNavigate}
          className="flex items-center gap-2"
        >
          <Image
            src="/logos/LOGO 1.svg"
            alt="Code Crest logo"
            width={32}
            height={32}
            className="size-8 object-contain"
          />
          <span className="text-lg font-semibold text-[#111111]">
            Code Crest
          </span>
        </Link>
        <span className="mt-1 text-[9px] font-medium uppercase tracking-wider text-[#A3A3A3]">
          Admin workspace
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3" aria-label="Admin">
        {adminNav.map(({ label, href, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex h-10 items-center gap-3 rounded-lg px-3 text-xs font-medium transition-colors",
                active
                  ? "bg-[#FFF1E8] text-[#E85D04]"
                  : "text-[#525252] hover:bg-[#FAFAFA] hover:text-[#111111]",
              )}
            >
              <Icon className="size-4" strokeWidth={1.5} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col gap-1 border-t border-[#E8E8E8] px-3 py-4">
        <Link
          href="/admin/settings"
          onClick={onNavigate}
          className="flex h-10 items-center gap-3 rounded-lg px-3 text-xs font-medium text-[#525252] hover:bg-[#FAFAFA]"
        >
          <SettingsIcon className="size-4" strokeWidth={1.5} />
          Settings
        </Link>
        <button
          type="button"
          className="flex h-10 items-center gap-3 rounded-lg px-3 text-xs font-medium text-[#DC2626] hover:bg-[#FEF2F2]"
        >
          <LogOutIcon className="size-4" strokeWidth={1.5} />
          Logout
        </button>
      </div>
    </div>
  );
}
