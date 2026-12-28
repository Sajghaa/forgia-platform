import Link from "next/link";
import { BRAND } from "@/lib/brand";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-forge-black px-6 text-center text-forge-cream">
      <span className="inline-block size-2 rounded-full bg-forge-orange shadow-[0_0_12px_var(--color-forge-orange)]" />
      <p className="forge-display mt-6 text-6xl tracking-tight">404</p>
      <h1 className="forge-display mt-4 text-2xl">
        This page hasn&apos;t been forged yet.
      </h1>
      <p className="mt-2 max-w-md text-sm text-forge-mist">
        The route you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-lg bg-forge-orange px-5 text-sm font-semibold text-forge-on-accent transition-colors hover:bg-forge-amber"
        >
          Back home
        </Link>
        <Link
          href="/courses"
          className="inline-flex h-11 items-center rounded-lg border border-forge-steel px-5 text-sm font-semibold text-forge-cream transition-colors hover:border-forge-orange/60"
        >
          Browse courses
        </Link>
      </div>
      <p className="mt-12 text-xs text-forge-mist">
        {BRAND.parent} — {BRAND.mantra}
      </p>
    </div>
  );
}