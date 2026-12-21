import Link from "next/link";
import { ArrowRight, Briefcase, Clock, MapPin } from "lucide-react";
import { careerRoles, hiringProcessSteps } from "@/data/careers";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { JsonLd } from "@/components/ui/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Careers",
  description:
    "Join CodeNestTech. Explore open remote roles for full-stack developers, frontend engineers, interns, and content/SEO specialists in India.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ])}
      />

      <Section className="hero-glow border-b border-border/60 py-14 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Careers", href: "/careers" },
            ]}
          />
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Careers at CodeNestTech"
            title="Build real software, learn fast, and grow with respectful teammates"
            description="We hire curious, dependable people who care about clean work and clear communication — whether you're a fresher, intern, or experienced specialist."
          />
        </Container>
      </Section>

      {/* Open roles */}
      <Section>
        <Container>
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Open positions</h2>
          <div className="space-y-4">
            {careerRoles.map((role) => (
              <Link key={role.slug} href={`/careers/${role.slug}`} className="group block">
                <Card
                  hover
                  className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <Badge variant="default">{role.department}</Badge>
                      <Badge variant="neutral">{role.experience}</Badge>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-foreground group-hover:text-brand-blue">
                      {role.title}
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm text-foreground-muted">{role.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-foreground-subtle">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {role.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {role.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        {role.department}
                      </span>
                    </div>
                  </div>
                  <span
                    className={cn(
                      buttonVariants({ variant: "secondary", size: "md" }),
                      "shrink-0 group-hover:bg-[#1E3A8A] group-hover:text-white group-hover:border-[#1E3A8A]"
                    )}
                  >
                    View role
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Hiring process */}
      <Section subtle>
        <Container>
          <SectionHeading
            eyebrow="Hiring process"
            title="Four clear steps — no endless rounds"
            description="We value your time and keep our hiring honest, focused, and fast."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hiringProcessSteps.map((step) => (
              <Card key={step.step}>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E3A8A] font-mono text-xs font-bold text-white">
                  {step.step}
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm text-foreground-muted">{step.description}</p>
              </Card>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-foreground-muted">
            Looking for freelance/contract projects instead?{" "}
            <Link href="/freelancers" className="font-semibold text-brand-blue hover:underline">
              Apply to our Freelancer Network →
            </Link>
          </p>
        </Container>
      </Section>
    </>
  );
}
