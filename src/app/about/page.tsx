import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Code2,
  Globe2,
  HeartHandshake,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Telescope,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  clientSegments,
  companyTimeline,
  companyValues,
  engineeringPrinciples,
  globalDeliveryHubs,
  industriesServed,
  practiceDivisions,
} from "@/data/company";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { JsonLd } from "@/components/ui/json-ld";
import { CtaBanner } from "@/components/sections/cta-banner";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "About CodeNestTech",
  description:
    "CodeNestTech (CodeNest Technologies) is a multi-practice Indian IT and software engineering company delivering custom software, SaaS, AI, cloud, commerce, and dedicated engineering teams worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      {/* Executive Enterprise Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface-1 hero-glow">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_top_left,black_32%,transparent_80%)]"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-noise" aria-hidden="true" />

        <Container className="relative pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-10 lg:pb-18">

          <div className="max-w-4xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" aria-hidden="true" />
              About {siteConfig.legalName}
            </p>
            <h1 className="mt-4 font-heading text-fluid-hero font-extrabold text-foreground">
              One technology partner.{" "}
              <span className="bg-gradient-to-r from-[#1E3A8A] via-blue-600 to-[#EA580C] bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-[#FB923C]">
                Every digital practice.
              </span>
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-foreground-muted sm:text-lg">
              {siteConfig.legalName} ({siteConfig.name}) is a multi-disciplinary software
              engineering and IT services company headquartered in India. We combine the breadth of a
              full-service technology consultancy — software engineering, AI automation, cloud
              infrastructure, digital experience, and dedicated talent — with the speed and direct
              accountability of a founder-led engineering studio.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services"
                className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
              >
                Explore our practices
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/team"
                className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
              >
                Meet our team model
              </Link>
            </div>
          </div>

          {/* Snapshot metrics strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {siteConfig.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border-strong bg-background/80 p-5 backdrop-blur-md"
              >
                <p className="font-heading text-2xl font-extrabold text-brand-blue sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-foreground">{stat.label}</p>
                <p className="text-xs text-foreground-subtle">{stat.note}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Executive Overview & Who We Serve */}
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">
              Who we are
            </p>
            <h2 className="font-heading text-fluid-h2 font-bold text-foreground">
              Built for modern companies that need breadth without bureaucracy.
            </h2>
            <p className="text-base leading-relaxed text-foreground-muted">
              Growing businesses often end up juggling separate vendors for UI/UX design, web
              development, mobile apps, AI workflows, cloud hosting, and SEO — causing hand-off
              gaps and slow releases.
            </p>
            <p className="text-base leading-relaxed text-foreground-muted">
              {siteConfig.name} unifies those disciplines into four integrated engineering
              practices. Whether you are launching a startup MVP, modernizing an internal platform,
              or scaling an existing product team with dedicated developers, you get clear
              ownership, clean code, and one accountable partner.
            </p>
          </div>

          <div className="lg:col-span-7 grid gap-4">
            {clientSegments.map((segment, idx) => (
              <SpotlightCard key={segment.title} className="p-6">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-brand-blue-soft font-mono text-xs font-bold text-brand-blue">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-foreground">
                      {segment.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                      {segment.description}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </Container>
      </Section>

      {/* Four Integrated Practice Divisions */}
      <div className="section-hairline" aria-hidden="true" />
      <Section subtle id="practices">
        <Container>
          <SectionHeading
            eyebrow="Our practice divisions"
            title="Four integrated capabilities delivering end-to-end technology"
            description="Structured like a modern technology consultancy so every initiative — from strategy and design to cloud reliability — works as one cohesive team."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {practiceDivisions.map((practice) => (
              <Link key={practice.id} href={practice.href} className="group block h-full">
                <SpotlightCard className="flex h-full flex-col p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-bold tracking-widest text-brand-orange">
                      PRACTICE {practice.code}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-foreground-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-blue"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 font-heading text-2xl font-bold text-foreground group-hover:text-brand-blue">
                    {practice.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-blue">{practice.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                    {practice.description}
                  </p>
                  <ul className="mt-5 grid gap-2 border-t border-border pt-5 sm:grid-cols-2 text-xs font-medium text-foreground-muted">
                    {practice.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Mission & Vision */}
      <Section>
        <Container className="grid gap-6 md:grid-cols-2">
          <Card className="p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
              <Target className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-heading text-2xl font-bold text-foreground">Our mission</h2>
            <p className="mt-3 text-base leading-relaxed text-foreground-muted">
              Make reliable, well-architected software accessible to startups, SMEs, and growing
              organizations through honest scoping, clean engineering standards, full code
              ownership, and dependable post-launch support.
            </p>
          </Card>

          <Card className="p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-brand-orange">
              <Telescope className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-heading text-2xl font-bold text-foreground">Our vision</h2>
            <p className="mt-3 text-base leading-relaxed text-foreground-muted">
              Build a trusted global technology company from India where ambitious founders find a
              single long-term partner for digital innovation — and where talented engineers and
              vetted specialists thrive doing their finest work.
            </p>
          </Card>
        </Container>
      </Section>

      {/* Global Delivery & Industries */}
      <div className="section-hairline" aria-hidden="true" />
      <Section subtle id="global" className="scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="Global delivery model"
            title="Engineered in India, aligned across time zones"
            description="Structured async communication paired with dedicated daily overlap keeps projects moving predictably for clients across major global markets."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {globalDeliveryHubs.map((hub) => (
              <Card key={hub.region} className="p-6">
                <Globe2 className="h-5 w-5 text-brand-blue" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-base font-bold text-foreground">
                  {hub.region}
                </h3>
                <p className="mt-2 text-sm text-foreground-muted">{hub.role}</p>
                <p className="mt-4 border-t border-border pt-3 font-mono text-[11px] font-medium text-brand-orange">
                  {hub.overlap}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-16">
            <div className="mb-8 flex items-center gap-3">
              <Building2 className="h-5 w-5 text-brand-blue" aria-hidden="true" />
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Industries we serve
              </h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {industriesServed.map((industry) => (
                <Card key={industry.name} hover className="p-6">
                  <h3 className="font-heading text-base font-bold text-foreground">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm text-foreground-muted">{industry.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Culture & Events */}
      <div className="section-hairline" aria-hidden="true" />
      <Section subtle id="culture" className="scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="Culture & events"
            title="How our team learns, builds & ships together"
            description="Great software comes from teams that stay curious, communicate honestly, and take genuine pride in their craft — even across remote time zones."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Lightbulb,
                title: "Curiosity First",
                desc: "We test emerging tools, AI workflows, and modern frameworks in real sandboxes before adopting them in client builds.",
                tone: "bg-amber-50 text-amber-600 border-amber-200/80 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/25",
              },
              {
                icon: Rocket,
                title: "Weekly Demo Days",
                desc: "Every Friday we share working software — never just slide decks — so progress stays visible and feedback happens early.",
                tone: "bg-blue-50 text-blue-600 border-blue-200/80 dark:bg-blue-500/15 dark:text-sky-300 dark:border-blue-400/25",
              },
              {
                icon: BookOpen,
                title: "Architecture Clinics",
                desc: "Engineers pair on system design, database modeling, and code reviews so quality stays consistent across every project.",
                tone: "bg-violet-50 text-violet-600 border-violet-200/80 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/25",
              },
              {
                icon: HeartHandshake,
                title: "Respectful Pace",
                desc: "Clear sprints, async updates, and zero burnout culture help our builders do sharp, thoughtful work week after week.",
                tone: "bg-emerald-50 text-emerald-600 border-emerald-200/80 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/25",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <SpotlightCard key={item.title} className="p-6">
                  <span
                    className={cn(
                      "inline-flex h-10 w-10 items-center justify-center rounded-xl border",
                      item.tone
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{item.desc}</p>
                </SpotlightCard>
              );
            })}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                tag: "Every Sprint",
                title: "Live Build Showcases",
                desc: "Internal and client-facing walkthroughs of newly shipped features, UX polish, and performance gains.",
              },
              {
                tag: "Bi-Weekly",
                title: "AI & Engineering Labs",
                desc: "Hands-on sessions exploring LLM automation, Next.js patterns, testing workflows, and cloud cost tuning.",
              },
              {
                tag: "Quarterly",
                title: "Internal Hack & Polish Sprints",
                desc: "Dedicated time to refine reusable UI kits, starter templates, documentation, and internal tools.",
              },
            ].map((event) => (
              <Card key={event.title} className="flex flex-col justify-between p-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background-subtle px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-brand-blue">
                    <Sparkles className="h-3 w-3 text-brand-orange" aria-hidden="true" />
                    {event.tag}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-foreground">
                    {event.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">
                    {event.desc}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Story & Timeline */}
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Our journey"
              title="Built to replace vendor friction with clarity"
              description="From focused product builds to a multi-practice engineering partner serving startups and growing businesses across India and globally."
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            {companyTimeline.map((entry) => (
              <Card key={entry.title} className="flex flex-col sm:flex-row sm:gap-6">
                <span className="shrink-0 font-mono text-xs font-bold uppercase tracking-wider text-brand-orange sm:w-40">
                  {entry.period}
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-foreground">{entry.title}</h3>
                  <p className="mt-1 text-sm text-foreground-muted">{entry.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Values & Engineering Governance */}
      <div className="section-hairline" aria-hidden="true" />
      <Section subtle>
        <Container>
          <SectionHeading
            eyebrow="Values & governance"
            title="How we earn trust on every engagement"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {companyValues.map((value) => (
              <Card key={value.title}>
                <ShieldCheck className="h-5 w-5 text-brand-blue" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-lg font-bold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                  {value.description}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringPrinciples.map((principle) => (
              <Card key={principle.title} className="bg-surface-2/60">
                <Code2 className="h-5 w-5 text-brand-orange" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-base font-bold text-foreground">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-muted">{principle.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Partner with a multi-practice engineering team that stays accountable"
        description="Book a free 30-minute conversation to talk through your roadmap, team needs, or digital transformation goals."
      />
    </>
  );
}
