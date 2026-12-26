import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Program } from "@/lib/constants";

export function ProgramCard({ program }: { program: Program }) {
  return (
    <Card className="flex h-full flex-col border-forge-steel bg-forge-charcoal p-6 text-forge-cream">
      <Badge className="mb-4 w-fit bg-forge-orange/10 text-forge-orange">
        {program.label}
      </Badge>

      <h3 className="forge-display text-2xl">{program.headline}</h3>
      <p className="mt-2 text-sm text-forge-mist">{program.audience}</p>

      <div className="mt-5 space-y-1">
        <p className="font-medium text-forge-cream">{program.price}</p>
        <p className="text-xs text-forge-mist">{program.duration}</p>
      </div>

      <p className="mt-4 text-sm text-forge-mist">{program.outcome}</p>

      <Link
        href={`/programs#${program.id}`}
        className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-forge-orange hover:text-forge-amber"
      >
        Explore program <ArrowRight className="size-4" />
      </Link>
    </Card>
  );
}