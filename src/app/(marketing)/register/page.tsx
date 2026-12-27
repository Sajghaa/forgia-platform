"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type ProgramKey = "high-school" | "university";

const PLANS: Record<ProgramKey, { label: string; note: string }[]> = {
  "high-school": [
    { label: "Full payment — 40,000 RWF", note: "Before Day 1" },
    { label: "Two instalments — 20,000 RWF x 2", note: "Registration + mid-program" },
  ],
  university: [
    { label: "8 weeks — Full payment 190,000 RWF (5% off)", note: "Before Day 1" },
    { label: "8 weeks — 100,000 RWF x 2", note: "Registration + Week 4" },
    { label: "8 weeks — 50,000 RWF x 4", note: "Every two weeks" },
    { label: "12 weeks — Full payment 266,000 RWF (5% off)", note: "Before Day 1" },
    { label: "12 weeks — ~93,333 RWF x 3", note: "Registration, Week 4, Week 8" },
    { label: "12 weeks — ~46,667 RWF x 6", note: "Every two weeks" },
  ],
};

const inputClass =
  "mt-2 border-forge-steel bg-forge-black text-forge-cream placeholder:text-forge-mist/60";

const selectClass =
  "mt-2 h-10 w-full rounded-lg border border-forge-steel bg-forge-black px-3 text-sm text-forge-cream outline-none [color-scheme:dark] focus:border-forge-orange";

export default function RegisterPage() {
  const [program, setProgram] = useState<ProgramKey>("university");
  const [submitted, setSubmitted] = useState(false);

  const plans = PLANS[program];
  const deposit = program === "university" ? "50,000 RWF" : "20,000 RWF";

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <Badge className="mb-4 bg-forge-orange/10 text-forge-orange">
        REGISTRATION
      </Badge>
      <h1 className="forge-display text-4xl md:text-5xl">Reserve your seat.</h1>
      <p className="mt-4 max-w-xl text-forge-mist">
        Choose a program and a payment plan. A {deposit} deposit reserves your
        seat and is credited toward total tuition.
      </p>

      <Card className="mt-8 border-forge-steel bg-forge-charcoal p-6">
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="text-sm font-medium text-forge-cream"
              >
                Full name
              </label>
              <Input
                id="name"
                name="name"
                placeholder="Your full name"
                className={inputClass}
                required
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-forge-cream"
              >
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                className={inputClass}
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="phone"
              className="text-sm font-medium text-forge-cream"
            >
              Phone
            </label>
            <Input
              id="phone"
              name="phone"
              placeholder="+250 ..."
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label
                htmlFor="program"
                className="text-sm font-medium text-forge-cream"
              >
                Program
              </label>
              <select
                id="program"
                name="program"
                value={program}
                onChange={(e) => setProgram(e.target.value as ProgramKey)}
                className={selectClass}
              >
                <option value="university">
                  University Program — The Forge
                </option>
                <option value="high-school">
                  High-School Program — The First Spark
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="plan"
                className="text-sm font-medium text-forge-cream"
              >
                Payment plan
              </label>
              <select id="plan" name="plan" className={selectClass}>
                {plans.map((plan) => (
                  <option key={plan.label} value={plan.label}>
                    {plan.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="rounded-lg border border-forge-steel bg-forge-black/50 p-4 text-sm text-forge-mist">
            <p className="font-medium text-forge-cream">Payment plan notes</p>
            <ul className="mt-2 space-y-1">
              {plans.map((plan) => (
                <li key={plan.label}>
                  {plan.label} — {plan.note}
                </li>
              ))}
            </ul>
          </div>

          <Button
            type="submit"
            className="bg-forge-orange text-forge-on-accent hover:bg-forge-amber"
          >
            Submit registration
          </Button>

          {submitted && (
            <p className="text-sm text-forge-orange">
              Demo UI only — registration is not connected to a backend yet.
            </p>
          )}
        </form>
      </Card>
    </div>
  );
}