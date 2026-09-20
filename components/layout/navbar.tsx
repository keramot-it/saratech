"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav } from "@/lib/content/site";
import { ButtonLink } from "@/components/ui/button";
import { useBodyScrollLock, useScrolled } from "@/hooks/use-ui";
import { cn } from "@/utils/cn";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const scrolled = useScrolled(8);
  const pathname = usePathname();

  useBodyScrollLock(open);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-paper/90 backdrop-blur-md transition-colors",
        scrolled ? "border-line" : "border-transparent",
      )}
    >
      <div className="container-site">
        <div className="flex h-18 items-center justify-between gap-6">
          <Link
            href="/"
            aria-label="SARA Tech — home"
            className="relative shrink-0 py-1"
          >
            <Image
              src="/images/logo.png"
              alt="SARA Tech"
              width={148}
              height={40}
              priority
              className="h-9 w-auto sm:h-10"
            />
          </Link>

          {/* desktop nav */}
          <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
            {nav.map((item) =>
              item.children ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={item.href}
                    aria-haspopup="true"
                    aria-expanded={servicesOpen}
                    className={cn(
                      "flex items-center gap-1 rounded-lg px-3 py-2 text-[0.9rem] font-medium transition-colors",
                      isActive(item.href)
                        ? "text-rose"
                        : "text-ink/80 hover:bg-mist hover:text-ink",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "size-3.5 text-peri transition-transform duration-200",
                        servicesOpen && "rotate-180",
                      )}
                    />
                  </Link>
                  <div
                    className={cn(
                      "absolute top-full left-1/2 w-[34rem] -translate-x-1/2 pt-3 transition-all duration-200",
                      servicesOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible translate-y-2 opacity-0",
                    )}
                  >
                    <div className="card-surface grid grid-cols-2 gap-1 p-3 shadow-(--shadow-lift)">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "group rounded-lg px-4 py-3 transition-colors hover:bg-mist",
                            pathname === child.href && "bg-rose-soft",
                          )}
                        >
                          <div className="text-[0.9rem] font-semibold text-ink group-hover:text-indigo">
                            {child.label}
                          </div>
                          <div className="mt-0.5 text-[0.78rem] leading-snug text-muted">
                            {child.description}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-[0.9rem] font-medium transition-colors",
                    isActive(item.href)
                      ? "text-rose"
                      : "text-ink/80 hover:bg-mist hover:text-ink",
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 xl:flex">
            <ButtonLink href="/build-with-us" size="sm" className="font-mono tracking-wide uppercase">
              Build with us
            </ButtonLink>
          </div>

          {/* mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-11 items-center justify-center rounded-lg text-ink hover:bg-mist xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* mobile menu — display:none when closed so the off-screen panel
          never becomes viewport scrollable overflow on touch devices */}
      {open && (
        <div className="menu-panel fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto border-t border-line bg-paper xl:hidden">
        <nav aria-label="Mobile" className="container-site flex flex-col py-6">
          {nav.map((item) => (
            <div key={item.href} className="border-b border-line/70 last:border-0">
              <div className="flex items-center justify-between">
                <Link
                  href={item.href}
                  className={cn(
                    "flex-1 py-4 font-display text-lg font-semibold",
                    isActive(item.href) ? "text-rose" : "text-ink",
                  )}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    type="button"
                    aria-label={`Toggle ${item.label} submenu`}
                    onClick={() => setServicesOpen((v) => !v)}
                    className="flex size-11 items-center justify-center rounded-lg text-peri hover:bg-mist"
                  >
                    <ChevronDown
                      className={cn("size-5 transition-transform", servicesOpen && "rotate-180")}
                    />
                  </button>
                )}
              </div>
              {item.children && servicesOpen && (
                <div className="pb-4 pl-3">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block py-2.5 text-[0.95rem] text-muted hover:text-rose"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <ButtonLink href="/build-with-us" size="lg" className="mt-6 w-full">
            Build with us
          </ButtonLink>
        </nav>
        </div>
      )}
    </header>
  );
}
