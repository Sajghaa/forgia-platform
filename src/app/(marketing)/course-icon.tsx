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