import Link from "next/link";
import { ArrowRight, Building2, Layers, ShieldCheck } from "lucide-react";
import { industriesServed, practiceDivisions } from "@/data/company";
import { projects } from "@/data/projects";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Card } from "@/components/ui/card";
import { JsonLd } from "@/components/ui/json-ld";
import { ProjectsGrid } from "@/components/sections/projects-grid";
import { CtaBanner } from "@/components/sections/cta-banner";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Work & Case Studies",
  description:
    "Explore how CodeNestTech delivers software, SaaS platforms, mobile apps, commerce stores, and AI automation across industries.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />

      {/* Executive Enterprise Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface-1 hero-glow">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_80%)]"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-noise" aria-hidden="true" />

        <Container className="relative py-16 sm:py-22 lg:py-24">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Work", href: "/work" },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
                Client Work &amp; Case Studies
              </p>
              <h1 className="mt-4 font-heading text-fluid-hero font-extrabold text-foreground">
                Engineering work built for{" "}
                <span className="bg-gradient-to-r from-[#1E3A8A] via-blue-600 to-[#EA580C] bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-[#FB923C]">
                  real-world scale.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
                Explore reference architectures and delivery engagements spanning custom SaaS, web
                platforms, mobile operations, e-commerce storefronts, and practical AI automation.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact#book"
                  className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
                >
                  Start a similar project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
                >
                  Explore capabilities
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 gap-3 lg:grid-cols-1">
              {[
                { Icon: Layers, label: "Case Studies", value: `${projects.length} Reference Builds` },
                { Icon: Building2, label: "Industries", value: `${industriesServed.length} Verticals` },
                { Icon: ShieldCheck, label: "Delivery", value: `${practiceDivisions.length} Core Practices` },
              ].map(({ Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3.5 rounded-2xl border border-border-strong bg-background/80 p-4 backdrop-blur-md"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-foreground-subtle">
                      {label}
                    </p>
                    <p className="truncate font-heading text-sm font-bold text-foreground">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Filterable Case Studies Grid */}
      <Section>
        <Container>
          <ProjectsGrid />

          <p className="mt-10 rounded-xl border border-border bg-surface-1 px-4 py-3 text-xs text-foreground-subtle">
            <strong className="font-semibold text-foreground-muted">Data note:</strong> These
            entries are structured template case studies sourced from{" "}
            <code className="font-mono text-[11px]">src/data/projects.ts</code>. Replace client
            names, screenshots, and outcome metrics with approved client projects prior to launch.
          </p>
        </Container>
      </Section>

      {/* Industries strip */}
      <div className="section-hairline" aria-hidden="true" />
      <Section subtle>
        <Container>
          <SectionHeading
            eyebrow="Industries served"
            title="Cross-industry delivery experience"
            description="We bring disciplined software architecture to both high-growth startups and established businesses across core digital sectors."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industriesServed.map((ind) => (
              <Card key={ind.name} hover className="p-6">
                <h3 className="font-heading text-lg font-bold text-foreground">{ind.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                  {ind.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Ready to build your next platform or product?"
        description="Book a free 30-minute scoping session directly with our engineering leads to discuss architecture, timeline, and delivery options."
      />
    </>
  );
}
