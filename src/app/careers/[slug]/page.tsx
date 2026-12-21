import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, MapPin, Wallet } from "lucide-react";
import { careerRoles, getCareerBySlug } from "@/data/careers";
import { breadcrumbJsonLd, buildMetadata, jobPostingJsonLd } from "@/lib/seo";
import { Container, Section } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { JsonLd } from "@/components/ui/json-ld";
import { CareerApplicationForm } from "@/components/forms/career-form";

export function generateStaticParams() {
  return careerRoles.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getCareerBySlug(slug);
  if (!role) return { title: "Role Not Found" };

  return buildMetadata({
    title: `${role.title} — Careers`,
    description: role.summary,
    path: `/careers/${role.slug}`,
  });
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getCareerBySlug(slug);
  if (!role) notFound();

  return (
    <>
      <JsonLd
        data={jobPostingJsonLd({
          title: role.title,
          description: role.summary,
          slug: role.slug,
          location: "India",
          type: role.type,
          postedAt: role.postedAt,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
          { name: role.title, path: `/careers/${role.slug}` },
        ])}
      />

      <Section className="hero-glow border-b border-border/60 py-14 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Careers", href: "/careers" },
              { name: role.title, href: `/careers/${role.slug}` },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="default">{role.department}</Badge>
            <Badge variant="neutral">{role.experience}</Badge>
          </div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {role.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-foreground-muted">{role.summary}</p>
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-foreground-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-brand-blue" />
              {role.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-brand-blue" />
              {role.type}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Wallet className="h-4 w-4 text-[#F97316]" />
              {role.compensationPlaceholder}
            </span>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-8">
            <Card className="p-7">
              <h2 className="font-heading text-xl font-bold text-foreground">
                What you&apos;ll work on
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-foreground-muted">
                {role.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-7">
              <h2 className="font-heading text-xl font-bold text-foreground">
                What we&apos;re looking for
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-foreground-muted">
                {role.requirements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 font-heading text-base font-bold text-foreground">Nice to have</h3>
              <ul className="mt-3 space-y-2 text-sm text-foreground-muted">
                {role.niceToHave.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-7">
              <h2 className="font-heading text-xl font-bold text-foreground">Perks &amp; culture</h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 text-sm text-foreground-muted">
                {role.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                    {perk}
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <Card className="p-6 sm:p-7 shadow-card">
              <h2 className="font-heading text-xl font-bold text-foreground">Apply now</h2>
              <p className="mb-5 mt-1 text-xs text-foreground-subtle">
                No long forms — share a link to your resume, GitHub, or portfolio.
              </p>
              <CareerApplicationForm roleSlug={role.slug} roleTitle={role.title} />
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
