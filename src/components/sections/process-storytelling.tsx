"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  Compass,
  FileText,
  Palette,
  Rocket,
  Terminal,
} from "lucide-react";
import { processSteps } from "@/data/company";
import { studioEase } from "@/components/motion/variants";
import { cn } from "@/lib/utils";

const stepVisuals = [
  {
    icon: Compass,
    label: "Discovery Call & Alignment",
    artifact: "discovery-brief.md",
    items: [
      "Core problem & target users",
      "Must-have MVP scope vs. phase two",
      "Security, integrations & time-zone needs",
    ],
  },
  {
    icon: FileText,
    label: "Scope, Stack & Estimate",
    artifact: "roadmap-plan.json",
    items: [
      "Recommended architecture & database",
      "Transparent milestone cost breakdown",
      "Realistic week-by-week delivery schedule",
    ],
  },
  {
    icon: Palette,
    label: "Flows & Interactive UI",
    artifact: "design-system.fig",
    items: [
      "Clickable Figma wireframes & user journeys",
      "Light & dark theme design tokens",
      "Mobile-first responsive specs for approval",
    ],
  },
  {
    icon: Terminal,
    label: "Sprint Engineering & Demos",
    artifact: "pull-requests.ts",
    items: [
      "Clean, type-safe commits & peer reviews",
      "Live staging URLs every sprint",
      "Automated typecheck, lint & smoke checks",
    ],
  },
  {
    icon: Rocket,
    label: "Launch, Docs & Ongoing Care",
    artifact: "handover-runbook.md",
    items: [
      "Production deploy, SSL & monitoring setup",
      "100% repository & cloud account ownership",
      "Bug-fix window & optional support retainer",
    ],
  },
];

export function ProcessStorytelling() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const current = processSteps[activeIdx];
  const visual = stepVisuals[activeIdx];
  const VisualIcon = visual.icon;

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      {/* Steps column */}
      <div className="lg:col-span-6 space-y-3">
        {processSteps.map((step, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={step.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "w-full rounded-2xl border p-5 text-left transition-all cursor-pointer",
                isActive
                  ? "border-brand-blue/45 bg-surface-2 shadow-soft"
                  : "border-border bg-surface-1 hover:border-border-strong hover:bg-surface-2/60"
              )}
            >
              <div className="flex items-start gap-4">
                <span
                  className={cn(
                    "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors",
                    isActive
                      ? "bg-accent text-accent-foreground"
                      : "bg-surface-3 text-foreground-muted"
                  )}
                >
                  {step.step}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Sticky preview panel */}
      <div className="lg:col-span-6 lg:sticky lg:top-24">
        <div className="relative overflow-hidden rounded-3xl border border-border-strong bg-surface-1 p-7 shadow-card sm:p-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-brand-blue-soft blur-3xl"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: studioEase }}
              className="relative"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border-strong bg-brand-blue-soft text-brand-blue">
                  <VisualIcon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="rounded-lg border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-foreground-muted">
                  {visual.artifact}
                </span>
              </div>

              <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-widest text-brand-orange">
                Step {current.step} of 05
              </p>
              <h3 className="mt-1.5 font-heading text-2xl font-extrabold text-foreground">
                {visual.label}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-foreground-muted">
                {current.description}
              </p>

              <ul className="mt-6 space-y-3 border-t border-border pt-6">
                {visual.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Progress dots */}
              <div className="mt-8 flex gap-1.5" aria-hidden="true">
                {processSteps.map((s, idx) => (
                  <span
                    key={s.step}
                    className={cn(
                      "h-1.5 flex-1 rounded-full transition-colors duration-300",
                      idx <= activeIdx ? "bg-brand-blue" : "bg-surface-3"
                    )}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
