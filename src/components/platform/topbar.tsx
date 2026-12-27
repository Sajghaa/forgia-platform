"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND } from "@/lib/brand";
import { STUDENT } from "@/lib/mock-platform";
import { ThemeToggle } from "@/components/theme-toggle";

function titleFor(pathname: string): string {
  if (pathname.startsWith("/my-courses")) return "My Courses";
  if (pathname.startsWith("/certificate")) return "Certificate";
  if (pathname.startsWith("/settings")) return "Settings";
  if (pathname.startsWith("/dashboard")) return "Dashboard";
  return BRAND.name;
}

export function PlatformTopbar() {
  const pathname = usePathname();
  const title = titleFor(pathname);
  const initials = STUDENT.name
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("");

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-forge-steel/70 bg-forge-black/80 px-4 backdrop-blur md:px-6">
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2 lg:hidden">
          <span className="inline-block size-2 rounded-full bg-forge-orange" />
          <span className="forge-display text-base">{BRAND.name}</span>
        </Link>
        <h1 className="forge-display hidden text-lg lg:block">{title}</h1>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-forge-mist md:block">
          {STUDENT.cohort}
        </span>
        <ThemeToggle />
        <div className="flex size-9 items-center justify-center rounded-full border border-forge-steel bg-forge-charcoal text-xs font-semibold text-forge-cream">
          {initials}
        </div>
      </div>
    </header>
  );
}