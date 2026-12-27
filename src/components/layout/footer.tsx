import Link from "next/link";
import { BRAND } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="border-t border-forge-steel/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block size-2 rounded-full bg-forge-orange" />
            <span className="forge-display text-lg">{BRAND.name}</span>
          </div>
          <p className="mt-3 max-w-md text-sm text-forge-mist">{BRAND.mantra}</p>
          <p className="mt-2 text-xs text-forge-mist">
            Founded by {BRAND.founders.join(" & ")}
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <nav className="flex gap-6 text-sm text-forge-mist">
            <Link href="/programs" className="hover:text-forge-cream">Programs</Link>
            <Link href="/courses" className="hover:text-forge-cream">Courses</Link>
            <Link href="/register" className="hover:text-forge-cream">Register</Link>
            <Link href="/pricing" className="hover:text-forge-cream">Pricing</Link>
          </nav>
          <p className="text-xs font-medium tracking-[0.2em] text-forge-orange">
            {BRAND.chant.join(" ")}
          </p>
        </div>
      </div>
    </footer>
  );
}