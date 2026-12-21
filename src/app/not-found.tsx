import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <Section className="flex min-h-[65vh] items-center">
      <Container className="text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-blue-soft text-brand-blue">
          <Compass className="h-8 w-8" aria-hidden="true" />
        </div>
        <p className="font-mono text-sm font-semibold text-[#F97316]">Error 404</p>
        <h1 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-foreground-muted">
          The page you are looking for may have moved, been renamed, or doesn&apos;t exist yet.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={cn(buttonVariants({ variant: "primary", size: "lg" }))}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/services"
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
          >
            Browse services
          </Link>
        </div>
      </Container>
    </Section>
  );
}
