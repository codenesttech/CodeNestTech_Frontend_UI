import { cn } from "@/lib/utils";

/**
 * Dual-theme CodeNestTech logo mark using CSS theme swapping
 * so there is zero flicker on load in both dark and light modes.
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
        <rect width="64" height="64" rx="15" fill="#1E3A8A" />
        <path
          d="M24 19L13 32L24 45"
          stroke="#FFFFFF"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 19L51 32L40 45"
          stroke="#FFFFFF"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M35.5 16L28.5 48"
          stroke="#FB923C"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <circle cx="48" cy="16" r="4" fill="#FB923C" />
      </svg>

      {/* Dark mode mark (brighter ring & surface contrast) */}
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
          rx="14"
          fill="#151D35"
          stroke="rgba(96,165,250,0.45)"
          strokeWidth="2"
        />
        <path
          d="M24 19L13 32L24 45"
          stroke="#E6EAF5"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 19L51 32L40 45"
          stroke="#E6EAF5"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M35.5 16L28.5 48"
          stroke="#FB923C"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <circle cx="48" cy="16" r="4" fill="#3B82F6" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            wordSize,
            "font-heading font-extrabold tracking-tight text-foreground"
          )}
        >
          CodeNest
          <span className="text-[#C2410C] dark:text-[#FB923C]">Tech</span>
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
