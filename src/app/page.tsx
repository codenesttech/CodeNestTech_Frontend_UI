import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  Cloud,
  Globe,
  Layers,
  Layout,
  Mail,
  MessageCircle,
  Palette,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  Telescope,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { homeFaqs } from "@/data/company";
import {
  CERTIFICATE_PLACEHOLDERS,
  CORE_SERVICES,
  EXPERIENCE_TIMELINE_PLACEHOLDERS,
  PHASE1_TECH_STACK,
  PRODUCT_FEATURES,
  REAL_TESTIMONIALS,
  SERVICE_PLANS,
  SOLUTIONS_LIST,
  TEAM_ROLES_PREVIEW,
  WHY_CHOOSE_PILLARS,
  type CoreService,
} from "@/data/phase1";
import { buildMetadata, faqJsonLd, localBusinessJsonLd } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Accordion } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { Reveal } from "@/components/motion/reveal";
import { HeroVisual } from "@/components/sections/hero-visual";
import { ServicesShowcase } from "@/components/sections/services-showcase";
import { FeaturedProjectsFilter } from "@/components/sections/featured-projects-filter";
import { DeliveryTimeline } from "@/components/sections/delivery-timeline";
import { QuickEnquiryForm } from "@/components/forms/quick-enquiry-form";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: `${siteConfig.name} — From Idea to Launch. We Build Your Entire Digital Product.`,
  description:
    "Digital product development company with developers across frontend, backend, full-stack, mobile, UI/UX, AI, QA, DevOps, and project management.",
  path: "/",
});

