import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CourseTile } from "@/components/platform/course-tile";
import {
  STUDENT,
  ENROLLED_COURSES,
  UPCOMING_SESSIONS,
} from "@/lib/mock-platform";

export default function DashboardPage() {
  const active = ENROLLED_COURSES.filter((c) => c.progress > 0 && c.progress < 100).length;
  const completed = ENROLLED_COURSES.filter((c) => c.progress === 100).length;

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-forge-mist">Welcome back,</p>
          <h1 className="forge-display text-3xl">{STUDENT.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge className="bg-forge-orange/10 text-forge-orange">
              {STUDENT.cohort}
            </Badge>
            <span className="text-xs text-forge-mist">
              Mentor: {STUDENT.mentor}
            </span>
          </div>
        </div>
        <Link
          href="/my-courses"
          className="inline-flex items-center gap-2 text-sm text-forge-orange hover:text-forge-amber"
        >
          View all courses <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active courses" value={String(active)} hint="In progress" />
        <StatCard label="Completed" value={String(completed)} hint="This cohort" />
        <StatCard label="Attendance" value={`${STUDENT.attendance}%`} hint="80% required for certificate" />
        <StatCard label="Hours" value="108" hint="Contact hours total" />
      </div>

      <section className="mt-8">
        <h2 className="forge-display mb-4 text-xl">Upcoming sessions</h2>
        <div className="space-y-2">
          {UPCOMING_SESSIONS.map((s, i) => (
            <Card
              key={i}
              className="flex flex-row flex-wrap items-center justify-between gap-4 border-forge-steel bg-forge-charcoal p-4"
            >
              <div>
                <p className="text-xs text-forge-orange">{s.courseName}</p>
                <p className="mt-1 text-sm text-forge-cream">{s.title}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-forge-mist">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="size-3.5" />
                  {s.date}
                </span>
                <span>{s.time}</span>
                <span>{s.location}</span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="forge-display text-xl">Your courses</h2>
          <Link
            href="/my-courses"
            className="text-sm text-forge-orange hover:text-forge-amber"
          >
            See all →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {ENROLLED_COURSES.map((c) => (
            <CourseTile key={c.slug} course={c} />
          ))}
        </div>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <Card className="border-forge-steel bg-forge-charcoal p-5 text-forge-cream">
      <p className="text-xs uppercase tracking-wider text-forge-mist">
        {label}
      </p>
      <p className="forge-display mt-2 text-3xl">{value}</p>
      <p className="mt-1 text-xs text-forge-mist">{hint}</p>
    </Card>
  );
}