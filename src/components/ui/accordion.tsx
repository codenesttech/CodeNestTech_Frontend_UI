"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface FaqEntry {
  question: string;
  answer: string;
}

export function Accordion({
  items,
  defaultOpenIndex = 0,
  className,
}: {
  items: FaqEntry[];
  defaultOpenIndex?: number | null;
  className?: string;
}) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(defaultOpenIndex);

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const triggerId = `faq-trigger-${idx}`;

        return (
          <div
            key={item.question}
            className={cn(
              "rounded-2xl border bg-surface-1 transition-colors",
              isOpen
                ? "border-brand-blue/40 shadow-soft"
                : "border-border hover:border-border-strong"
            )}
          >
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 cursor-pointer"
            >
              <span className="font-heading text-base font-semibold text-foreground sm:text-lg">
                {item.question}
              </span>
              {/* Plus / minus morph icon */}
              <span
                aria-hidden="true"
                className={cn(
                  "relative flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors",
                  isOpen
                    ? "border-brand-blue/40 bg-brand-blue-soft text-brand-blue"
                    : "border-border bg-surface-2 text-foreground-muted"
                )}
              >
                <span className="block h-[1.5px] w-3.5 rounded-full bg-current" />
                <span
                  className={cn(
                    "absolute block h-3.5 w-[1.5px] rounded-full bg-current transition-transform duration-200",
                    isOpen ? "rotate-90 scale-0" : "rotate-0 scale-100"
                  )}
                />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-sm leading-relaxed text-foreground-muted sm:px-6 sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
