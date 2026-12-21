import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { getProjectBySlug, projects } from "@/data/projects";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Container, Section } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { JsonLd } from "@/components/ui/json-ld";
import { CtaBanner } from "@/components/sections/cta-banner";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return buildMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: project.title, path: `/work/${project.slug}` },
        ])}
      />

      <Section className="hero-glow border-b border-border/60 py-14 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Work", href: "/work" },
              { name: project.title, href: `/work/${project.slug}` },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <Badge variant="default">{project.category}</Badge>
            <Badge variant="neutral">{project.year}</Badge>
            {project.isPlaceholder && (
              <Badge variant="accent">Placeholder Blueprint — Replace with Real Project</Badge>
            )}
          </div>

          <h1 className="max-w-4xl font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-foreground-muted">{project.summary}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3 max-w-3xl">
            <div className="rounded-2xl border border-border bg-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                Client
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">{project.client}</p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                Typical Duration
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">{project.duration}</p>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground-subtle">
                Category
              </p>
              <p className="mt-1 text-sm font-semibold text-foreground">{project.category}</p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Preview banner */}
      <Section className="pb-0">
        <Container>
          <div
            className={`relative flex h-64 sm:h-80 flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br ${project.accentGradient} p-7 sm:p-10 text-white shadow-glow`}
          >
            <div className="absolute inset-0 bg-dot-pattern opacity-20" aria-hidden="true" />
            <div className="relative flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Screenshot Placeholder Gallery
              </span>
              <span className="font-mono text-xs text-white/80">/public/projects/{project.slug}</span>
            </div>
            <div className="relative max-w-xl rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">
              <p className="font-heading text-lg font-bold">{project.title}</p>
              <p className="mt-1 text-sm text-white/85">
                Replace this visual banner with real product screenshots or Figma frames stored in{" "}
                <code className="font-mono text-xs bg-black/25 px-1.5 py-0.5 rounded">/public</code>.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Problem & Solution */}
      <Section>
        <Container className="grid gap-6 md:grid-cols-2">
          <Card className="p-7">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              The Problem
            </p>
            <p className="mt-3 text-base leading-relaxed text-foreground-muted">{project.problem}</p>
          </Card>
          <Card className="p-7">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              The Solution
            </p>
            <p className="mt-3 text-base leading-relaxed text-foreground-muted">
              {project.solution}
            </p>
          </Card>
        </Container>

        {/* Architecture + Deliverables + Results */}
        <Container className="mt-8 grid gap-6 lg:grid-cols-3">
          <Card className="p-7 lg:col-span-2">
            <h2 className="font-heading text-xl font-bold text-foreground">
              Architecture &amp; Engineering Highlights
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-foreground-muted">
              {project.architecture.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-7 font-heading text-base font-bold text-foreground">Tech Stack</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-border bg-background-subtle px-3 py-1.5 font-mono text-xs font-medium text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>

          <Card className="p-7">
            <h2 className="font-heading text-xl font-bold text-foreground">Results &amp; Impact</h2>
            <p className="mt-1 text-xs text-foreground-subtle">
              Replace with verified metrics once live
            </p>
            <div className="mt-4 space-y-3">
              {project.results.map((r) => (
                <div
                  key={r.label}
                  className="rounded-xl border border-dashed border-border-strong bg-background-subtle p-3.5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-foreground-subtle">
                    {r.label}
                  </p>
                  <p className="mt-0.5 font-heading text-sm font-bold text-foreground">{r.value}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-6 font-heading text-base font-bold text-foreground">Deliverables</h3>
            <ul className="mt-3 space-y-2 text-sm text-foreground-muted">
              {project.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  {d}
                </li>
              ))}
            </ul>
          </Card>
        </Container>

        <Container className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <Link href="/work" className={cn(buttonVariants({ variant: "secondary", size: "md" }))}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All case studies
          </Link>
          <Link
            href="/contact#book"
            className={cn(buttonVariants({ variant: "accent", size: "md" }))}
          >
            Discuss a similar build
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Container>
      </Section>

      <CtaBanner />
    </>
  );
}
