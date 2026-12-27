"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { STUDENT } from "@/lib/mock-platform";

const inputClass =
  "mt-2 border-forge-steel bg-forge-black text-forge-cream placeholder:text-forge-mist/60";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="forge-display text-3xl">Settings</h1>
      <p className="mt-2 text-sm text-forge-mist">
        Your profile and account details.
      </p>

      <Card className="mt-8 border-forge-steel bg-forge-charcoal p-6">
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setSaved(true);
            setTimeout(() => setSaved(false), 2500);
          }}
        >
          <div>
            <label
              htmlFor="name"
              className="text-sm font-medium text-forge-cream"
            >
              Full name
            </label>
            <Input
              id="name"
              defaultValue={STUDENT.name}
              className={inputClass}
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
              type="email"
              defaultValue={STUDENT.email}
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="github"
              className="text-sm font-medium text-forge-cream"
            >
              GitHub
            </label>
            <Input
              id="github"
              placeholder="https://github.com/your-handle"
              className={inputClass}
            />
          </div>

          <Button
            type="submit"
            className="bg-forge-orange text-forge-on-accent hover:bg-forge-amber"
          >
            Save changes
          </Button>

          {saved && (
            <p className="text-sm text-forge-orange">
              Demo UI only — settings are not persisted yet.
            </p>
          )}
        </form>
      </Card>
    </div>
  );
}