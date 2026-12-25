import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function Container({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}

export function Section({
  className,
  subtle = false,
  ...props
}: React.HTMLAttributes<HTMLElement> & { subtle?: boolean }) {
  return (
    <section
      className={cn(
        "relative py-14 sm:py-16 lg:py-20",
        subtle && "bg-background-subtle border-y border-border/70",
        className
      )}
      {...props}
    />
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  as = "h2",
}: SectionHeadingProps) {
  const Heading = as;
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <Badge variant="default" className="mb-4">
          {eyebrow}
        </Badge>
      )}
      <Heading
        className={cn(
          "font-heading text-foreground",
          as === "h1"
            ? "text-fluid-hero font-extrabold"
            : "text-fluid-h2 font-bold"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-foreground-muted">
          {description}
        </p>
      )}
    </div>
  );
}
