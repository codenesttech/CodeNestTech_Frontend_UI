import { cn } from "@/lib/utils";

/**
 * Subtle recurring "From Nest to Code" divider motif:
 * soft rounded curves connecting glowing nodes into a code-like grid hairline.
 */
export function NestDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative flex w-full items-center justify-center overflow-hidden py-1", className)}
    >
      <div className="section-hairline" />
      <svg
        viewBox="0 0 180 28"
        fill="none"
        className="pointer-events-none absolute h-7 w-44 text-brand-blue"
      >
        <path
          d="M12 14C42 2 138 2 168 14"
          stroke="currentColor"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M28 14C56 24 124 24 152 14"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="90" cy="14" r="3" fill="var(--brand-orange)" />
        <circle cx="90" cy="14" r="7" stroke="var(--brand-orange)" strokeOpacity="0.28" />
        <circle cx="48" cy="14" r="1.8" fill="currentColor" fillOpacity="0.6" />
        <circle cx="132" cy="14" r="1.8" fill="currentColor" fillOpacity="0.6" />
      </svg>
    </div>
  );
}
