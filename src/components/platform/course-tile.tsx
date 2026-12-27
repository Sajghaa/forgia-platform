import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CourseIcon } from "@/components/marketing/course-icon";
import { ProgressRing } from "./progress-ring";
import type { EnrolledCourse } from "@/lib/mock-platform";

export function CourseTile({ course }: { course: EnrolledCourse }) {
  const isComplete = course.progress === 100;

  return (
    <Card className="border-forge-steel bg-forge-charcoal p-5 text-forge-cream">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-forge-orange/10 text-forge-orange">
            <CourseIcon icon={course.icon} className="size-5" />
          </div>
          <div>
            <p className="text-xs text-forge-mist">
              {course.program === "high-school"
                ? "HIGH-SCHOOL PROGRAM"
                : "UNIVERSITY PROGRAM"}
            </p>
            <h3 className="forge-display mt-0.5 text-base leading-snug">
              {course.headline}
            </h3>
          </div>
        </div>
        <ProgressRing value={course.progress} />
      </div>

      <p className="mt-3 text-sm text-forge-mist">{course.name}</p>

      {!isComplete && (
        <div className="mt-4 rounded-lg border border-forge-steel bg-forge-black/40 p-3">
          <div className="flex items-center gap-2 text-xs text-forge-mist">
            <Calendar className="size-3.5" /> Next session
          </div>
          <p className="mt-1 text-sm text-forge-cream">
            {course.nextSession.title}
          </p>
          <p className="text-xs text-forge-mist">
            {course.nextSession.date} • {course.nextSession.time}
          </p>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between text-xs text-forge-mist">
        <span>
          {course.sessionsCompleted}/{course.sessionsTotal} sessions
        </span>
        <Link
          href={`/my-courses/${course.slug}`}
          className="inline-flex items-center gap-1 font-medium text-forge-orange hover:text-forge-amber"
        >
          Open <ArrowRight className="size-3" />
        </Link>
      </div>
    </Card>
  );
}