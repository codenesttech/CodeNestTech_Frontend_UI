import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { Container, Section } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Thank You",
  description: "Your enquiry has been received by CodeNestTech.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <Section className="flex min-h-[65vh] items-center">
      <Container className="max-w-xl text-center">
        <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Thanks for reaching out!
        </h1>
        <p className="mt-4 text-base leading-relaxed text-foreground-muted">
          We&apos;ve received your message and an engineer from {siteConfig.name} will reply within
          one business day. If you also want to lock in a live call slot right away, feel free to
          pick a time below.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={siteConfig.contact.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
          >
            Book a 30-min slot
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link href="/" className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}>
            Back to Home
          </Link>
        </div>
      </Container>
    </Section>
  );
}
