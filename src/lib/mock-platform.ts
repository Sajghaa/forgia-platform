import type { CourseIcon } from "@/lib/constants";

export type Student = {
  name: string;
  email: string;
  program: "high-school" | "university";
  cohort: string;
  mentor: string;
  attendance: number;
  joinedAt: string;
};

export const STUDENT: Student = {
  name: "Aline Uwase",
  email: "aline@example.com",
  program: "university",
  cohort: "The Forge — Cohort 02",
  mentor: "Shema Serge",
  attendance: 92,
  joinedAt: "September 2026",
};

export type EnrolledCourse = {
  slug: string;
  name: string;
  headline: string;
  program: "high-school" | "university";
  progress: number;
  sessionsCompleted: number;
  sessionsTotal: number;
  nextSession: { title: string; date: string; time: string };
  instructor: string;
  icon: CourseIcon;
};

export const ENROLLED_COURSES: EnrolledCourse[] = [
  {
    slug: "programming-fundamentals",
    name: "Programming Fundamentals & Problem-Solving",
    headline: "THINK. CODE. SOLVE.",
    program: "university",
    progress: 100,
    sessionsCompleted: 12,
    sessionsTotal: 12,
    nextSession: { title: "Completed", date: "—", time: "—" },
    instructor: "Shema Serge",
    icon: "lightbulb",
  },
  {
    slug: "frontend-web",
    name: "Frontend Web Development",
    headline: "TURN YOUR IDEAS INTO WEBSITES.",
    program: "university",
    progress: 68,
    sessionsCompleted: 8,
    sessionsTotal: 12,
    nextSession: { title: "State and data flow", date: "Mon, Dec 30", time: "18:00 – 21:00" },
    instructor: "Niyigaba Jean Remy",
    icon: "monitor",
  },
  {
    slug: "backend-api",
    name: "Backend Development & API Engineering",
    headline: "BUILD THE ENGINE BEHIND THE APPLICATION.",
    program: "university",
    progress: 25,
    sessionsCompleted: 3,
    sessionsTotal: 12,
    nextSession: { title: "REST API design basics", date: "Wed, Jan 1", time: "18:00 – 21:00" },
    instructor: "Shema Serge",
    icon: "server",
  },
  {
    slug: "database-engineering",
    name: "Database Development & Engineering",
    headline: "EVERY GREAT APPLICATION NEEDS A STRONG FOUNDATION.",
    program: "university",
    progress: 0,
    sessionsCompleted: 0,
    sessionsTotal: 12,
    nextSession: { title: "Upcoming", date: "—", time: "—" },
    instructor: "TBD",
    icon: "database",
  },
];

export type UpcomingSession = {
  courseName: string;
  courseSlug: string;
  title: string;
  date: string;
  time: string;
  location: string;
};

export const UPCOMING_SESSIONS: UpcomingSession[] = [
  { courseName: "Frontend Web Development", courseSlug: "frontend-web", title: "State and data flow", date: "Mon, Dec 30", time: "18:00 – 21:00", location: "Campus — Lab 2" },
  { courseName: "Backend Development & API Engineering", courseSlug: "backend-api", title: "REST API design basics", date: "Wed, Jan 1", time: "18:00 – 21:00", location: "Campus — Lab 2" },
  { courseName: "Frontend Web Development", courseSlug: "frontend-web", title: "Deploying your frontend", date: "Mon, Jan 6", time: "18:00 – 21:00", location: "Campus — Lab 2" },
];

export type Certificate = {
  studentName: string;
  programName: string;
  cohort: string;
  issuedAt: string;
  hours: number;
  status: "issued" | "pending";
};

export const CERTIFICATE: Certificate = {
  studentName: STUDENT.name,
  programName: "The Forge — 12 weeks",
  cohort: STUDENT.cohort,
  issuedAt: "Pending",
  hours: 108,
  status: "pending",
};