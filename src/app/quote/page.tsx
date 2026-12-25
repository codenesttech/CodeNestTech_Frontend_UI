import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Mail, MessageCircle, ShieldCheck, Users } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { SERVICE_PLANS } from "@/data/phase1";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { JsonLd } from "@/components/ui/json-ld";
import { ContactForm } from "@/components/forms/contact-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Service Plans & Project Quote — CodeNestTech",
  description:
    "Explore flexible software engineering plans from Starter MVPs to full Growth builds and Dedicated monthly teams, and request a custom project quote.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service Plans & Quote", path: "/quote" },
        ])}
      />

      <Section className="hero-glow border-b border-border/60 pt-10 pb-12 sm:pt-12 sm:pb-14">
        <Container>
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Service plans & quote"
            title="Start your project with a clear plan & estimate"
            description="Choose an engagement structure that fits your stage — from rapid MVP builds to dedicated product squads — and get practical engineering scope notes within 1 business day."
          />
        </Container>
      </Section>

      {/* Visual Service Plans Comparison */}
      <Section subtle>
        <Container>
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">
                Engagement plans
              </p>
              <h2 className="mt-1.5 font-heading text-2xl font-bold text-foreground sm:text-3xl">
                Built around your product stage
              </h2>
            </div>
            <p className="text-sm text-foreground-muted">
              Every plan includes clean source code, direct engineer access, and full IP handover.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {SERVICE_PLANS.map((plan) => (
              <Card
                key={plan.id}
                className={cn(
                  "relative flex flex-col justify-between p-6 sm:p-7",
                  plan.featured
                    ? "border-brand-blue/50 bg-gradient-to-b from-brand-blue-soft/30 via-background to-background shadow-card"
                    : ""
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={plan.featured ? "accent" : "default"}>{plan.tagline}</Badge>
                    {plan.featured && (
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-brand-orange">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 font-heading text-2xl font-extrabold text-foreground">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                    {plan.description}
                  </p>

                  <div className="mt-5 space-y-2 rounded-xl border border-border bg-background-subtle p-3.5 text-xs">
                    <div className="flex items-center gap-2 text-foreground-muted">
                      <Users className="h-3.5 w-3.5 shrink-0 text-brand-blue" aria-hidden="true" />
                      <span>{plan.team}</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground-muted">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-brand-blue" aria-hidden="true" />
                      <span>{plan.timeline}</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground-muted">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
                      <span>{plan.support}</span>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm text-foreground-muted">
                    {plan.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#quote-form"
                  className={cn(
                    buttonVariants({
                      variant: plan.featured ? "accent" : "secondary",
                      size: "md",
                    }),
                    "mt-7 w-full"
                  )}
                >
                  Request {plan.name} Quote
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Quote Brief Form + Next Steps */}
      <Section id="quote-form" className="scroll-mt-20">
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Quote Brief Form */}
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8 shadow-card">
              <h2 className="font-heading text-2xl font-bold text-foreground">
                Tell us about your product
              </h2>
              <p className="mb-6 mt-1 text-sm text-foreground-muted">
                Fields marked with <span className="text-brand-orange">*</span> are required.
              </p>
              <ContactForm />
            </Card>
          </div>

          {/* Direct Channels & Process */}
          <div className="lg:col-span-5 space-y-5">
            <Card className="p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-foreground">
                What happens after you submit
              </h2>
              <div className="space-y-3.5">
                {[
                  {
                    step: "01",
                    title: "Engineer reviews your brief",
                    desc: "A technical lead reads your scope, goals, and constraints — not a sales script.",
                  },
                  {
                    step: "02",
                    title: "Optional 30-min scoping call",
                    desc: "We clarify user flows, tech choices, and quick wins before locking estimates.",
                  },
                  {
                    step: "03",
                    title: "Itemized roadmap & milestone quote",
                    desc: "Receive clear phases, sprint timelines, and transparent pricing with zero surprises.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-blue-soft font-mono text-[11px] font-bold text-brand-blue">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-foreground-muted">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 space-y-3">
              <h2 className="font-heading text-base font-bold text-foreground">
                Prefer a faster conversation?
              </h2>
              <p className="text-xs leading-relaxed text-foreground-muted">
                Reach us directly on WhatsApp, email, or book a live discovery slot on our calendar.
              </p>

              <div className="mt-3 flex flex-wrap gap-2.5 pt-1">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Us
                </a>
                <Link
                  href="/contact#book"
                  className={cn(buttonVariants({ variant: "accent", size: "sm" }))}
                >
                  Book a Call
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
