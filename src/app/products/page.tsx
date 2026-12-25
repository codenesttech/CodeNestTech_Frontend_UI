import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { PRODUCT_FEATURES, SOLUTIONS_LIST } from "@/data/phase1";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { CtaBanner } from "@/components/sections/cta-banner";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Products & Digital Solutions",
  description:
    "Explore the digital products and platforms CodeNestTech builds: SaaS, ERP, CRM, HRMS, e-commerce, marketplaces, LMS, AI agents, FinTech, healthcare, and custom enterprise software.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />

      {/* Hero */}
      <Section className="hero-glow border-b border-border/60 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16">
        <Container>
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Solutions & Platforms"
            title="End-to-end digital products built for real teams"
            description="From custom SaaS and internal ERP/CRM suites to AI-powered assistants and customer portals — we architect, design, build, and launch complete platforms tailored to your workflows."
          />
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/quote"
              className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
            >
              Start Your Product
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/work"
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
            >
              View Case Studies
            </Link>
          </div>
        </Container>
      </Section>

      {/* Solutions Grid */}
      <Section id="solutions">
        <Container>
          <SectionHeading
            eyebrow="What We Build"
            title="Custom software tailored to your industry"
            description="Every platform is engineered with clean architecture, strong security, and 100% client IP ownership."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS_LIST.map((solution) => (
              <div
                key={solution}
                className="group rounded-2xl border border-border bg-surface-elevated p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-brand-blue/45"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
                  <Layers className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-heading text-lg font-bold text-foreground">
                  {solution}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                  Custom-designed, scalable {solution.toLowerCase()} built with modern web, mobile,
                  API, and cloud technologies.
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Core Product Features */}
      <Section className="border-t border-border/60 bg-surface-1">
        <Container>
          <SectionHeading
            eyebrow="Production Features"
            title="Built-in capabilities ready from day one"
            description="Every product we ship includes the essential systems modern businesses rely on."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_FEATURES.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-xl border border-border bg-surface-elevated p-4"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-bold text-foreground">{feature}</h3>
                  <p className="mt-0.5 text-xs text-foreground-muted">
                    Fully integrated, tested, and documented for your team.
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-4 py-2 text-xs font-semibold text-foreground-muted">
              <Sparkles className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
              All builds include weekly live staging demos &amp; full repository handoff
            </span>
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Have a product idea ready to ship?"
        description="Share your goals and we'll map out architecture, milestones, timeline, and a clear quote within 24 hours."
        primaryLabel="Get a Project Quote"
        secondaryLabel="Book a free call"
        secondaryHref="/contact#book"
      />
    </>
  );
}
