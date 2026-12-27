import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Check, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ENROLLED_COURSES } from "@/lib/mock-platform";
import { COURSES } from "@/lib/constants";
import { CourseIcon } from "@/components/marketing/course-icon";
import { ProgressRing } from "@/components/platform/progress-ring";

export function generateStaticParams() {
  return ENROLLED_COURSES.map((c) => ({ slug: c.slug }));
}

function syllabusFor(slug: string, completed: number, total: number) {
  const topics = COURSES.find((c) => c.slug === slug)?.bullets ?? [];
  const items: { number: number; title: string; done: boolean }[] = [];
  for (let i = 0; i < total; i++) {
    items.push({
      number: i + 1,
      title: topics[i % Math.max(1, topics.length)] ?? `Session ${i + 1}`,
      done: i < completed,
    });
  }
  return items;
}

export default async function EnrolledCoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const enrolled = ENROLLED_COURSES.find((c) => c.slug === slug);
  if (!enrolled) notFound();

  const syllabus = syllabusFor(
    slug,
    enrolled.sessionsCompleted,
    enrolled.sessionsTotal,
  );

  return (
    <div className="mx-auto max-w-4xl">
      <Link
        href="/my-courses"
        className="inline-flex items-center gap-2 text-sm text-forge-mist hover:text-forge-cream"
      >
        <ArrowLeft className="size-4" /> My courses
      </Link>

      <div className="mt-6 flex items-start justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-forge-orange/10 text-forge-orange">
            <CourseIcon icon={enrolled.icon} className="size-6" />
          </div>
          <div>
            <p className="text-xs text-forge-mist">{enrolled.name}</p>
            <h1 className="forge-display mt-1 text-2xl leading-snug">
              {enrolled.headline}
            </h1>
          </div>
        </div>
        <ProgressRing
          value={enrolled.progress}
          size={64}
          strokeWidth={5}
        />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card className="border-forge-steel bg-forge-charcoal p-4">
          <p className="text-xs uppercase tracking-wider text-forge-mist">
            Progress
          </p>
          <p className="forge-display mt-1 text-2xl">
            {enrolled.progress}%
          </p>
        </Card>
        <Card className="border-forge-steel bg-forge-charcoal p-4">
          <p className="text-xs uppercase tracking-wider text-forge-mist">
            Sessions
          </p>
          <p className="forge-display mt-1 text-2xl">
            {enrolled.sessionsCompleted}/{enrolled.sessionsTotal}
          </p>
        </Card>
        <Card className="border-forge-steel bg-forge-charcoal p-4">
          <p className="text-xs uppercase tracking-wider text-forge-mist">
            Instructor
          </p>
          <p className="mt-1 text-sm text-forge-cream">
            {enrolled.instructor}
          </p>
        </Card>
      </div>

      {enrolled.progress < 100 && (
        <Card className="mt-6 border-forge-orange/40 bg-forge-orange/5 p-4">
          <div className="flex items-center gap-2 text-xs text-forge-orange">
            <Calendar className="size-3.5" /> Next session
          </div>
          <p className="mt-1 text-forge-cream">
            {enrolled.nextSession.title}
          </p>
          <p className="text-xs text-forge-mist">
            {enrolled.nextSession.date} • {enrolled.nextSession.time}
          </p>
        </Card>
      )}

      <section className="mt-8">
        <h2 className="forge-display text-xl">Syllabus</h2>
        <div className="mt-4 space-y-2">
          {syllabus.map((item) => (
            <Card
              key={item.number}
              className="flex items-center gap-4 border-forge-steel bg-forge-charcoal p-4"
            >
              <div
                className={
                  item.done
                    ? "flex size-7 shrink-0 items-center justify-center rounded-full bg-forge-orange text-forge-black"
                    : "flex size-7 shrink-0 items-center justify-center rounded-full border border-forge-steel text-xs text-forge-mist"
                }
              >
                {item.done ? (
                  <Check className="size-4" />
                ) : (
                  item.number
                )}
              </div>
              <span
                className={
                  item.done
                    ? "text-sm text-forge-cream"
                    : "text-sm text-forge-mist"
                }
              >
                {item.title}
              </span>
              {item.done && (
                <Badge className="ml-auto bg-forge-orange/10 text-forge-orange">
                  Completed
                </Badge>
              )}
            </Card>
          ))}
        </div>
      </section>

      {enrolled.progress === 100 && (
        <Card className="mt-8 border-forge-orange/40 bg-forge-orange/5 p-5">
          <h2 className="forge-display text-lg">Course complete</h2>
          <p className="mt-1 text-sm text-forge-mist">
            You&apos;ve finished all sessions for this track. Your work is part
            of your Forgiara portfolio.
          </p>
          <Link
            href="/certificate"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-forge-orange hover:text-forge-amber"
          >
            View your certificate <ExternalLink className="size-4" />
          </Link>
        </Card>
      )}
    </div>
  );
}