export type ProgramId = "high-school" | "university";

export type Program = {
  id: ProgramId;
  label: string;
  headline: string;
  audience: string;
  price: string;
  duration: string;
  outcome: string;
  includes: string[];
};

export const PROGRAMS: Program[] = [
  {
    id: "high-school",
    label: "HIGH-SCHOOL PROGRAM",
    headline: "THE FIRST SPARK",
    audience: "L3, L4, L5 and other relevant Software Development students.",
    price: "40,000 RWF",
    duration: "1 month",
    outcome:
      "Understand programming logic and build a small working project with guidance.",
    includes: [
      "Programming fundamentals and computational thinking",
      "Guided practical exercises",
      "One small team or individual project",
      "Introduction to Git and GitHub",
      "End-of-program presentation",
    ],
  },
  {
    id: "university",
    label: "UNIVERSITY PROGRAM",
    headline: "THE FORGE",
    audience:
      "Students from all universities. Beginners and experienced students welcome.",
    price: "200,000 RWF (8 weeks) • 280,000 RWF (12 weeks)",
    duration: "3 days/week • 3 hours/session",
    outcome:
      "Build and deploy real projects, work with professional practices, and present at Demo Day.",
    includes: [
      "72 hours (8-week) or 108 hours (12-week) of hands-on instruction",
      "Weekly code reviews from an instructor/mentor",
      "One deployed project (8-week) or two deployed projects (12-week)",
      "GitHub portfolio setup and professional practices (Git, branching, pull requests)",
      "Demo Day presentation at the end of the cohort",
      "Certificate of completion — “Forged at Forgiara”",
      "Access to the Forgiara Builder community after the program",
    ],
  },
];

export type UniversityTier = {
  name: string;
  duration: string;
  hours: string;
  price: string;
  perWeek: string;
  projects: string;
  portfolio: string;
  bestFor: string;
  recommended?: boolean;
};

export const UNIVERSITY_TIERS: UniversityTier[] = [
  {
    name: "THE FORGE",
    duration: "8 weeks",
    hours: "72 contact hours",
    price: "200,000 RWF",
    perWeek: "25,000 RWF / week",
    projects: "1 deployed project",
    portfolio: "One forged project",
    bestFor: "Focused, fast track",
  },
  {
    name: "THE FORGE EXTENDED",
    duration: "12 weeks",
    hours: "108 contact hours",
    price: "280,000 RWF",
    perWeek: "~23,333 RWF / week",
    projects: "2 deployed projects",
    portfolio: "A portfolio",
    bestFor: "Portfolio depth",
    recommended: true,
  },
];

export type CourseIcon =
  | "lightbulb"
  | "monitor"
  | "server"
  | "database"
  | "shield"
  | "smartphone"
  | "git";

export type Course = {
  id: string;
  slug: string;
  number: string;
  name: string;
  headline: string;
  description: string;
  bullets: string[];
  outcome: string;
  programs: ProgramId[];
  icon: CourseIcon;
};

