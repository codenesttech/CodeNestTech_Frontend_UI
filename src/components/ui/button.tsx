import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        // Brand blue solid button (WCAG AA 5.17:1+ in dark, 10.36:1 in light)
        primary:
          "bg-primary text-primary-foreground shadow-sm hover:brightness-110",
        // Signature orange CTA with inner highlight + shine sweep (WCAG AA 8.37:1 dark, 5.18:1 light)
        accent:
          "btn-shine bg-accent text-accent-foreground hover:bg-brand-orange-hover",
        secondary:
          "bg-surface-1 text-foreground border border-border-strong hover:bg-surface-2 hover:border-foreground/25",
        ghost:
          "text-foreground-muted hover:text-foreground hover:bg-surface-2",
        outlineLight:
          "border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20",
        link: "text-brand-blue underline-offset-4 hover:underline p-0 h-auto min-h-0",
      },
      size: {
        sm: "min-h-9 h-9 px-3.5 text-xs",
        md: "min-h-11 h-11 px-5 text-sm",
        lg: "min-h-12 h-12 px-6 text-base",
        icon: "min-h-10 min-w-10 h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading = false, disabled, children, ...props }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
