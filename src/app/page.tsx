import Link from "next/link";
import {
  ArrowRight,
  BadgeIndianRupee,
  Check,
  FileCode2,
  KeyRound,
  LifeBuoy,
  MessageSquare,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { featuredServices, services } from "@/data/services";
import {
  engagementModels,
  homeFaqs,
  industriesServed,
  placeholderClients,
  practiceDivisions,
  trustMarkets,
  whyChooseUs,
} from "@/data/company";
import { featuredProjects } from "@/data/projects";
import { buildMetadata, faqJsonLd, localBusinessJsonLd } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Accordion } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { Reveal } from "@/components/motion/reveal";
import { HeroVisual } from "@/components/sections/hero-visual";
import { ServiceCard } from "@/components/sections/service-card";
import { ProjectCard } from "@/components/sections/project-card";
import { TechStackTabs } from "@/components/sections/tech-stack-tabs";
import { ProcessStorytelling } from "@/components/sections/process-storytelling";
import { TestimonialsCarousel } from "@/components/sections/testimonials-carousel";
import { QuickEnquiryForm } from "@/components/forms/quick-enquiry-form";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: `${siteConfig.name} — Custom Software, SaaS, Web, Mobile & AI Studio`,
  description:
    "Developer-led software development company in India. Build custom software, SaaS, web & mobile apps, AI automations, or hire dedicated developers with full code ownership.",
  path: "/",
});