export const COURSES: Course[] = [
  {
    id: "01",
    slug: "programming-fundamentals",
    number: "01",
    name: "Programming Fundamentals & Problem-Solving",
    headline: "THINK. CODE. SOLVE.",
    description:
      "Build the mental model behind programming: logic, algorithms, and computational thinking.",
    bullets: [
      "Programming fundamentals and computational thinking",
      "Algorithmic problem-solving",
      "Guided practical exercises",
      "Write your first working programs",
    ],
    outcome: "Think in logic. Write code that solves real problems.",
    programs: ["high-school", "university"],
    icon: "lightbulb",
  },
  {
    id: "02",
    slug: "frontend-web",
    number: "02",
    name: "Frontend Web Development",
    headline: "TURN YOUR IDEAS INTO WEBSITES.",
    description:
      "Learn to build responsive, usable interfaces and ship them to the web.",
    bullets: [
      "Structure and style web pages",
      "Build responsive interfaces",
      "Connect UI to data",
      "Deploy a live frontend",
    ],
    outcome: "Turn ideas into working websites.",
    programs: ["high-school", "university"],
    icon: "monitor",
  },
  {
    id: "03",
    slug: "backend-api",
    number: "03",
    name: "Backend Development & API Engineering",
    headline: "BUILD THE ENGINE BEHIND THE APPLICATION.",
    description:
      "Design and build the server-side logic and APIs that power real applications.",
    bullets: [
      "Server-side logic and APIs",
      "Request and response design",
      "Connect backend to frontend",
      "Deploy and test services",
    ],
    outcome: "Build the engine behind the application.",
    programs: ["university"],
    icon: "server",
  },
  {
    id: "04",
    slug: "database-engineering",
    number: "04",
    name: "Database Development & Engineering",
    headline: "EVERY GREAT APPLICATION NEEDS A STRONG FOUNDATION.",
    description:
      "Model data properly and build the foundation every serious application needs.",
    bullets: [
      "Data modeling",
      "SQL and queries",
      "Relational design and ER diagrams",
      "Connect the database to your app",
    ],
    outcome: "Design a foundation that holds.",
    programs: ["university"],
    icon: "database",
  },
  {
    id: "05",
    slug: "system-design-security",
    number: "05",
    name: "System Design, Authentication & Application Security",
    headline: "BUILD SYSTEMS THAT ARE STRONG, SECURE AND RELIABLE.",
    description:
      "Go beyond features: design systems, protect access, and think like an engineer.",
    bullets: [
      "System design fundamentals",
      "Authentication and authorization",
      "Application security practices",
      "Build systems that are strong and reliable",
    ],
    outcome: "Build systems that are strong, secure, and reliable.",
    programs: ["university"],
    icon: "shield",
  },
  {
    id: "06",
    slug: "mobile-development",
    number: "06",
    name: "Mobile Application Development",
    headline: "TAKE YOUR IDEAS BEYOND THE WEB.",
    description:
      "Build mobile applications that connect to real APIs and ship to real users.",
    bullets: [
      "Mobile app fundamentals",
      "Build mobile interfaces",
      "Connect apps to APIs",
      "Ship a mobile project",
    ],
    outcome: "Take your ideas beyond the web.",
    programs: ["university"],
    icon: "smartphone",
  },
  {
    id: "07",
    slug: "software-engineering",
    number: "07",
    name: "Software Engineering & Developer Practices",
    headline: "DON'T JUST WRITE CODE. ENGINEER SOFTWARE.",
    description:
      "Learn the professional habits that separate coders from engineers.",
    bullets: [
      "Git and GitHub workflow",
      "Branching and pull requests",
      "Code reviews and collaboration",
      "Professional engineering practices",
    ],
    outcome: "Don't just write code. Engineer software.",
    programs: ["high-school", "university"],
    icon: "git",
  },
];

export type PaymentOption = {
  option: string;
  amount: string;
  when: string;
};

export const PAYMENT_PLANS: Record<
  "hs" | "uni8" | "uni12",
  { title: string; total: string; options: PaymentOption[] }
> = {
  hs: {
    title: "High-School Program",
    total: "40,000 RWF",
    options: [
      { option: "Full payment", amount: "40,000 RWF", when: "Before Day 1" },
      {
        option: "Two instalments",
        amount: "20,000 RWF × 2",
        when: "Registration + mid-program",
      },
    ],
  },
  uni8: {
    title: "University — The Forge (8 weeks)",
    total: "200,000 RWF",
    options: [
      {
        option: "Full payment",
        amount: "190,000 RWF (5% discount)",
        when: "Before Day 1",
      },
      {
        option: "Two instalments",
        amount: "100,000 RWF × 2",
        when: "Registration + Week 4",
      },
      {
        option: "Four instalments",
        amount: "50,000 RWF × 4",
        when: "Every two weeks",
      },
    ],
  },
  uni12: {
    title: "University — The Forge Extended (12 weeks)",
    total: "280,000 RWF",
    options: [
      {
        option: "Full payment",
        amount: "266,000 RWF (5% discount)",
        when: "Before Day 1",
      },
      {
        option: "Three instalments",
        amount: "~93,333 RWF × 3",
        when: "Registration, Week 4, Week 8",
      },
      {
        option: "Six instalments",
        amount: "~46,667 RWF × 6",
        when: "Every two weeks",
      },
    ],
  },
};

export type Discount = {
  offer: string;
  value: string;
  who: string;
  highlight?: boolean;
};

export const DISCOUNTS: Discount[] = [
  {
    offer: "Early-bird",
    value: "10% off",
    who: "Register 2 weeks before start",
  },
  {
    offer: "Team of 3+",
    value: "15% off per person",
    who: "Friends who register together",
  },
  {
    offer: "Prior project",
    value: "10% off",
    who: "Submit a GitHub repo or deployed project — quality filter",
  },
  {
    offer: "Founding Cohort",
    value: "180,000 RWF",
    who: "First 20 seats only — lifetime founding-member status",
    highlight: true,
  },
  {
    offer: "Forgiara Scholarship",
    value: "1–2 full seats per cohort",
    who: "Financial need + strong motivation — chosen by founders",
  },
];