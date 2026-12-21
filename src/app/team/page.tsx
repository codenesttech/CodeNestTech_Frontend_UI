import Link from "next/link";
import { ArrowRight, MapPin, MessageSquare, ShieldCheck, Users } from "lucide-react";
import { teamStructure } from "@/data/company";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { JsonLd } from "@/components/ui/json-ld";
import { CtaBanner } from "@/components/sections/cta-banner";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Our Team",
  description:
    "Meet how the CodeNestTech engineering team is structured — direct founder & lead developer involvement, specialist engineers, client desk, and operations.",
  path: "/team",
});

export default function TeamPage() {
  const { founder, projectRoles, openSeats } = teamStructure;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Team", path: "/team" },
        ])}
      />

      <Section className="hero-glow border-b border-border/60 py-14 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Team", href: "/team" },
            ]}
          />
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="People & structure"
            title="You work directly with the people building your software"
            description="No bloated hierarchy, no endless hand-offs. Every CodeNestTech engagement stays lean, accountable, and anchored by an experienced technical lead."
          />
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact#book"
              className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
            >
              Talk to our team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/careers"
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
            >
              View open roles
            </Link>
          </div>
        </Container>
      </Section>

      {/* Founder Profile Placeholder Card */}
      <Section>
        <Container>
          <div className="mb-4">
            <Badge variant="accent">Placeholder profile — replace with real photo and bio</Badge>
          </div>
          <Card className="grid items-center gap-8 p-7 sm:p-10 md:grid-cols-12">
            <div className="md:col-span-4 flex justify-center">
              <div className="flex h-48 w-48 items-center justify-center rounded-3xl bg-gradient-to-br from-[#1E3A8A] to-blue-600 font-heading text-5xl font-extrabold text-white shadow-glow">
                {founder.photoPlaceholder}
              </div>
            </div>
            <div className="md:col-span-8">
              <Badge variant="default" className="mb-3">
                Leadership
              </Badge>
              <h2 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                {founder.name}
              </h2>
              <p className="mt-1 text-base font-medium text-brand-blue">{founder.role}</p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-foreground-subtle">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {founder.location}
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-foreground-muted sm:text-base">
                {founder.bio}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {founder.focus.map((item) => (
                  <Badge key={item} variant="neutral">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        </Container>
      </Section>

      {/* Roles on every project */}
      <Section subtle>
        <Container>
          <SectionHeading
            eyebrow="Project pods"
            title="The roles behind every CodeNestTech project"
            description="Depending on scope, a single lead may wear two hats on a small website, or we assemble a complete pod for SaaS and mobile builds."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projectRoles.map((role, idx) => {
              const Icons = [ShieldCheck, Users, MessageSquare, Users];
              const Icon = Icons[idx % Icons.length];
              return (
                <Card key={role.role} className="p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <Badge variant="neutral">{role.badge}</Badge>
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
                    {role.role}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {role.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* How the team works + open seats */}
      <Section>
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <SectionHeading
              align="left"
              eyebrow="How we collaborate"
              title="Async-first clarity with live overlap when it matters"
              description="We combine our core engineers with vetted remote specialists so you get focused senior attention without paying for agency overhead."
            />
            <ul className="space-y-3 pt-2 text-sm text-foreground-muted">
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
                Direct Slack, WhatsApp, or email channel with the people writing code.
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
                Weekly demo updates with clickable staging environments.
              </li>
              <li className="flex gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
                Pull-request reviews, documentation, and clean repository handover.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <Card className="p-6 sm:p-7">
              <h2 className="font-heading text-xl font-bold text-foreground">Open seats</h2>
              <p className="mt-1 text-sm text-foreground-muted">
                Growing with builders who care about clean code and honest communication.
              </p>
              <div className="mt-5 divide-y divide-border">
                {openSeats.map((seat) => (
                  <Link
                    key={seat.href}
                    href={seat.href}
                    className="group flex items-center justify-between py-3.5 transition-colors hover:text-brand-blue"
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground group-hover:text-brand-blue">
                        {seat.role}
                      </p>
                      <p className="text-xs text-foreground-subtle">{seat.mode}</p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-foreground-subtle transition-transform group-hover:translate-x-1 group-hover:text-brand-blue"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
              <div className="mt-5 border-t border-border pt-4 text-xs text-foreground-muted">
                Prefer freelance collaboration?{" "}
                <Link href="/freelancers" className="font-semibold text-brand-blue hover:underline">
                  Join our partner network →
                </Link>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
