import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/layout/mobile-menu";

const links = [
  { href: "/programs", label: "Programs" },
  { href: "/courses", label: "Courses" },
  { href: "/pricing", label: "Pricing" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-forge-steel/70 bg-forge-black/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block size-2 rounded-full bg-forge-orange shadow-[0_0_12px_var(--color-forge-orange)]" />
          <span className="forge-display text-xl tracking-tight">
            {BRAND.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-forge-mist md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-forge-cream"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/dashboard"
            className="hidden h-9 items-center rounded-lg px-3 text-sm text-forge-mist transition-colors hover:text-forge-cream md:inline-flex"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="hidden h-9 items-center rounded-lg bg-forge-orange px-4 text-sm font-semibold text-forge-on-accent transition-colors hover:bg-forge-amber md:inline-flex"
          >
            Register
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}