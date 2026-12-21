import Link from "next/link";
import { ArrowRight, Check, Clock, Globe2, Shield } from "lucide-react";
import { engagementModels, hireRoles, hireSteps } from "@/data/company";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { JsonLd } from "@/components/ui/json-ld";
import { HireDeveloperForm } from "@/components/forms/hire-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Hire Dedicated Developers",
  description:
    "Hire vetted full-stack, frontend, backend, mobile, UI/UX, DevOps, QA, and AI developers from India on hourly, monthly dedicated, or fixed-project models.",
  path: "/hire",
});

export default function HirePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Hire Developers", path: "/hire" },
        ])}
      />

      <Section className="hero-glow border-b border-border/60 py-14 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Hire Developers", href: "/hire" },
            ]}
          />
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Staff augmentation & pods"
            title="Hire dependable developers who plug straight into your workflow"
            description="Skip slow recruiting cycles. Work with core engineers and vetted specialists in Slack, GitHub, and Jira on flexible hourly, monthly, or fixed-price terms."
          />
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#request"
              className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
            >
              Request developers
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact#book"
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
            >
              Book a free call
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-foreground-muted">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-brand-blue" />
              Shortlist target: within 48 hours
            </span>
            <span className="inline-flex items-center gap-2">
              <Globe2 className="h-4 w-4 text-brand-blue" />
              {siteConfig.contact.timezoneOverlap}
            </span>
            <span className="inline-flex items-center gap-2">
              <Shield className="h-4 w-4 text-brand-blue" />
              NDA &amp; full IP ownership
            </span>
          </div>
        </Container>
      </Section>

      {/* Models */}
      <Section id="models">
        <Container>
          <SectionHeading
            eyebrow="Engagement models"
            title="Three transparent ways to work with our engineers"
            description="Pick the structure that fits your roadmap — rates shown below are clearly marked placeholders to update with your final pricing."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {engagementModels.map((model) => (
              <Card
                key={model.id}
                className={cn(
                  "relative flex h-full flex-col",
                  model.featured && "border-[#1E3A8A] ring-1 ring-[#1E3A8A]/25 shadow-card"
                )}
              >
                {model.featured && (
                  <Badge variant="accent" className="absolute -top-3 right-6">
                    Popular for startups
                  </Badge>
                )}
                <p className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  {model.billing}
                </p>
                <h2 className="mt-2 font-heading text-xl font-bold text-foreground">{model.name}</h2>
                <p className="mt-1.5 text-sm text-foreground-muted">{model.bestFor}</p>
                <p className="mt-4 rounded-xl border border-border bg-background-subtle px-3 py-2 font-mono text-xs text-foreground-subtle">
                  {model.ratePlaceholder}
                </p>
                <ul className="mt-5 flex-1 space-y-2.5 text-sm text-foreground-muted">
                  {model.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Roles */}
      <Section subtle id="roles">
        <Container>
          <SectionHeading
            eyebrow="Available talent"
            title="Roles you can hire through CodeNestTech"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hireRoles.map((role) => (
              <Card key={role.title} hover className="flex flex-col">
                <h3 className="font-heading text-base font-bold text-foreground">{role.title}</h3>
                <p className="mt-2 flex-1 text-sm text-foreground-muted">{role.description}</p>
                <p className="mt-4 border-t border-border pt-3 font-mono text-[11px] text-brand-blue">
                  {role.stack}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Steps + Request Form */}
      <Section id="request">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="How hiring works"
                title="From brief to kickoff in 4 straightforward steps"
                description="You interview directly with the engineers you'll collaborate with every day — no blind assignments."
              />
              <div className="mt-8 space-y-4">
                {hireSteps.map((s) => (
                  <div key={s.step} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1E3A8A] font-mono text-xs font-bold text-white">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-foreground">{s.title}</h3>
                      <p className="mt-1 text-sm text-foreground-muted">{s.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <Card className="p-6 sm:p-8 shadow-card">
                <h2 className="font-heading text-2xl font-bold text-foreground">
                  Request developers
                </h2>
                <p className="mb-6 mt-1 text-sm text-foreground-muted">
                  Share your role, count, budget range, and stack — we&apos;ll reply with matching
                  availability.
                </p>
                <HireDeveloperForm />
              </Card>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