const serviceIconMap: Record<CoreService["icon"], typeof Globe> = {
  globe: Globe,
  smartphone: Smartphone,
  layout: Layout,
  server: Server,
  palette: Palette,
  sparkles: Sparkles,
  cloud: Cloud,
  shield: ShieldCheck,
  wrench: Wrench,
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* 1. HERO */}
      <section className="relative overflow-hidden hero-glow border-b border-border/60">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_88%)]"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[520px] -translate-y-1/2 rounded-full bg-gradient-to-br from-blue-500/12 via-violet-500/10 to-orange-400/10 blur-3xl dark:from-blue-500/20 dark:via-violet-500/15 dark:to-orange-400/12"
        />
        <Container className="relative pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
            {/* Left Copy Column — unified max-w-xl alignment rail */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="w-full max-w-xl">
                <h1 className="font-heading text-fluid-hero font-extrabold text-foreground">
                  From Idea to Launch.
                  <span className="mt-1 block bg-gradient-to-r from-[#1E3A8A] via-blue-600 to-violet-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-violet-400">
                    We Build Your Entire
                    <br />
                    Digital Product.
                  </span>
                </h1>

                <p className="mt-5 text-[15px] leading-[1.68] text-foreground-muted sm:text-base">
                  Full-stack web, mobile, UI/UX, AI, QA, and cloud — one dependable team taking your
                  product from concept to launch and beyond.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/quote"
                    className={cn(
                      buttonVariants({ variant: "accent", size: "lg" }),
                      "shadow-md shadow-orange-600/15"
                    )}
                  >
                    Start Your Project
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/work"
                    className={cn(
                      buttonVariants({ variant: "secondary", size: "lg" }),
                      "bg-surface hover:bg-surface-muted border-border shadow-xs"
                    )}
                  >
                    View Our Work
                  </Link>
                </div>

                {/* Aligned 3-Column Trust Strip — single-line labels, zero awkward wrapping */}
                <div className="mt-8 grid grid-cols-3 gap-2.5 border-t border-border/80 pt-5 sm:gap-3">
                  <div className="rounded-xl border border-border/80 bg-surface/90 px-3 py-2.5 shadow-xs transition-colors hover:border-blue-500/40 dark:bg-white/[0.03] sm:px-3.5 sm:py-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-500/10 text-blue-600 dark:bg-blue-400/15 dark:text-sky-300">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <p className="whitespace-nowrap font-heading text-sm font-extrabold tracking-tight text-foreground sm:text-[15px]">
                        9 Services
                      </p>
                    </div>
                    <p className="mt-1.5 truncate text-[11px] font-medium text-foreground-subtle sm:text-xs">
                      Full-stack scope
                    </p>
                  </div>

                  <div className="rounded-xl border border-border/80 bg-surface/90 px-3 py-2.5 shadow-xs transition-colors hover:border-violet-500/40 dark:bg-white/[0.03] sm:px-3.5 sm:py-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-violet-500/10 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300">
                        <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <p className="whitespace-nowrap font-heading text-sm font-extrabold tracking-tight text-foreground sm:text-[15px]">
                        8 Stages
                      </p>
                    </div>
                    <p className="mt-1.5 truncate text-[11px] font-medium text-foreground-subtle sm:text-xs">
                      Idea to launch
                    </p>
                  </div>

                  <div className="rounded-xl border border-border/80 bg-surface/90 px-3 py-2.5 shadow-xs transition-colors hover:border-emerald-500/40 dark:bg-white/[0.03] sm:px-3.5 sm:py-3">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300">
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <p className="whitespace-nowrap font-heading text-sm font-extrabold tracking-tight text-foreground sm:text-[15px]">
                        100% IP
                      </p>
                    </div>
                    <p className="mt-1.5 truncate text-[11px] font-medium text-foreground-subtle sm:text-xs">
                      Full code yours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right MacBook Laptop Screen Column */}
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
              <HeroVisual />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. SERVICES OVERVIEW */}
      <Section id="services">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our Services"
              title="Everything you need to build and grow your software"
              description="Hire us for a single service — or let our team handle design, development, AI, testing, and launch from start to finish."
            />
          </Reveal>

          <ServicesShowcase />

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
            >
              Explore detailed service pages
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </Section>

      {/* 3. SOLUTIONS WE BUILD + PRODUCT FEATURES */}
      <Section subtle id="solutions">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Solutions & Industries"
              title="Products built around real business workflows"
              description="From startups launching MVPs to established companies replacing fragmented systems across industries."
            />
          </Reveal>

          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {SOLUTIONS_LIST.map((solution) => (
              <span
                key={solution}
                className="rounded-full border border-border bg-surface-elevated px-4 py-2 text-sm font-semibold text-foreground shadow-soft"
              >
                {solution}
              </span>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-border bg-surface-elevated p-6 shadow-soft sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                Product Features We Deliver
              </p>
              <p className="text-xs text-foreground-subtle">
                Built cleanly, documented, and ready to extend
              </p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {PRODUCT_FEATURES.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs font-semibold text-foreground"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. FEATURED PROJECTS */}
      <Section id="portfolio">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end mb-10">
            <SectionHeading
              align="left"
              eyebrow="Portfolio"
              title="Featured builds & reference concepts"
              description='Demo work is transparently labeled "Concept" or "In-house" until real client case studies are approved for publishing.'
            />
            <Link
              href="/work"
              className={cn(buttonVariants({ variant: "secondary", size: "md" }), "shrink-0")}
            >
              View full portfolio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <FeaturedProjectsFilter />
        </Container>
      </Section>

      {/* 5. DEVELOPMENT PROCESS (8-STAGE INTERACTIVE TIMELINE) */}
      <Section subtle id="process">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Development Process"
              title="From Idea to Production, Every Sprint"
              description="Click any of the 8 stages to see the exact deliverables and outcomes you receive."
            />
          </Reveal>

          <div className="mt-12">
            <DeliveryTimeline />
          </div>
        </Container>
      </Section>

      {/* 6. TECH STACK */}
      <Section id="tech-stack">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Tech Stack"
              title="Modern, proven tools across every layer"
              description="We rely on well-supported technologies that stay fast, secure, and straightforward to maintain."
            />
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {PHASE1_TECH_STACK.map((tech) => (
              <div
                key={tech.name}
                className="rounded-2xl border border-border bg-surface-elevated p-4 text-center shadow-soft transition-colors hover:border-border-strong"
              >
                <p className="font-heading text-sm font-bold text-foreground">{tech.name}</p>
                <p className="mt-0.5 text-[11px] font-medium text-foreground-subtle">
                  {tech.layer}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 7. WHY CHOOSE US / HOW WE CONTRIBUTE */}
      <Section subtle id="why-us">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="How We Contribute"
              title="Why growing businesses choose CodeNestTech"
              description="Built to feel like a dependable internal engineering partner — focused on outcomes, quality, and clear communication."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.04} className="h-full">
                <Card className="h-full p-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue-soft font-mono text-xs font-extrabold text-brand-blue">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {pillar.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 8. SERVICE PLANS */}
      <Section id="plans">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Service Plans"
              title="Flexible ways to build with our team"
              description="Clear deliverables and team composition upfront. Every engagement starts with a tailored scope and quote."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {SERVICE_PLANS.map((plan) => (
              <Card
                key={plan.id}
                className={cn(
                  "flex h-full flex-col p-7",
                  plan.featured &&
                  "border-blue-500 ring-1 ring-blue-500/25 shadow-card dark:border-blue-400"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand-blue">
                      {plan.tagline}
                    </p>
                    <h3 className="mt-1 font-heading text-2xl font-extrabold text-foreground">
                      {plan.name}
                    </h3>
                  </div>
                  {plan.featured && (
                    <span className="rounded-full bg-gradient-to-r from-[#1E3A8A] to-violet-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      Popular
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                  {plan.description}
                </p>

                <div className="mt-5 space-y-2 rounded-2xl border border-border bg-background-subtle p-4 text-xs">
                  <div className="flex justify-between gap-3">
                    <span className="text-foreground-subtle">Team</span>
                    <span className="font-semibold text-foreground text-right">{plan.team}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-foreground-subtle">Timeline</span>
                    <span className="font-mono text-foreground-muted text-right">{plan.timeline}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-foreground-subtle">Support</span>
                    <span className="font-mono text-foreground-muted text-right">{plan.support}</span>
                  </div>
                </div>

                <ul className="mt-5 flex-1 space-y-2.5 text-sm text-foreground-muted">
                  {plan.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/quote"
                  className={cn(
                    buttonVariants({
                      variant: plan.featured ? "accent" : "secondary",
                      size: "md",
                    }),
                    "mt-7 w-full"
                  )}
                >
                  {plan.price}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 9. ABOUT AND TEAM */}
      <Section subtle id="about">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="About & Team"
              title="Multidisciplinary builders aligned around your launch"
              description="Replace founder and team placeholders below with verified names, photos, and stories before going live."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {/* Founder + Mission/Vision */}
            <Card className="lg:col-span-5 flex flex-col justify-between p-7">
              <div>
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-violet-600 font-heading text-lg font-extrabold text-white">
                    FN
                  </div>
                  <div>
                    <p className="font-heading text-lg font-bold text-foreground">
                      [ADD Founder Name]
                    </p>
                    <p className="text-xs font-medium text-foreground-subtle">
                      Founder · [ADD Photo &amp; Bio]
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-foreground-muted">
                  [ADD Founder Story: 2–3 concise, honest sentences on why CodeNestTech exists and
                  the types of digital products the team builds.]
                </p>
              </div>

              <div className="mt-6 grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground">
                    <Target className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
                    Mission
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-foreground-muted">
                    Turn ideas into reliable, maintainable digital products with honest execution.
                  </p>
                </div>
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-foreground">
                    <Telescope className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
                    Vision
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-foreground-muted">
                    Be the trusted end-to-end engineering partner for startups and global SMEs.
                  </p>
                </div>
              </div>
            </Card>

            {/* Team Roles Grid */}
            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {TEAM_ROLES_PREVIEW.map((member) => (
                <Card key={member.role} className="p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-blue-soft text-brand-blue">
                      <Users className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-sm font-bold text-foreground">
                      {member.role}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-foreground-muted">
                    {member.focus}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/about"
              className={cn(buttonVariants({ variant: "secondary", size: "md" }))}
            >
              Read more about CodeNestTech
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </Section>

      {/* 10. WORK EXPERIENCE & VERIFIED CERTIFICATES */}
      <Section id="credentials">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Experience & Credentials"
              title="Verified experience and certificates"
              description="Reserved placeholder cards — add only verified dates, milestones, issuers, and public verification links."
            />
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Experience Timeline */}
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                Experience Timeline
              </p>
              {EXPERIENCE_TIMELINE_PLACEHOLDERS.map((item, idx) => (
                <Card key={idx} className="p-5">
                  <p className="font-mono text-[11px] font-bold text-brand-orange">{item.period}</p>
                  <h3 className="mt-1 font-heading text-sm font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground-muted">
                    {item.detail}
                  </p>
                </Card>
              ))}
            </div>

            {/* Verified Certificates */}
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-brand-blue">
                Verified Certificates
              </p>
              <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {CERTIFICATE_PLACEHOLDERS.map((cert, idx) => (
                  <Card key={idx} className="flex flex-col justify-between p-5 border-dashed">
                    <div>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-surface-2 text-foreground-muted">
                        <Award className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="mt-3 font-heading text-sm font-bold text-foreground">
                        {cert.name}
                      </h3>
                      <p className="mt-1.5 text-xs text-foreground-muted">{cert.holder}</p>
                      <p className="mt-0.5 text-[11px] text-foreground-subtle">{cert.issuer}</p>
                    </div>
                    <div className="mt-4 border-t border-border pt-3 text-[11px] font-mono text-foreground-subtle">
                      {cert.date} · [ADD Link]
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 11. TESTIMONIALS — intentionally hidden until real verified reviews are added */}
      {REAL_TESTIMONIALS.length > 0 && (
        <Section subtle id="testimonials">
          <Container>
            <SectionHeading
              eyebrow="Testimonials"
              title="What clients say about working with us"
            />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {REAL_TESTIMONIALS.map((t) => (
                <Card key={t.id} className="p-6">
                  <p className="text-sm leading-relaxed text-foreground-muted">&ldquo;{t.quote}&rdquo;</p>
                  <p className="mt-4 font-heading text-sm font-bold text-foreground">{t.author}</p>
                  <p className="text-xs text-foreground-subtle">
                    {t.role}, {t.company}
                  </p>
                </Card>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* 12. FAQ */}
      <Section subtle id="faq">
        <Container className="max-w-4xl">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Common questions before starting"
              description="Straight answers on scope, ownership, timelines, time zones, and ongoing support."
            />
          </Reveal>
          <div className="mt-10">
            <Accordion items={homeFaqs} defaultOpenIndex={0} />
          </div>
        </Container>
      </Section>

      {/* 13. LET'S CONNECT */}
      <Section id="connect">
        <Container>
          <div className="overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#0B1226] via-[#1E3A8A] to-[#312E81] p-6 shadow-glow sm:p-10 lg:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-200">
                  Let&apos;s Connect
                </span>
                <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Hire a team that can build your business end to end.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-blue-100/90 sm:text-base">
                  Tell us about your idea, timeline, or product roadmap. Our engineering team will
                  reply directly with clear next steps.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/quote"
                    className={cn(buttonVariants({ variant: "accent", size: "md" }))}
                  >
                    Get a Quote
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Email
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-border bg-surface p-6 text-foreground shadow-card sm:p-7">
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    Quick Project Enquiry
                  </h3>
                  <p className="mb-5 mt-1 text-xs text-foreground-subtle">
                    Share a short summary and we&apos;ll follow up directly.
                  </p>
                  <QuickEnquiryForm />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
