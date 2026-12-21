"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Cursor-following soft radial spotlight card.
 * Automatically disabled on touch devices and when prefers-reduced-motion is active.
 */
export function SpotlightCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);

  function handleMove(event: React.MouseEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos(null)}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border bg-surface-1 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-card",
        className
      )}
    >
      {pos && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, var(--spotlight-color), transparent 65%)`,
          }}
        />
      )}
      <div className="relative h-full">{children}</div>
    </div>
  );
}
