import Link from "next/link";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PROGRAMS, UNIVERSITY_TIERS } from "@/lib/constants";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Programs",
  description:
    "Two programs. One forge. High-school and university software development training.",
};

const primaryLink =
  "inline-flex h-11 items-center rounded-lg bg-forge-orange px-5 text-sm font-semibold text-forge-on-accent transition-colors hover:bg-forge-amber";
const secondaryLink =
  "inline-flex h-11 items-center rounded-lg border border-forge-steel px-5 text-sm font-semibold text-forge-cream transition-colors hover:border-forge-orange/60";

export default function ProgramsPage() {
  const highSchool = PROGRAMS.find((p) => p.id === "high-school")!;
  const university = PROGRAMS.find((p) => p.id === "university")!;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <Badge className="mb-4 bg-forge-orange/10 text-forge-orange">
        PROGRAMS
      </Badge>
      <h1 className="forge-display text-4xl md:text-5xl">
        Two programs. One forge.
      </h1>
      <p className="mt-4 max-w-2xl text-forge-mist">
        Start where you are. Leave with something built.
      </p>

      <section id="high-school" className="mt-16 scroll-mt-24">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Badge className="mb-4 bg-forge-orange/10 text-forge-orange">
              {highSchool.label}
            </Badge>
            <h2 className="forge-display text-3xl md:text-4xl">
              {highSchool.headline}
            </h2>
            <p className="mt-4 max-w-xl text-forge-mist">
              {highSchool.audience}
            </p>
            <p className="mt-6 max-w-xl text-forge-cream">
              {highSchool.outcome}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-lg border border-forge-steel px-4 py-2 text-sm text-forge-cream">
                {highSchool.duration}
              </span>
              <span className="rounded-lg border border-forge-orange/40 bg-forge-orange/10 px-4 py-2 text-sm font-semibold text-forge-orange">
                {highSchool.price}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className={primaryLink}>
                Reserve a seat
              </Link>
              <Link href="/courses" className={secondaryLink}>
                See courses
              </Link>
            </div>
          </div>

          <Card className="border-forge-steel bg-forge-charcoal p-6">
            <h3 className="forge-display text-xl">What is included</h3>
            <ul className="mt-4 space-y-3">
              {highSchool.includes.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-forge-mist">
                  <Check className="mt-0.5 size-4 shrink-0 text-forge-orange" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      <section
        id="university"
        className="mt-20 scroll-mt-24 border-t border-forge-steel/70 pt-16"
      >
        <Badge className="mb-4 bg-forge-orange/10 text-forge-orange">
          {university.label}
        </Badge>
        <h2 className="forge-display text-3xl md:text-4xl">
          {university.headline}
        </h2>
        <p className="mt-4 max-w-2xl text-forge-mist">{university.audience}</p>
        <p className="mt-2 text-sm text-forge-mist">{university.duration}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {UNIVERSITY_TIERS.map((tier) => (
            <Card
              key={tier.name}
              className={
                tier.recommended
                  ? "border-forge-orange/60 bg-forge-charcoal p-6"
                  : "border-forge-steel bg-forge-charcoal p-6"
              }
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="forge-display text-xl">{tier.name}</h3>
                {tier.recommended && (
                  <Badge className="bg-forge-orange text-forge-on-accent">
                    RECOMMENDED
                  </Badge>
                )}
              </div>
              <p className="mt-2 text-sm text-forge-mist">
                {tier.duration} • {tier.hours}
              </p>
              <p className="mt-4 text-2xl font-semibold text-forge-cream">
                {tier.price}
              </p>
              <p className="text-xs text-forge-mist">{tier.perWeek}</p>
              <ul className="mt-4 space-y-2 text-sm text-forge-mist">
                <li>{tier.projects}</li>
                <li>{tier.portfolio}</li>
                <li>Best for: {tier.bestFor}</li>
              </ul>
            </Card>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card className="border-forge-steel bg-forge-charcoal p-6">
            <h3 className="forge-display text-xl">
              What every university student gets
            </h3>
            <ul className="mt-4 space-y-3">
              {university.includes.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-forge-mist">
                  <Check className="mt-0.5 size-4 shrink-0 text-forge-orange" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="border-forge-steel bg-forge-charcoal p-6">
            <h3 className="forge-display text-xl">Good to know</h3>
            <ul className="mt-4 space-y-3 text-sm text-forge-mist">
              <li>Not included: laptop, internet data, transport.</li>
              <li>
                Registration deposit: 50,000 RWF (university) / 20,000 RWF
                (high-school), credited toward total tuition.
              </li>
              <li>
                Payment plans are available. No student attends without a
                payment plan on record.
              </li>
              <li>Certificate requires 80% minimum attendance.</li>
            </ul>
          </Card>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/register" className={primaryLink}>
            Reserve a seat
          </Link>
          <Link href="/courses" className={secondaryLink}>
            See courses
          </Link>
        </div>
      </section>
    </div>
  );
}