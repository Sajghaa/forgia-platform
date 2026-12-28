import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";
import {
  PAYMENT_PLANS,
  DISCOUNTS,
  UNIVERSITY_TIERS,
} from "@/lib/constants";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing & Plans",
  description:
    "Payment plans, discounts, and founding cohort pricing for Forgia programs.",
};

const primaryLink =
  "inline-flex h-11 items-center rounded-lg bg-forge-orange px-5 text-sm font-semibold text-forge-on-accent transition-colors hover:bg-forge-amber";

export default function PricingPage() {
  const planOrder: ("hs" | "uni8" | "uni12")[] = ["hs", "uni8", "uni12"];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <Badge className="mb-4 bg-forge-orange/10 text-forge-orange">
        PRICING &amp; PLANS
      </Badge>
      <h1 className="forge-display text-4xl md:text-5xl">
        Clear pricing. Flexible plans.
      </h1>
      <p className="mt-4 max-w-2xl text-forge-mist">
        No student denied because of payment timing — but no student attends
        without a payment plan on record.
      </p>

      {/* University tiers recap */}
      <section className="mt-12">
        <h2 className="forge-display text-2xl">The two university tiers</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {UNIVERSITY_TIERS.map((tier) => (
            <Card
              key={tier.name}
              className={
                tier.recommended
                  ? "border-forge-orange/60 bg-forge-charcoal p-6"
                  : "border-forge-steel bg-forge-charcoal p-6"
              }
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="forge-display text-xl">{tier.name}</h3>
                {tier.recommended && (
                  <Badge className="bg-forge-orange text-forge-on-accent">
                    RECOMMENDED
                  </Badge>
                )}
              </div>
              <p className="mt-2 text-sm text-forge-mist">
                {tier.duration} • {tier.hours}
              </p>
              <p className="mt-4 text-2xl font-semibold text-forge-cream">
                {tier.price}
              </p>
              <p className="text-xs text-forge-mist">{tier.perWeek}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-forge-mist">
                <span className="rounded border border-forge-steel px-2 py-1">
                  {tier.projects}
                </span>
                <span className="rounded border border-forge-steel px-2 py-1">
                  {tier.portfolio}
                </span>
              </div>
              <p className="mt-3 text-xs text-forge-mist">
                Best for: {tier.bestFor}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Payment plans */}
      <section className="mt-16">
        <h2 className="forge-display text-2xl">Payment plans</h2>
        <p className="mt-2 text-sm text-forge-mist">
          Registration deposit: 50,000 RWF (university) / 20,000 RWF
          (high-school), credited toward total tuition.
        </p>

        <div className="mt-6 space-y-6">
          {planOrder.map((key) => {
            const plan = PAYMENT_PLANS[key];
            return (
              <Card
                key={key}
                className="border-forge-steel bg-forge-charcoal p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="forge-display text-lg">{plan.title}</h3>
                  <span className="text-sm font-medium text-forge-orange">
                    Total: {plan.total}
                  </span>
                </div>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[420px] text-left text-sm">
                    <thead className="border-b border-forge-steel text-xs uppercase tracking-wider text-forge-mist">
                      <tr>
                        <th className="pb-2 font-medium">Option</th>
                        <th className="pb-2 font-medium">Amount</th>
                        <th className="pb-2 font-medium">When</th>
                      </tr>
                    </thead>
                    <tbody>
                      {plan.options.map((opt) => (
                        <tr
                          key={opt.option}
                          className="border-b border-forge-steel/50 last:border-0"
                        >
                          <td className="py-3 text-forge-cream">
                            {opt.option}
                          </td>
                          <td className="py-3 text-forge-cream">
                            {opt.amount}
                          </td>
                          <td className="py-3 text-forge-mist">{opt.when}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Discounts & scholarships */}
      <section className="mt-16">
        <h2 className="forge-display text-2xl">Discounts &amp; scholarships</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {DISCOUNTS.map((d) => (
            <Card
              key={d.offer}
              className={
                d.highlight
                  ? "border-forge-orange/60 bg-forge-orange/5 p-5"
                  : "border-forge-steel bg-forge-charcoal p-5"
              }
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="forge-display text-base">{d.offer}</h3>
                <span
                  className={
                    d.highlight
                      ? "text-right text-sm font-semibold text-forge-orange"
                      : "text-right text-sm font-semibold text-forge-cream"
                  }
                >
                  {d.value}
                </span>
              </div>
              <p className="mt-2 text-sm text-forge-mist">{d.who}</p>
            </Card>
          ))}
        </div>

        <Card className="mt-6 border-forge-steel bg-forge-charcoal p-5">
          <h3 className="forge-display text-base">Founding Cohort note</h3>
          <p className="mt-2 text-sm text-forge-mist">
            Standard price stays 200,000 RWF. Founding Cohort students pay
            180,000 (early-bird) and receive founding-member status: name on
            the Founders wall, mentorship ladder priority, first access to the
            Project Lab.
          </p>
        </Card>
      </section>

      {/* Policies */}
      <section className="mt-16">
        <h2 className="forge-display text-2xl">Policies</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <PolicyCard
            title="Refund"
            text="Full refund before Day 1 • 50% in Week 1 • No refund after Week 2"
          />
          <PolicyCard
            title="Late payment"
            text="Seat held 7 days after due date, then released to waitlist"
          />
          <PolicyCard
            title="Attendance"
            text="80% minimum to receive certificate"
          />
          <PolicyCard
            title="Deferral"
            text="One free deferral to next cohort with written notice before Week 2"
          />
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/register" className={primaryLink}>
          Reserve your seat
        </Link>
        <Link
          href="/programs"
          className="inline-flex h-11 items-center rounded-lg border border-forge-steel px-5 text-sm font-semibold text-forge-cream transition-colors hover:border-forge-orange/60"
        >
          Compare programs
        </Link>
      </div>
    </div>
  );
}

function PolicyCard({ title, text }: { title: string; text: string }) {
  return (
    <Card className="border-forge-steel bg-forge-charcoal p-4">
      <div className="flex items-start gap-2">
        <Check className="mt-0.5 size-4 shrink-0 text-forge-orange" />
        <div>
          <p className="text-sm font-medium text-forge-cream">{title}</p>
          <p className="mt-1 text-sm text-forge-mist">{text}</p>
        </div>
      </div>
    </Card>
  );
}