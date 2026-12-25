import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Clock,
  Globe2,
  HeartHandshake,
  Laptop,
  MapPin,
  Rocket,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { careerRoles, hiringProcessSteps } from "@/data/careers";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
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

      <Section className="hero-glow border-b border-border/60 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-16">
        <Container>
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Careers at CodeNestTech"
            title="Build real software, learn fast, and grow with respectful teammates"
            description="We hire curious, dependable people who care about clean work and clear communication — whether you're a fresher, intern, or experienced specialist."
          />
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge variant="default">{careerRoles.length} Open Roles</Badge>
            <Badge variant="neutral">Remote-First · India</Badge>
            <Badge variant="neutral">Direct Mentorship</Badge>
          </div>
        </Container>
      </Section>

      {/* Why Work With Us */}
      <Section subtle>
        <Container>
          <SectionHeading
            eyebrow="Life at CodeNestTech"
            title="A calm, high-trust environment built for makers"
            description="Everything we do is structured so you can focus on building great products and growing your skills."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Laptop,
                title: "Remote-First Flexibility",
                desc: "Work from where you focus best with structured async updates and sensible overlap hours.",
              },
              {
                icon: Rocket,
                title: "Real Production Impact",
                desc: "Ship web apps, mobile apps, APIs, and AI tools used by real startups and businesses.",
              },
              {
                icon: TrendingUp,
                title: "Fast Growth & Mentorship",
                desc: "Direct code reviews, architecture guidance, and clear milestones to level up your career.",
              },
              {
                icon: Sparkles,
                title: "Modern Engineering Stack",
                desc: "TypeScript, Next.js, Node.js, React Native, Python, PostgreSQL, Docker, and cloud tooling.",
              },
              {
                icon: HeartHandshake,
                title: "Respectful Team Culture",
                desc: "Transparent communication, realistic sprint planning, and zero unnecessary bureaucracy.",
              },
              {
                icon: Globe2,
                title: "Global Client Exposure",
                desc: "Collaborate on products serving audiences in India, US, UK, and international markets.",
              },
            ].map((perk) => {
              const Icon = perk.icon;
              return (
                <Card key={perk.title} className="p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold text-foreground">
                    {perk.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                    {perk.desc}
                  </p>
                </Card>
              );
            })}
          </div>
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
          <div className="mt-12 rounded-2xl border border-border-strong bg-background p-7 text-center shadow-soft sm:p-9">
            <h3 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
              Don&apos;t see a role that fits you?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-foreground-muted">
              We&apos;re always glad to meet strong developers, designers, and QA engineers. Send a
              short note with your work or join our freelance partner network.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className={cn(buttonVariants({ variant: "accent", size: "md" }))}
              >
                Send open application
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/freelancers"
                className={cn(buttonVariants({ variant: "secondary", size: "md" }))}
              >
                Join Freelancer Network
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
