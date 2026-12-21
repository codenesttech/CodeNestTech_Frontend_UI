import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, Layers } from "lucide-react";
import { getServiceBySlug, services } from "@/data/services";
import { projects } from "@/data/projects";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { Container, Section } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Accordion } from "@/components/ui/accordion";
import { ServiceIcon } from "@/components/ui/service-icon";
import { JsonLd } from "@/components/ui/json-ld";
import { CtaBanner } from "@/components/sections/cta-banner";
import { ProjectCard } from "@/components/sections/project-card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return buildMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
    keywords: [service.title, service.category, ...service.technologies],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedProjects = projects.slice(0, 2);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          title: service.title,
          description: service.summary,
          slug: service.slug,
          category: service.category,
        })}
      />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.shortTitle, path: `/services/${service.slug}` },
        ])}
      />

      <Section className="hero-glow border-b border-border/60 py-14 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: service.shortTitle, href: `/services/${service.slug}` },
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E3A8A] text-white shadow-sm">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </span>
                <Badge variant="default">{service.category}</Badge>
              </div>
              <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-foreground-muted">{service.summary}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact#book"
                  className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
                >
                  Start this project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/hire"
                  className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
                >
                  Hire a specialist
                </Link>
              </div>
            </div>

            <Card className="lg:col-span-4 space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-brand-blue" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                    Typical Timeline
                  </p>
                  <p className="text-sm font-semibold text-foreground">{service.timelineRange}</p>
                </div>
              </div>
              <div className="border-t border-border pt-4 flex items-start gap-3">
                <Layers className="mt-0.5 h-5 w-5 text-[#F97316]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                    Pricing Approach (Placeholder)
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {service.pricingPlaceholder}
                  </p>
                  <p className="mt-1 text-xs text-foreground-subtle">
                    Final quote depends on scope — shared upfront after discovery.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </Section>

      {/* Problem & Solution */}
      <Section>
        <Container className="grid gap-6 md:grid-cols-2">
          <Card className="border-rose-200/70 bg-rose-50/40 dark:border-rose-500/20 dark:bg-rose-500/5">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              The challenge
            </p>
            <p className="mt-3 text-base leading-relaxed text-foreground">{service.problem}</p>
          </Card>
          <Card className="border-emerald-200/70 bg-emerald-50/40 dark:border-emerald-500/20 dark:bg-emerald-500/5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Our approach
            </p>
            <p className="mt-3 text-base leading-relaxed text-foreground">{service.solution}</p>
          </Card>
        </Container>
      </Section>

      {/* Included, Deliverables, Use Cases */}
      <Section subtle>
        <Container className="grid gap-8 lg:grid-cols-3">
          <Card>
            <h2 className="font-heading text-xl font-bold text-foreground">What&apos;s included</h2>
            <ul className="mt-4 space-y-3 text-sm text-foreground-muted">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="font-heading text-xl font-bold text-foreground">Key deliverables</h2>
            <ul className="mt-4 space-y-3 text-sm text-foreground-muted">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <h2 className="font-heading text-xl font-bold text-foreground">Typical use cases</h2>
            <ul className="mt-4 space-y-3 text-sm text-foreground-muted">
              {service.useCases.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Container>
      </Section>

      {/* Technologies */}
      <Section>
        <Container>
          <h2 className="font-heading text-2xl font-bold text-foreground">Technologies we use</h2>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {service.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-border bg-surface px-4 py-2 font-mono text-sm font-medium text-foreground shadow-soft"
              >
                {tech}
              </span>
            ))}
          </div>

          <h2 className="mt-14 font-heading text-2xl font-bold text-foreground">
            Related case-study blueprints
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {relatedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </Section>

      {service.faqs.length > 0 && (
        <Section subtle>
          <Container className="max-w-3xl">
            <h2 className="font-heading text-2xl font-bold text-foreground text-center mb-8">
              Frequently asked questions
            </h2>
            <Accordion items={service.faqs} defaultOpenIndex={0} />
          </Container>
        </Section>
      )}

      <CtaBanner
        title={`Ready to talk about ${service.shortTitle}?`}
        description="Share a quick brief and our engineering lead will respond with honest scoping advice within one business day."
      />
    </>
  );
}
