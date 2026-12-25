"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { PROCESS_STAGES } from "@/data/phase1";
import { cn } from "@/lib/utils";

export function DeliveryTimeline() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const current = PROCESS_STAGES[activeIdx];

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      {/* 8-Stage Interactive Selector */}
      <div className="lg:col-span-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {PROCESS_STAGES.map((stage, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "flex items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer",
                active
                  ? "border-blue-500/60 bg-gradient-to-br from-blue-600/10 via-violet-500/5 to-transparent shadow-soft dark:border-blue-400/50 dark:bg-blue-500/10"
                  : "border-border bg-surface-elevated hover:border-border-strong"
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold",
                  active
                    ? "bg-gradient-to-br from-[#1E3A8A] to-violet-600 text-white shadow-sm"
                    : "bg-surface-2 text-foreground-muted"
                )}
              >
                {stage.step}
              </span>
              <span className="min-w-0">
                <span className="block font-heading text-sm font-bold text-foreground">
                  {stage.title}
                </span>
                <span className="mt-0.5 line-clamp-1 block text-[11.5px] text-foreground-subtle">
                  {stage.summary}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Stage Detail Card: What the client gets */}
      <div className="lg:col-span-5">
        <div className="rounded-3xl border border-border-strong bg-surface-elevated p-6 shadow-card sm:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <span className="inline-flex items-center rounded-full bg-brand-blue-soft px-3 py-1 font-mono text-[11px] font-bold text-brand-blue">
                Stage {current.step} of {PROCESS_STAGES.length}
              </span>

              <h3 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-foreground">
                {current.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-foreground-muted">
                {current.summary}
              </p>

              <div className="mt-6 border-t border-border pt-5">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-foreground-subtle">
                  What you get at this stage
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {current.clientGets.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
