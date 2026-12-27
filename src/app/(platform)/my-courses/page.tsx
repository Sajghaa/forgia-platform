import { CourseTile } from "@/components/platform/course-tile";
import { Badge } from "@/components/ui/badge";
import { ENROLLED_COURSES, STUDENT } from "@/lib/mock-platform";

export default function MyCoursesPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="forge-display text-3xl">My Courses</h1>
          <p className="mt-2 text-sm text-forge-mist">
            Your enrolled tracks and progress.
          </p>
        </div>
        <Badge className="bg-forge-orange/10 text-forge-orange">
          {STUDENT.cohort}
        </Badge>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {ENROLLED_COURSES.map((c) => (
          <CourseTile key={c.slug} course={c} />
        ))}
      </div>
    </div>
  );
}