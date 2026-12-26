import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { PROGRAMS, COURSES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <main className="min-h-screen bg-forge-black text-forge-cream">
      {/* Nav */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <span className="inline-block size-2 rounded-full bg-forge-orange" />
          <span className="forge-display text-xl">{BRAND.name}</span>
        </div>
        <nav className="hidden gap-8 text-sm text-forge-mist md:flex">
          <Link href="/programs">Programs</Link>
          <Link href="/courses">Courses</Link>
          <Link href="/about">About</Link>
        </nav>
        <Button className="bg-forge-orange text-forge-black hover:bg-forge-amber">
          Register
        </Button>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-24">
        <Badge className="mb-6 border-forge-orange/30 bg-forge-orange/10 text-forge-orange">
          {BRAND.tagline}
        </Badge>
        <h1 className="forge-display max-w-3xl text-5xl leading-tight md:text-6xl">
          From learning code to{" "}
          <span className="text-forge-orange">building software.</span>
        </h1>
        <p className="mt-6 max-w-xl text-forge-mist">
          {BRAND.mantra}
        </p>
        <div className="mt-8 flex gap-4">
          <Button size="lg" className="bg-forge-orange text-forge-black hover:bg-forge-amber">
            Join the next cohort
          </Button>
          <Button size="lg" variant="outline" className="border-forge-steel text-forge-cream">
            See programs
          </Button>
        </div>
      </section>

      {/* Programs */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="forge-display mb-8 text-3xl">Two programs.</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {PROGRAMS.map((p) => (
            <Card key={p.id} className="border-forge-steel bg-forge-charcoal p-6">
              <Badge className="mb-4 bg-forge-orange/10 text-forge-orange">
                {p.label}
              </Badge>
              <h3 className="forge-display text-2xl">{p.headline}</h3>
              <p className="mt-2 text-sm text-forge-mist">{p.audience}</p>
              <p className="mt-4 text-forge-cream">{p.price}</p>
              <p className="mt-1 text-xs text-forge-mist">{p.duration}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="forge-display mb-8 text-3xl">What you'll forge.</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {COURSES.map((c) => (
            <Card key={c.id} className="border-forge-steel bg-forge-charcoal p-5">
              <span className="text-xs text-forge-orange">{c.number}</span>
              <h3 className="forge-display mt-2 text-lg leading-snug">
                {c.headline}
              </h3>
              <p className="mt-2 text-xs text-forge-mist">{c.name}</p>
            </Card>
          ))}
        </div>
      </section>

      <footer className="border-t border-forge-steel px-6 py-8 text-center text-sm text-forge-mist">
        {BRAND.parent} — {BRAND.mantra} {" "}
        <span className="text-forge-orange">{BRAND.chant.join(" ")}</span>
      </footer>
    </main>
  );
}