const whyIconMap = {
  "message-square": MessageSquare,
  zap: Zap,
  "file-code": FileCode2,
  "key-round": KeyRound,
  "badge-indian-rupee": BadgeIndianRupee,
  "life-buoy": LifeBuoy,
} as const;

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <JsonLd data={faqJsonLd(homeFaqs)} />

      {/* 1. HERO */}
      <section className="relative overflow-hidden hero-glow">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_82%)]"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 bg-noise" aria-hidden="true" />
        <Container className="relative pt-8 pb-14 sm:pt-10 sm:pb-18 lg:pt-12 lg:pb-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <Badge variant="default" className="mb-5">
                <span className="h-2 w-2 rounded-full bg-brand-orange" aria-hidden="true" />
                Founder-led software studio · {siteConfig.tagline}
              </Badge>

              <h1 className="font-heading text-fluid-hero font-extrabold text-foreground">
                Turning ambitious ideas into{" "}
                <span className="bg-gradient-to-r from-[#1E3A8A] via-blue-600 to-[#EA580C] bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-[#FB923C]">
                  working software.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg">
                CodeNestTech is a developer-led software company in India building custom SaaS, web
                &amp; mobile apps, AI automations, and dedicated engineering teams — with clean code
                and direct access to the people who build it.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact#book"
                  className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
                >
                  Book a free call
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#process"
                  className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
                >
                  See how we work
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-foreground-subtle">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  Direct developer access
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  100% code ownership
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  NDA friendly
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. TRUST STRIP & PLACEHOLDER MARQUEE */}
      <section className="border-b border-border bg-background-subtle py-10">
        <Container>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.16em] text-foreground-subtle">
            {trustMarkets} · <span className="text-[#F97316]">Placeholder client slots</span>
          </p>
          <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="animate-marquee gap-4">
              {[...placeholderClients, ...placeholderClients].map((client, idx) => (
                <div
                  key={`${client.name}-${idx}`}
                  className="mx-2 flex min-w-[200px] flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong bg-surface px-5 py-3.5 text-center"
                >
                  <span className="font-heading text-sm font-bold text-foreground-muted">
                    {client.name}
                  </span>
                  <span className="text-[11px] text-foreground-subtle">{client.sector}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {siteConfig.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-surface p-5 text-center shadow-soft"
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

      {/* 3. ENTERPRISE PRACTICE DIVISIONS */}
      <Section id="practices">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Multi-practice capabilities"
              title="Structured like a global consultancy, fast like a startup"
              description="Four integrated engineering practices work together under one roof — covering product engineering, AI & automation, cloud reliability, and digital experience."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {practiceDivisions.map((practice, idx) => (
              <Reveal key={practice.id} delay={idx * 0.05} className="h-full">
                <Link href={practice.href} className="group block h-full">
                  <Card hover className="flex h-full flex-col p-7">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold tracking-widest text-brand-orange">
                        PRACTICE {practice.code}
                      </span>
                      <ArrowRight
                        className="h-4 w-4 text-foreground-subtle transition-transform group-hover:translate-x-1 group-hover:text-brand-blue"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 font-heading text-xl font-bold text-foreground group-hover:text-brand-blue">
                      {practice.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                      {practice.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                      {practice.capabilities.map((cap) => (
                        <span
                          key={cap}
                          className="rounded-md border border-border bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-foreground-muted"
                        >
                          {cap}
                        </span>
                      ))}
                    </div>
                  </Card>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-xs text-foreground-subtle">
            <span className="font-semibold uppercase tracking-wider text-foreground-muted mr-1">
              Industries:
            </span>
            {industriesServed.map((ind) => (
              <span
                key={ind.name}
                className="rounded-full border border-border bg-surface-1 px-3 py-1 font-medium text-foreground-muted"
              >
                {ind.name}
              </span>
            ))}
          </div>
        </Container>
      </Section>

      <div className="section-hairline" aria-hidden="true" />

      {/* 4. SERVICES OVERVIEW (BENTO GRID) */}
      <Section id="services">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What we build"
              title="End-to-end software services under one roof"
              description="From early MVP architecture to mobile apps, e-commerce storefronts, AI automation, and cloud infrastructure — pick one service or combine a complete product team."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service, idx) => {
              const isWide = idx === 0 || idx === 5;
              return (
                <Reveal
                  key={service.slug}
                  delay={idx * 0.05}
                  className={cn("h-full", isWide && "lg:col-span-2")}
                >
                  <ServiceCard service={service} featuredWide={isWide} />
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/services"
              className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
            >
              Explore all {services.length} services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services/api-integrations"
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
            >
              APIs, Cloud &amp; Maintenance
            </Link>
          </div>
        </Container>
      </Section>

      {/* 4. WHY CHOOSE CODENESTTECH */}
      <Section subtle id="why-us">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Why CodeNestTech"
              title="Built like a real engineering partner, not a middleman agency"
              description="Clients work with us because communication stays direct, code stays readable, and handover is always clean."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, idx) => {
              const Icon = whyIconMap[item.icon];
              return (
                <Reveal key={item.title} delay={idx * 0.04} className="h-full">
                  <Card className="h-full">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#F97316] dark:bg-orange-500/15">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                      {item.description}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* 5. HOW WE WORK (STICKY STORYTELLING) */}
      <div className="section-hairline" aria-hidden="true" />
      <Section id="process">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="How we work"
              title="A calm, transparent 5-step process"
              description="Click any phase to inspect the concrete deliverables, artifacts, and checkpoints behind every build."
            />
          </Reveal>

          <div className="mt-12">
            <ProcessStorytelling />
          </div>
        </Container>
      </Section>

      {/* 6. HIRE A TEAM BAND */}
      <Section subtle id="hire-models">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Flexible engagement"
              title="Hire a project pod or dedicated developers"
              description="Whether you want a defined MVP delivered end to end or an engineer embedded inside your team, choose the model that matches your stage."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {engagementModels.map((model, idx) => (
              <Reveal key={model.id} delay={idx * 0.06} className="h-full">
                <Card
                  className={cn(
                    "relative flex h-full flex-col",
                    model.featured &&
                      "border-[#1E3A8A] ring-1 ring-[#1E3A8A]/30 shadow-card dark:border-blue-500"
                  )}
                >
                  {model.featured && (
                    <Badge variant="accent" className="absolute -top-3 right-6">
                      Most flexible
                    </Badge>
                  )}
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                    {model.billing}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold text-foreground">
                    {model.name}
                  </h3>
                  <p className="mt-2 text-sm text-foreground-muted">{model.bestFor}</p>

                  <p className="mt-4 rounded-xl bg-background-subtle px-3.5 py-2.5 font-mono text-xs text-foreground-subtle border border-border">
                    {model.ratePlaceholder}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5 text-sm text-foreground-muted">
                    {model.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/hire#request"
                    className={cn(
                      buttonVariants({
                        variant: model.featured ? "accent" : "secondary",
                        size: "md",
                      }),
                      "mt-6 w-full"
                    )}
                  >
                    {model.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Card>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-foreground-muted">
            Are you a skilled freelancer or remote developer?{" "}
            <Link href="/freelancers" className="font-semibold text-brand-blue hover:underline">
              Apply to join our vetted partner network →
            </Link>
          </p>
        </Container>
      </Section>

      {/* 7. FEATURED PROJECTS */}
      <Section id="work">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Featured work"
              title="Selected case studies & reference builds"
              description="Explore how our practices architect multi-tenant SaaS platforms, AI assistants, and commerce systems with clean handover."
            />
            <Link
              href="/work"
              className={cn(buttonVariants({ variant: "secondary", size: "md" }), "shrink-0")}
            >
              View all work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.06} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* 8. TECHNOLOGIES */}
      <Section subtle id="technologies">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Tech stack"
              title="Modern, proven technologies we ship with"
              description="We stick to well-supported frameworks and cloud tools that stay easy to hire for and maintain."
            />
          </Reveal>
          <div className="mt-10">
            <TechStackTabs />
          </div>
        </Container>
      </Section>

      {/* 9. TESTIMONIALS (clearly labeled placeholders) */}
      <Section id="testimonials">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Client feedback"
              title="Built for trust, clarity, and repeat work"
              description="We never publish fake reviews. These testimonial slots are clearly marked placeholders ready for real client feedback."
            />
          </Reveal>
          <div className="mt-10">
            <TestimonialsCarousel />
          </div>
        </Container>
      </Section>

      {/* 10. FAQ */}
      <Section subtle id="faq">
        <Container className="max-w-4xl">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Common questions before starting"
              description="Straight answers on pricing, ownership, time zones, NDAs, and ongoing support."
            />
          </Reveal>
          <div className="mt-10">
            <Accordion items={homeFaqs} defaultOpenIndex={0} />
          </div>
        </Container>
      </Section>

      {/* 11. FINAL CTA + QUICK ENQUIRY FORM */}
      <Section id="enquiry">
        <Container>
          <div className="overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#0f1f4d] via-[#1E3A8A] to-[#172554] p-6 shadow-glow sm:p-10 lg:p-12">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-orange-200">
                  Start a conversation
                </span>
                <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Tell us what you&apos;re building. We&apos;ll reply honestly within 24 hours.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-blue-100/90 sm:text-base">
                  Share a quick summary and we&apos;ll respond with practical thoughts on approach,
                  stack, and rough timeline — or book a free 30-minute discovery call directly.
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-blue-100">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                    Direct reply from an engineer, not a scripted sales bot
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                    Happy to sign an NDA before sharing sensitive details
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                    Prefer a live chat?{" "}
                    <Link href="/contact#book" className="underline text-white font-semibold">
                      Pick a call slot →
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-border bg-surface p-6 text-foreground shadow-card sm:p-7">
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    Quick Project Enquiry
                  </h3>
                  <p className="mb-5 mt-1 text-xs text-foreground-subtle">
                    No spam, no obligation. Usually replied within one business day.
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
