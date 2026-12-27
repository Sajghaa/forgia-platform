"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Award,
  Settings,
  ExternalLink,
} from "lucide-react";
import { BRAND } from "@/lib/brand";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/my-courses", label: "My Courses", icon: BookOpen },
  { href: "/certificate", label: "Certificate", icon: Award },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function PlatformSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 shrink-0 border-r border-forge-steel/70 bg-forge-charcoal lg:flex lg:flex-col">
      <div className="flex h-16 items-center border-b border-forge-steel/70 px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block size-2 rounded-full bg-forge-orange shadow-[0_0_12px_var(--color-forge-orange)]" />
          <span className="forge-display text-lg">{BRAND.name}</span>
        </Link>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {nav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={
                active
                  ? "flex items-center gap-3 rounded-lg bg-forge-orange/10 px-3 py-2 text-sm font-medium text-forge-orange"
                  : "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-forge-mist transition-colors hover:bg-forge-steel/40 hover:text-forge-cream"
              }
            >
              <Icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-forge-steel/70 p-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs text-forge-mist hover:text-forge-cream"
        >
          <ExternalLink className="size-3.5" /> Back to site
        </Link>
      </div>
    </aside>
  );
}