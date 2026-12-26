export type Program = {
  id: "high-school" | "university";
  label: string;
  headline: string;
  audience: string;
  price: string;
  duration: string;
  outcome: string;
};

export const PROGRAMS: Program[] = [
  {
    id: "high-school",
    label: "HIGH-SCHOOL PROGRAM",
    headline: "THE FIRST SPARK",
    audience:
      "L3, L4, L5 and other relevant Software Development students.",
    price: "40,000 RWF",
    duration: "1 month",
    outcome: "Understand programming logic. Build a small working project.",
  },
  {
    id: "university",
    label: "UNIVERSITY PROGRAM",
    headline: "THE FORGE",
    audience:
      "Students from all universities. Beginners and experienced welcome.",
    price: "200,000 RWF (8 wks) • 280,000 RWF (12 wks)",
    duration: "8 or 12 weeks • 3 days/wk • 3 hrs/session",
    outcome: "Build and deploy real projects. Present at Demo Day.",
  },
];

export type Course = {
  id: string;
  slug: string;
  number: string;
  name: string;
  headline: string;
  programs: ("high-school" | "university")[];
};

export const COURSES: Course[] = [
  { id: "01", slug: "programming-fundamentals", number: "01",
    name: "Programming Fundamentals & Problem-Solving",
    headline: "THINK. CODE. SOLVE.",
    programs: ["high-school", "university"] },
  { id: "02", slug: "frontend-web", number: "02",
    name: "Frontend Web Development",
    headline: "TURN YOUR IDEAS INTO WEBSITES.",
    programs: ["high-school", "university"] },
  { id: "03", slug: "backend-api", number: "03",
    name: "Backend Development & API Engineering",
    headline: "BUILD THE ENGINE BEHIND THE APPLICATION.",
    programs: ["university"] },
  { id: "04", slug: "database-engineering", number: "04",
    name: "Database Development & Engineering",
    headline: "EVERY GREAT APPLICATION NEEDS A STRONG FOUNDATION.",
    programs: ["university"] },
  { id: "05", slug: "system-design-security", number: "05",
    name: "System Design, Authentication & Application Security",
    headline: "BUILD SYSTEMS THAT ARE STRONG, SECURE AND RELIABLE.",
    programs: ["university"] },
  { id: "06", slug: "mobile-development", number: "06",
    name: "Mobile Application Development",
    headline: "TAKE YOUR IDEAS BEYOND THE WEB.",
    programs: ["university"] },
  { id: "07", slug: "software-engineering", number: "07",
    name: "Software Engineering & Developer Practices",
    headline: "DON'T JUST WRITE CODE. ENGINEER SOFTWARE.",
    programs: ["high-school", "university"] },
];