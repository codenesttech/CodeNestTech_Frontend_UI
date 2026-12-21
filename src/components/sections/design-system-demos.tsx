"use client";

import * as React from "react";
import { toast } from "sonner";
import { AlertCircle, CheckCircle2, Info, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion } from "@/components/ui/accordion";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { inputClassName } from "@/components/forms/form-primitives";
import { TechStackTabs } from "@/components/sections/tech-stack-tabs";

const sampleFaqs = [
  {
    question: "How does the plus/minus morph accordion feel?",
    answer:
      "It animates height cleanly on GPU-friendly transforms and switches automatically between dark and light surface tokens.",
  },
  {
    question: "Is reduced motion respected?",
    answer:
      "Yes — all floating loops, shine sweeps, and spotlight highlights respect prefers-reduced-motion globally.",
  },
];

export function DesignSystemDemos() {
  const [loading, setLoading] = React.useState(false);

  return (
    <div className="space-y-14">
      {/* Buttons */}
      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-bold text-foreground">Buttons &amp; States</h2>
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface-1 p-6">
          <Button variant="accent">Primary CTA (Shine)</Button>
          <Button variant="primary">Brand Blue</Button>
          <Button variant="secondary">Secondary Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Text Link</Button>
          <Button
            variant="accent"
            loading={loading}
            onClick={() => {
              setLoading(true);
              setTimeout(() => setLoading(false), 1400);
            }}
          >
            {loading ? "Saving..." : "Test Loading State"}
          </Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>
      </section>

      {/* Toasts */}
      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-bold text-foreground">Toasts (Sonner)</h2>
        <div className="flex flex-wrap gap-3 rounded-2xl border border-border bg-surface-1 p-6">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => toast.success("Enquiry delivered — reply within 24 hours.")}
          >
            <CheckCircle2 className="h-4 w-4 text-success" />
            Success Toast
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => toast.error("Could not send enquiry. Check required fields.")}
          >
            <AlertCircle className="h-4 w-4 text-danger" />
            Error Toast
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => toast.info("Dark mode is the default studio impression.")}
          >
            <Info className="h-4 w-4 text-info" />
            Info Toast
          </Button>
        </div>
      </section>

      {/* Inputs & Validation */}
      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-bold text-foreground">Inputs &amp; Validation</h2>
        <div className="grid gap-5 rounded-2xl border border-border bg-surface-1 p-6 md:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="ds-input" className="text-sm font-medium text-foreground">
              Default Input
            </label>
            <input
              id="ds-input"
              className={inputClassName}
              placeholder="founder@company.com"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="ds-input-err" className="text-sm font-medium text-foreground">
              Error State (Icon + Text, never color only)
            </label>
            <input
              id="ds-input-err"
              className={`${inputClassName} border-danger focus:border-danger focus:ring-danger/20`}
              defaultValue="invalid-email"
              aria-invalid="true"
            />
            <p className="flex items-center gap-1.5 text-xs font-medium text-danger">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Please enter a valid email address.
            </p>
          </div>
        </div>
      </section>

      {/* Spotlight Card */}
      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Spotlight Card (move cursor on desktop)
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          <SpotlightCard className="p-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
              <Sparkles className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-foreground">
              Surface 1 + Radial Spotlight
            </h3>
            <p className="mt-2 text-sm text-foreground-muted">
              Uses crisp 1px borders and subtle radial lighting in dark mode; soft layered shadow
              in light mode.
            </p>
          </SpotlightCard>
          <SpotlightCard className="p-6">
            <h3 className="font-heading text-lg font-bold text-foreground">Layered Surfaces</h3>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
              <div className="rounded-xl border border-border bg-surface-1 py-4 text-foreground-muted">
                surface-1
              </div>
              <div className="rounded-xl border border-border bg-surface-2 py-4 text-foreground-muted">
                surface-2
              </div>
              <div className="rounded-xl border border-border bg-surface-3 py-4 text-foreground">
                surface-3
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Tabs */}
      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-bold text-foreground">Animated Tabs</h2>
        <TechStackTabs />
      </section>

      {/* Accordion */}
      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Accordion (Plus / Minus Morph)
        </h2>
        <Accordion items={sampleFaqs} defaultOpenIndex={0} />
      </section>
    </div>
  );
}
