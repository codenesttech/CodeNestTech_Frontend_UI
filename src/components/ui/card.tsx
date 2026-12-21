import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({
  className,
  hover = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { hover?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface-1 p-6 shadow-soft",
        hover &&
          "transition-all duration-250 hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-card",
        className
      )}
      {...props}
    />
  );
}
