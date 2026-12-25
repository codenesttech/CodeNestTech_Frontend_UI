import { cn } from "@/lib/utils";

/**
 * Dual-theme CodeNestTech logo mark ("From Nest to Code" motif)
 * Swapped via CSS classes so there is zero flicker between Dark and Light modes.
 */
export function BrandLogo({
  showTagline = false,
  size = "md",
  className,
}: {
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const iconBox =
    size === "lg" ? "h-11 w-11" : size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const wordSize =
    size === "lg" ? "text-xl" : size === "sm" ? "text-base" : "text-lg";

  return (
    <div className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      {/* Light mode mark */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={cn(iconBox, "rounded-xl dark:hidden shrink-0")}
      >
        <rect width="64" height="64" rx="16" fill="#1E3A8A" />
        {/* Nest arc */}
        <path
          d="M15 38C22 48 42 48 49 38"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Code brackets */}
        <path
          d="M24 20L15 30L24 40"
          stroke="#FFFFFF"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 20L49 30L40 40"
          stroke="#FFFFFF"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Glowing idea node */}
        <circle cx="32" cy="27" r="4.5" fill="#FF8A3D" />
      </svg>

      {/* Dark mode mark */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={cn(iconBox, "hidden rounded-xl dark:block shrink-0")}
      >
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="15"
          fill="#131C35"
          stroke="rgba(76,141,255,0.45)"
          strokeWidth="2"
        />
        <path
          d="M15 38C22 48 42 48 49 38"
          stroke="rgba(76,141,255,0.55)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M24 20L15 30L24 40"
          stroke="#E8ECF7"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 20L49 30L40 40"
          stroke="#E8ECF7"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="27" r="4.5" fill="#FF8A3D" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            wordSize,
            "font-heading font-extrabold tracking-tight text-foreground"
          )}
        >
          CodeNest
          <span className="text-[#C2410C] dark:text-[#FF8A3D]">Tech</span>
        </span>
        {showTagline && (
          <span className="mt-0.5 hidden text-[10px] font-medium tracking-wide text-foreground-subtle sm:block">
            Where ideas grow into software
          </span>
        )}
      </div>
    </div>
  );
}
