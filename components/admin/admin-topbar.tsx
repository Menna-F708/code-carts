"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { BellIcon, ChevronDownIcon, MenuIcon, SearchIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import AdminNavContent from "./admin-nav-content";
import { adminNav } from "./admin-data";

export default function AdminTopbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const title =
    adminNav.find((n) =>
      n.href === "/admin"
        ? pathname === "/admin"
        : pathname?.startsWith(n.href),
    )?.label ?? "Overview";

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[#E8E8E8] bg-white px-6 lg:h-[72px] lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="flex size-9 items-center justify-center rounded-lg border border-[#E8E8E8] text-[#525252] hover:bg-[#FAFAFA] lg:hidden"
        >
          <MenuIcon className="size-4" />
        </button>
        <h1 className="text-base font-semibold leading-6 text-[#111111]">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden w-[260px] md:block">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-[#A3A3A3]" />
          <Input
            placeholder="Search workspace..."
            aria-label="Search workspace"
            className="h-9 rounded-lg border border-[#E8E8E8] !bg-[#FAFAFA] pl-9 text-xs shadow-none focus-visible:border-[#E85D04] focus-visible:ring-0"
          />
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="flex size-9 items-center justify-center rounded-lg border border-[#E8E8E8] text-[#525252] hover:bg-[#FAFAFA]"
        >
          <BellIcon className="size-4" strokeWidth={1.5} />
        </button>

        <span
          className="hidden h-8 w-px bg-[#E8E8E8] sm:block"
          aria-hidden="true"
        />

        <button type="button" className="flex items-center gap-3">
          <span className="flex size-8 items-center justify-center rounded-full bg-[#FFF1E8] text-[10px] font-semibold text-[#E85D04]">
            AL
          </span>
          <span className="hidden flex-col items-start text-left sm:flex">
            <span className="text-xs font-medium leading-4 text-[#111111]">
              Alex
            </span>
            <span className="text-[10px] leading-4 text-[#525252]">
              Administrator
            </span>
          </span>
          <ChevronDownIcon className="hidden size-3.5 text-[#525252] sm:block" />
        </button>
      </div>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side="left"
          className="w-[260px] gap-0 bg-white p-0 lg:hidden"
        >
          <SheetTitle className="sr-only">Admin navigation</SheetTitle>
          <SheetDescription className="sr-only">
            Navigate admin pages
          </SheetDescription>
          <AdminNavContent onNavigate={() => setMenuOpen(false)} />
        </SheetContent>
      </Sheet>
    </header>
  );
}