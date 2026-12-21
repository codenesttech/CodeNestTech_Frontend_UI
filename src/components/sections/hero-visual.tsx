"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  CheckCircle2,
  Cloud,
  GitBranch,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { studioEase } from "@/components/motion/variants";

const codeLines = [
  { num: "01", text: "import { createStudio } from '@codenesttech/core';", cls: "text-[#1E3A8A] dark:text-blue-300" },
  { num: "02", text: "", cls: "" },
  { num: "03", text: "export const project = createStudio({", cls: "text-foreground" },
  { num: "04", text: "  stack: ['Next.js', 'TypeScript', 'Flutter'],", cls: "text-emerald-700 dark:text-emerald-300" },
  { num: "05", text: "  ai: ['Chatbots', 'RAG', 'Workflows'],", cls: "text-[#C2410C] dark:text-[#FB923C]" },
  { num: "06", text: "  access: 'direct-to-engineers',", cls: "text-sky-700 dark:text-sky-300" },
  { num: "07", text: "  handover: { ownership: '100%', docs: true },", cls: "text-emerald-700 dark:text-emerald-300" },
  { num: "08", text: "});", cls: "text-foreground" },
];

export function HeroVisual() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-xl py-4">
      {/* Layered studio glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-[#1E3A8A]/18 via-blue-500/8 to-[#FB923C]/18 blur-3xl dark:from-blue-500/22 dark:to-orange-400/16"
      />

      {/* Main dual-theme editor window */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: studioEase }}
        className="relative overflow-hidden rounded-3xl border border-border-strong bg-surface-1/95 shadow-glow backdrop-blur-md"
      >
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-border bg-surface-2 px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-danger/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-success/75" />
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-foreground-muted">
            <Terminal className="h-3.5 w-3.5 text-brand-orange" aria-hidden="true" />
            architecture.config.ts
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" aria-hidden="true" />
            Live
          </span>
        </div>

        {/* Typed code surface */}
        <div className="p-5 font-mono text-xs leading-6 sm:text-[13px]">
          {codeLines.map((line, i) => (
            <motion.div
              key={line.num}
              initial={prefersReduced ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, delay: 0.06 + i * 0.045, ease: studioEase }}
              className="flex gap-4"
            >
              <span className="w-5 select-none text-right text-foreground-subtle/70">
                {line.num}
              </span>
              <span className={`whitespace-pre-wrap break-all sm:break-normal ${line.cls}`}>
                {line.text || "\u00A0"}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Pipeline footer */}
        <div className="grid grid-cols-3 divide-x divide-border border-t border-border bg-surface-2/80 text-center">
          <div className="px-2 py-3">
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-foreground">
              <GitBranch className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
              Reviewed PRs
            </div>
            <p className="mt-0.5 text-[10px] text-foreground-subtle">Type-safe &amp; clean</p>
          </div>
          <div className="px-2 py-3">
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-foreground">
              <Cloud className="h-3.5 w-3.5 text-brand-orange" aria-hidden="true" />
              CI/CD Preview
            </div>
            <p className="mt-0.5 text-[10px] text-foreground-subtle">Weekly demos</p>
          </div>
          <div className="px-2 py-3">
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-success" aria-hidden="true" />
              Full IP Rights
            </div>
            <p className="mt-0.5 text-[10px] text-foreground-subtle">Zero lock-in</p>
          </div>
        </div>
      </motion.div>

      {/* Floating deploy toast (top right) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.36, ease: studioEase }}
        className="mt-3 flex items-center gap-2.5 rounded-2xl border border-border-strong bg-surface-1/95 px-3.5 py-2.5 text-xs shadow-card backdrop-blur-xl sm:absolute sm:-right-4 sm:-top-5 sm:mt-0 animate-float-slow"
      >
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-success/15 text-success">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="font-semibold text-foreground">Staging deployed</p>
          <p className="text-[10px] text-foreground-subtle">Ready for client review</p>
        </div>
      </motion.div>

      {/* Floating compact dashboard widget (bottom left) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.44, ease: studioEase }}
        className="mt-3 rounded-2xl border border-border-strong bg-surface-1/95 p-3.5 shadow-card backdrop-blur-xl sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:w-60"
      >
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
            <Activity className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
            Delivery Sprint
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue-soft px-2 py-0.5 text-[10px] font-semibold text-brand-blue">
            <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
            Active
          </span>
        </div>
        <div className="mt-2.5 flex items-end gap-1.5 h-9" aria-hidden="true">
          {[42, 65, 55, 82, 74, 96, 88].map((height, idx) => (
            <span
              key={idx}
              style={{ height: `${height}%` }}
              className={
                idx === 5
                  ? "flex-1 rounded-sm bg-accent"
                  : "flex-1 rounded-sm bg-brand-blue/35 dark:bg-blue-500/45"
              }
            />
          ))}
        </div>
        <p className="mt-2 text-[10px] text-foreground-subtle">
          Discover → Plan → Design → Build → Launch
        </p>
      </motion.div>
    </div>
  );
}
