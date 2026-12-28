"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/programs", label: "Programs" },
  { href: "/courses", label: "Courses" },
  { href: "/pricing", label: "Pricing" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="inline-flex size-9 items-center justify-center rounded-lg border border-forge-steel text-forge-mist transition-colors hover:border-forge-orange/60 hover:text-forge-cream md:hidden"
      >
        <Menu className="size-4" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-forge-black/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          <div className="absolute inset-y-0 right-0 flex w-72 max-w-[85vw] flex-col border-l border-forge-steel bg-forge-charcoal p-6">
            <div className="flex items-center justify-between">
              <span className="forge-display text-lg text-forge-cream">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex size-9 items-center justify-center rounded-lg border border-forge-steel text-forge-mist transition-colors hover:text-forge-cream"
              >
                <X className="size-4" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-2">
              {links.map((link) => {
                const active =
                  pathname === link.href ||
                  pathname.startsWith(link.href + "/");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={
                      active
                        ? "rounded-lg bg-forge-orange/10 px-4 py-3 text-base font-medium text-forge-orange"
                        : "rounded-lg px-4 py-3 text-base text-forge-mist transition-colors hover:bg-forge-steel/40 hover:text-forge-cream"
                    }
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto flex flex-col gap-2 border-t border-forge-steel pt-6">
              <Link
                href="/dashboard"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-forge-steel px-4 text-sm font-medium text-forge-cream transition-colors hover:border-forge-orange/60"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-forge-orange px-4 text-sm font-semibold text-forge-on-accent transition-colors hover:bg-forge-amber"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}