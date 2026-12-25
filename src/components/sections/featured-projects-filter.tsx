"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_DEMO_PROJECTS } from "@/data/phase1";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "SaaS", "Web App", "AI & Automation", "E-Commerce"] as const;

export function FeaturedProjectsFilter() {
  const [selected, setSelected] = React.useState<(typeof CATEGORIES)[number]>("All");

  const visible =
    selected === "All"
      ? FEATURED_DEMO_PROJECTS
      : FEATURED_DEMO_PROJECTS.filter((p) => p.category === selected);

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer",
                active
                  ? "bg-gradient-to-r from-[#1E3A8A] via-blue-600 to-violet-600 text-white shadow-sm"
                  : "border border-border bg-surface-elevated text-foreground-muted hover:border-border-strong hover:text-foreground"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Project Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {visible.map((project) => (
          <article
            key={project.slug}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-border-strong hover:shadow-card"
          >
            {/* Honest Visual Header Banner */}
            <div
              className={cn(
                "relative flex h-40 flex-col justify-between bg-gradient-to-br p-5 text-white",
                project.gradient
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full border border-white/25 bg-black/25 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider backdrop-blur-sm">
                  {project.label}
                </span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10.5px] font-semibold">
                  {project.category}
                </span>
              </div>
              <div>
                <h3 className="font-heading text-lg font-extrabold leading-snug sm:text-xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-[11.5px] text-white/80">
                  {project.contribution}
                </p>
              </div>
            </div>

            {/* Body */}
            <div className="flex flex-1 flex-col p-6">
              <p className="text-sm leading-relaxed text-foreground-muted">
                {project.summary}
              </p>

              {/* Features */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.features.map((feat) => (
                  <span
                    key={feat}
                    className="rounded-md bg-brand-blue-soft px-2 py-0.5 text-[11px] font-semibold text-brand-blue"
                  >
                    {feat}
                  </span>
                ))}
              </div>

              {/* Stack + Case Study Link */}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 mt-5">
                <span className="font-mono text-[11px] text-foreground-subtle">
                  {project.stack.join(" · ")}
                </span>
                <Link
                  href={project.href}
                  className="inline-flex items-center gap-1 text-xs font-bold text-brand-blue transition-colors hover:text-brand-orange"
                >
                  Case study
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
