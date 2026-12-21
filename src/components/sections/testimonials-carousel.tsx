"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { placeholderTestimonials } from "@/data/company";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function TestimonialsCarousel() {
  const [index, setIndex] = React.useState(0);
  const total = placeholderTestimonials.length;
  const current = placeholderTestimonials[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex justify-center">
        <Badge variant="accent">Placeholder feedback slots — replace with verified reviews</Badge>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-7 shadow-soft sm:p-10">
        <Quote className="h-9 w-9 text-[#F97316]/35" aria-hidden="true" />

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.25 }}
            className="mt-4"
          >
            <blockquote className="font-heading text-lg font-medium leading-relaxed text-foreground sm:text-xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <div>
                <p className="font-heading text-sm font-bold text-foreground">{current.author}</p>
                <p className="text-xs text-foreground-subtle">
                  {current.role} · {current.location}
                </p>
              </div>
              <Badge variant="default">{current.engagement}</Badge>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2" role="tablist" aria-label="Testimonial slides">
            {placeholderTestimonials.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === index}
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => setIndex(idx)}
                className={cn(
                  "h-2 rounded-full transition-all cursor-pointer",
                  idx === index ? "w-7 bg-[#1E3A8A] dark:bg-blue-400" : "w-2 bg-border-strong"
                )}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-background text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
