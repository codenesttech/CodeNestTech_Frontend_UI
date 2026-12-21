"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { techStackCategories } from "@/data/company";
import { cn } from "@/lib/utils";

export function TechStackTabs() {
  const [activeId, setActiveId] = React.useState(techStackCategories[0].id);
  const current =
    techStackCategories.find((cat) => cat.id === activeId) ?? techStackCategories[0];

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Technology categories"
        className="mx-auto flex w-fit flex-wrap justify-center gap-1 rounded-2xl border border-border bg-surface-1 p-1.5"
      >
        {techStackCategories.map((category) => {
          const isActive = category.id === activeId;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(category.id)}
              className={cn(
                "relative rounded-xl px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
                isActive ? "text-foreground" : "text-foreground-muted hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="tech-tab-underline"
                  className="absolute inset-0 rounded-xl border border-border-strong bg-surface-2 shadow-soft"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{category.label}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
      >
        {current.items.map((tech) => (
          <div
            key={tech}
            className="flex items-center justify-center rounded-2xl border border-border bg-surface-1 px-4 py-5 text-center font-heading text-sm font-semibold text-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:border-brand-blue/40 hover:text-brand-blue"
          >
            {tech}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
