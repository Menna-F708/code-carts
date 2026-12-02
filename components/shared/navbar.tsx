"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MenuIcon } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : !!pathname?.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-3 z-[100] px-3 sm:px-6 md:top-6 md:px-10 xl:px-20">
      <div className="mx-auto flex h-14 w-full max-w-[1280px] items-center justify-between rounded-full bg-white px-4 shadow-lg shadow-black/20 md:h-[88px] md:border-b md:border-neutral-200 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logos/LOGO 1.svg"
            alt="Code Crest logo"
            width={48}
            height={48}
            priority
            className="h-8 w-auto md:h-12"
          />
          <span className="text-base font-semibold text-neutral-950 md:text-xl">
            Code Crest
          </span>
        </Link>

        {/* Desktop links */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="gap-6 lg:gap-8">
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink
                    active={active}
                    className={cn(
                      "relative h-auto rounded-none bg-transparent p-0 text-sm font-medium text-neutral-800 transition-colors hover:bg-transparent hover:text-neutral-950 focus:bg-transparent",
                      active &&
                        "font-semibold text-neutral-950 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:bg-[#E8590C] after:content-['']",
                    )}
                    render={<Link href={link.href}>{link.label}</Link>}
                  />
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        {/* CTA + mobile menu */}
        <div className="flex items-center gap-2">
          <Button
            render={<Link href="/contact" />}
            nativeButton={false}
            className="hidden h-11 rounded-full bg-[#E8590C] px-6 text-sm font-semibold text-white hover:bg-[#cf4f0a] md:inline-flex"
          >
            Start a Project
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-10 rounded-full text-neutral-950 hover:bg-neutral-100 md:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <MenuIcon className="size-6" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[85%] max-w-sm border-l-0 bg-white p-0 text-neutral-950 sm:max-w-sm"
            >
              <SheetTitle className="sr-only">Navigation</SheetTitle>

              <div className="flex h-full flex-col px-6 pb-8 pt-20">
                <nav className="flex flex-col">
                  {links.map((link) => {
                    const active = isActive(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-between border-b border-neutral-200 py-4 text-lg font-medium transition-colors",
                          active
                            ? "text-[#E8590C]"
                            : "text-neutral-800 hover:text-neutral-950",
                        )}
                      >
                        {link.label}
                        {active && (
                          <span className="size-2 rounded-full bg-[#E8590C]" />
                        )}
                      </Link>
                    );
                  })}
                </nav>

                <Button
                  render={
                    <Link href="/contact" onClick={() => setOpen(false)} />
                  }
                  nativeButton={false}
                  className="mt-auto h-12 w-full rounded-full bg-[#E8590C] text-base font-semibold text-white hover:bg-[#cf4f0a]"
                >
                  Start a Project
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}