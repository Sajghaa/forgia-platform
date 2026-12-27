"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Award,
  Settings,
} from "lucide-react";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/my-courses", label: "Courses", icon: BookOpen },
  { href: "/certificate", label: "Certificate", icon: Award },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function PlatformMobileNav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-1 overflow-x-auto border-b border-forge-steel/70 bg-forge-black px-2 py-2 lg:hidden">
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
                ? "flex shrink-0 items-center gap-2 rounded-lg bg-forge-orange/10 px-3 py-1.5 text-xs font-medium text-forge-orange"
                : "flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-xs text-forge-mist"
            }
          >
            <Icon className="size-3.5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}