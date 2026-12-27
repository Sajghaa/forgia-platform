import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CERTIFICATE, STUDENT } from "@/lib/mock-platform";

export default function CertificatePage() {
  const issued = CERTIFICATE.status === "issued";

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="forge-display text-3xl">Certificate</h1>
      <p className="mt-2 text-sm text-forge-mist">
        Your completion certificate — “Forged at Forgiara”. Requires 80%
        minimum attendance.
      </p>

      <Card className="mt-8 border-forge-steel bg-forge-charcoal p-8 text-forge-cream">
        <div className="flex items-center gap-2">
          <span className="inline-block size-2 rounded-full bg-forge-orange" />
          <span className="forge-display text-lg">FORGIARA</span>
          <Badge
            className={
              issued
                ? "ml-auto bg-forge-orange/10 text-forge-orange"
                : "ml-auto bg-forge-steel/40 text-forge-mist"
            }
          >
            {issued ? "ISSUED" : "PENDING"}
          </Badge>
        </div>

        <p className="mt-8 text-xs uppercase tracking-wider text-forge-mist">
          This certifies that
        </p>
        <h2 className="forge-display mt-2 text-4xl">
          {CERTIFICATE.studentName}
        </h2>
        <p className="mt-6 text-sm text-forge-mist">has completed</p>
        <p className="mt-1 forge-display text-xl">
          {CERTIFICATE.programName}
        </p>
        <p className="mt-1 text-sm text-forge-mist">
          {CERTIFICATE.cohort} • {CERTIFICATE.hours} contact hours
        </p>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-forge-steel pt-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-forge-mist">
              Issued
            </p>
            <p className="mt-1 text-sm text-forge-cream">
              {issued ? CERTIFICATE.issuedAt : "Pending completion"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-wider text-forge-mist">
              Attendance
            </p>
            <p className="mt-1 text-sm text-forge-cream">
              {STUDENT.attendance}%
            </p>
          </div>
        </div>
      </Card>

      {!issued && (
        <p className="mt-4 text-xs text-forge-mist">
          Certificate is issued once all required sessions are completed and
          attendance is at or above 80%.
        </p>
      )}
    </div>
  );
}