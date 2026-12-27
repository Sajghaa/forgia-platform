import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { PROGRAMS, COURSES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { ProgramCard } from "@/components/marketing/program-card";
import { CourseCard } from "@/components/marketing/course-card";

const primaryLink =
  "inline-flex h-11 items-center rounded-lg bg-forge-orange px-5 text-sm font-semibold text-forge-on-accent transition-colors hover:bg-forge-amber";
const secondaryLink =
  "inline-flex h-11 items-center rounded-lg border border-forge-steel px-5 text-sm font-semibold text-forge-cream transition-colors hover:border-forge-orange/60";

export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-16 pb-24 md:pt-24">
        <Badge className="mb-6 border-forge-orange/30 bg-forge-orange/10 text-forge-orange">
          {BRAND.tagline}
        </Badge>
        <h1 className="forge-display max-w-3xl text-5xl leading-tight md:text-6xl">
          From learning code to{" "}
          <span className="text-forge-orange">building software.</span>
        </h1>
        <p className="mt-6 max-w-xl text-forge-mist">{BRAND.mantra}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/register" className={primaryLink}>
            Join the next cohort
          </Link>
          <Link href="/programs" className={secondaryLink}>
            See programs
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="forge-display text-3xl">Two programs.</h2>
          <Link
            href="/programs"
            className="text-sm text-forge-orange hover:text-forge-amber"
          >
            Compare programs →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {PROGRAMS.map((p) => (
            <ProgramCard key={p.id} program={p} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="forge-display text-3xl">
            What you&apos;ll forge.
          </h2>
          <Link
            href="/courses"
            className="text-sm text-forge-orange hover:text-forge-amber"
          >
            All courses →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {COURSES.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </section>
    </>
  );
}