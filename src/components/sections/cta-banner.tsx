import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CtaBannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBanner({
  title = "Have a software idea? Let's map out the cleanest way to build it.",
  description = "Book a free, no-pressure 30-minute call directly with our engineering team. You'll walk away with honest scope advice, realistic timelines, and next steps.",
  primaryLabel = "Book a free call",
  primaryHref = "/contact#book",
  secondaryLabel = "Explore services",
  secondaryHref = "/services",
}: CtaBannerProps) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f1f4d] via-[#1E3A8A] to-[#172554] px-6 py-12 text-white shadow-glow sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="absolute inset-0 bg-grid-pattern opacity-15" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#F97316]/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-orange-200 backdrop-blur">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Free 30-minute discovery call
            </span>
            <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-blue-100/90 sm:text-base">
              {description}
            </p>
          </div>

          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Link
              href={primaryHref}
              className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={secondaryHref}
              className={cn(buttonVariants({ variant: "outlineLight", size: "lg" }))}
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
