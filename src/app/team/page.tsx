import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Code2,
  Database,
  GitPullRequest,
  Globe2,
  Layout,
  MapPin,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import { teamStructure } from "@/data/company";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { JsonLd } from "@/components/ui/json-ld";
import { CtaBanner } from "@/components/sections/cta-banner";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Our Team",
  description:
    "Meet how the CodeNestTech engineering team is structured — direct founder & lead developer involvement, core engineering pods, specialist developers, and operations.",
  path: "/team",
});

const POD_STYLES = [
  {
    icon: Layout,
    tone: "border-blue-200/80 bg-blue-50 text-blue-600 dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-sky-300",
  },
  {
    icon: Database,
    tone: "border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-300",
  },
  {
    icon: Smartphone,
    tone: "border-emerald-200/80 bg-emerald-50 text-emerald-600 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
  {
    icon: Cloud,
    tone: "border-orange-200/80 bg-orange-50 text-orange-600 dark:border-orange-400/25 dark:bg-orange-500/15 dark:text-orange-300",
  },
] as const;

export default function TeamPage() {
  const { founder, corePods, projectRoles, openSeats } = teamStructure;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Team", path: "/team" },
        ])}
      />

      {/* Team Hero */}
      <Section className="hero-glow border-b border-border/60 pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-10 lg:pb-16">
        <Container>
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="People & structure"
            title="You work directly with the builders shipping your product"
            description="No bloated account layers, no endless hand-offs. Every CodeNestTech engagement stays lean, transparent, and led directly by experienced engineers."
          />

          <div className="mt-6 flex flex-wrap gap-2">
            <Badge variant="default">Founder-Led Studio</Badge>
            <Badge variant="neutral">Direct Engineer Access</Badge>
            <Badge variant="neutral">India &amp; Global Overlap</Badge>
            <Badge variant="neutral">100% Client IP</Badge>
          </div>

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

      {/* Leadership Spotlight + Direct Access Snapshot */}
      <Section>
        <Container className="space-y-8">
          <Card className="overflow-hidden border-border-strong/70 bg-gradient-to-br from-background via-background to-surface-1 p-6 shadow-card sm:p-9">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              {/* Avatar & Identity */}
              <div className="flex flex-col items-center text-center lg:col-span-3">
                <div className="relative flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center rounded-3xl bg-gradient-to-br from-[#1E3A8A] via-blue-600 to-[#EA580C] font-heading text-4xl sm:text-5xl font-extrabold text-white shadow-glow">
                  {founder.photoPlaceholder}
                  <span className="absolute -bottom-2.5 inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-white px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 shadow-sm dark:border-emerald-400/30 dark:bg-[#0D1426] dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Active Lead
                  </span>
                </div>
              </div>

              {/* Bio & Focus Areas */}
              <div className="lg:col-span-5">
                <Badge variant="default" className="mb-2.5">
                  Founder &amp; Technical Lead
                </Badge>
                <h2 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                  {founder.name}
                </h2>
                <p className="mt-1 text-sm font-semibold text-brand-blue sm:text-base">
                  {founder.role}
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-foreground-subtle sm:text-sm">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  {founder.location}
                </p>
                <p className="mt-3.5 text-sm leading-relaxed text-foreground-muted">
                  {founder.bio}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {founder.focus.map((item) => (
                    <Badge key={item} variant="neutral">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Right Mini Snapshot Panel */}
              <div className="lg:col-span-4 rounded-2xl border border-border bg-background-subtle p-5">
                <p className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-brand-orange">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  How You Work With Us
                </p>
                <div className="mt-3.5 space-y-2.5 text-xs">
                  {[
                    { k: "Response SLA", v: "< 1 Business Day" },
                    { k: "Demo Cadence", v: "Weekly Staging URLs" },
                    { k: "Communication", v: "Slack · Meet · GitHub" },
                    { k: "IP Ownership", v: "100% Client Owned" },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="flex items-center justify-between border-b border-border/70 pb-2 last:border-b-0 last:pb-0"
                    >
                      <span className="text-foreground-subtle">{row.k}</span>
                      <span className="font-semibold text-foreground">{row.v}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href="/contact#book"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "sm" }),
                    "mt-4 w-full"
                  )}
                >
                  Schedule a 30-min call
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Card>

          {/* Engineering Rhythm Strip */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Code2,
                title: "Clean, Typed Code",
                desc: "Strict TypeScript, modular architecture, and maintainable repositories.",
              },
              {
                icon: GitPullRequest,
                title: "PR-Reviewed Work",
                desc: "Every feature goes through technical review before hitting staging.",
              },
              {
                icon: Rocket,
                title: "Weekly Live Demos",
                desc: "Clickable staging previews so you see real progress every sprint.",
              },
              {
                icon: ShieldCheck,
                title: "100% Client IP",
                desc: "Full repository, cloud, and documentation ownership from day one.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="p-5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-heading text-sm font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-foreground-muted">{item.desc}</p>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Core Engineering Disciplines & Specialist Pods */}
      <div className="section-hairline" aria-hidden="true" />
      <Section subtle>
        <Container>
          <SectionHeading
            eyebrow="Specialist capabilities"
            title="Four engineering pods working as one studio"
            description="We assemble lean, senior-led pods tailored to your product — combining frontend, backend, mobile, UI/UX, AI, and cloud reliability."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {corePods.map((pod, idx) => {
              const style = POD_STYLES[idx % POD_STYLES.length];
              const PodIcon = style.icon;
              return (
                <SpotlightCard key={pod.title} className="flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "inline-flex h-11 w-11 items-center justify-center rounded-xl border",
                          style.tone
                        )}
                      >
                        <PodIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge variant="neutral">{pod.tag}</Badge>
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
                      {pod.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                      {pod.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                    {pod.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-background-subtle px-2.5 py-0.5 font-mono text-[11px] font-medium text-foreground-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Roles on every project */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Project accountability"
            title="The roles behind every CodeNestTech engagement"
            description="Whether it's a sharp MVP or an enterprise platform, clear role ownership ensures code quality, delivery speed, and smooth communication."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projectRoles.map((role, idx) => {
              const Icons = [ShieldCheck, Users, MessageSquare, Globe2];
              const Icon = Icons[idx % Icons.length];
              return (
                <Card key={role.role} hover className="p-7">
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
      <div className="section-hairline" aria-hidden="true" />
      <Section subtle>
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              align="left"
              eyebrow="How we collaborate"
              title="Async-first clarity with live overlap when it matters"
              description="We combine our core engineers with vetted remote specialists so you get focused senior attention without paying for agency overhead."
            />
            <ul className="space-y-3 pt-1 text-sm text-foreground-muted">
              {[
                "Direct Slack, WhatsApp, or email channel with the engineers writing code.",
                "Weekly demo updates with clickable staging environments.",
                "Pull-request reviews, documentation, and clean repository handover.",
                "Daily live overlap across India, UK, EU, US, and Middle East time zones.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/hire-developers"
                className={cn(buttonVariants({ variant: "secondary", size: "md" }))}
              >
                Explore hiring dedicated developers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Card className="p-6 sm:p-7 shadow-soft">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading text-xl font-bold text-foreground">Open seats</h2>
                <Badge variant="default">{openSeats.length} Roles</Badge>
              </div>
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
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue">
                      Apply
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-foreground-muted">
                <span>Prefer freelance collaboration?</span>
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
