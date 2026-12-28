import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { COURSES, PROGRAMS } from "@/lib/constants";
import { CourseIcon } from "@/components/marketing/course-icon";


import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) return { title: "Course not found" };
  return {
    title: course.name,
    description: course.description,
  };
}
export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);

  if (!course) notFound();

  const programLabels = course.programs
    .map((id) => PROGRAMS.find((p) => p.id === id)?.label)
    .filter(Boolean) as string[];

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <Link
        href="/courses"
        className="inline-flex items-center gap-2 text-sm text-forge-mist hover:text-forge-cream"
      >
        <ArrowLeft className="size-4" /> All courses
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <CourseIcon icon={course.icon} className="size-6 text-forge-orange" />
        <span className="text-sm font-medium text-forge-orange">
          {course.number}
        </span>
        {programLabels.map((label) => (
          <Badge
            key={label}
            className="bg-forge-orange/10 text-forge-orange"
          >
            {label}
          </Badge>
        ))}
      </div>

      <h1 className="forge-display mt-4 text-4xl leading-tight md:text-5xl">
        {course.headline}
      </h1>
      <p className="mt-2 text-lg text-forge-mist">{course.name}</p>
      <p className="mt-6 max-w-2xl text-forge-mist">{course.description}</p>

      <Card className="mt-8 border-forge-steel bg-forge-charcoal p-6">
        <h2 className="forge-display text-xl">What you&apos;ll cover</h2>
        <ul className="mt-4 space-y-3">
          {course.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-3 text-sm text-forge-mist">
              <Check className="mt-0.5 size-4 shrink-0 text-forge-orange" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-forge-steel pt-5">
          <p className="text-xs uppercase tracking-wider text-forge-mist">
            Outcome
          </p>
          <p className="mt-2 text-forge-cream">{course.outcome}</p>
        </div>
      </Card>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/register"
          className="inline-flex h-11 items-center rounded-lg bg-forge-orange px-5 text-sm font-semibold text-forge-black transition-colors hover:bg-forge-amber"
        >
          Register for this program
        </Link>
        <Link
          href="/programs"
          className="inline-flex h-11 items-center rounded-lg border border-forge-steel px-5 text-sm font-semibold text-forge-cream transition-colors hover:border-forge-orange/60"
        >
          Compare programs
        </Link>
      </div>
    </div>
  );
}