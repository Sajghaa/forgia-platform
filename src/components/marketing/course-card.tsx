import Link from "next/link";
import { Card } from "@/components/ui/card";
import { CourseIcon } from "./course-icon";
import type { Course } from "@/lib/constants";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link href={`/courses/${course.slug}`} className="group block h-full">
      <Card className="flex h-full flex-col border-forge-steel bg-forge-charcoal p-5 text-forge-cream transition-colors group-hover:border-forge-orange/50">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-forge-orange">
            {course.number}
          </span>
          <CourseIcon
            icon={course.icon}
            className="size-5 text-forge-mist transition-colors group-hover:text-forge-orange"
          />
        </div>

        <h3 className="forge-display mt-4 text-lg leading-snug">
          {course.headline}
        </h3>
        <p className="mt-2 text-xs text-forge-mist">{course.name}</p>
      </Card>
    </Link>
  );
}