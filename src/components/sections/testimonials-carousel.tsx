"use client";

import { CheckCircle2, Code2, ShieldCheck, Users } from "lucide-react";
import { deliveryStandards } from "@/data/company";
import { Badge } from "@/components/ui/badge";

const standardIcons = [Users, Code2, ShieldCheck] as const;

export function TestimonialsCarousel() {
  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-3">
        {deliveryStandards.map((item, idx) => {
          const Icon = standardIcons[idx % standardIcons.length];
          return (
            <article
              key={item.id}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-elevated p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-border-strong hover:shadow-card sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#1E3A8A] via-blue-500 to-[#EA580C] opacity-85"
              />

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <Badge variant="default">{item.engagement}</Badge>
              </div>

              <h3 className="mt-5 font-heading text-lg font-bold tracking-tight text-foreground">
                {item.author}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-foreground-muted">
                {item.quote}
              </p>

              <div className="mt-6 flex items-center justify-between gap-2 border-t border-border pt-4 text-xs text-foreground-subtle">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground-muted">
                  <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                  {item.role}
                </span>
                <span className="shrink-0 font-mono text-[10.5px]">{item.location}</span>
              </div>
            </article>
          );
        })}
      </div>

      <p className="text-center text-xs text-foreground-subtle">
        We publish client testimonials only with verified project permission — no fabricated reviews or borrowed logos.
      </p>
    </div>
  );
}
