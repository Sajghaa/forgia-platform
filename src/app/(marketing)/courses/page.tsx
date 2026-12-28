import { COURSES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { CourseCard } from "@/components/marketing/course-card";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Programs",
  description:
    "Two programs. One forge. High-school and university software development training.",
};


export default function CoursesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <Badge className="mb-4 bg-forge-orange/10 text-forge-orange">
        COURSES
      </Badge>
      <h1 className="forge-display text-4xl md:text-5xl">
        What you&apos;ll forge.
      </h1>
      <p className="mt-4 max-w-2xl text-forge-mist">
        Seven tracks. Hands-on from the first session.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {COURSES.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}