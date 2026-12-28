import {
  Lightbulb,
  Monitor,
  Server,
  Database,
  ShieldCheck,
  Smartphone,
  GitBranch,
} from "lucide-react";
import type { CourseIcon as CourseIconName } from "@/lib/constants";

const ICONS = {
  lightbulb: Lightbulb,
  monitor: Monitor,
  server: Server,
  database: Database,
  shield: ShieldCheck,
  smartphone: Smartphone,
  git: GitBranch,
} as const;

import type { Metadata } from "next";
import { RegisterForm } from "./register-form";

export const metadata: Metadata = {
  title: "Register",
  description: "Reserve your seat in the next Forgia cohort.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}

export function CourseIcon({
  icon,
  className,
}: {
  icon: CourseIconName;
  className?: string;
}) {
  const Icon = ICONS[icon];
  return <Icon className={className} aria-hidden="true" />;
}