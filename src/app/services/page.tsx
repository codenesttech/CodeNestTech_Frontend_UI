import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { JsonLd } from "@/components/ui/json-ld";
import { ServiceCard } from "@/components/sections/service-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Software Development Services",
  description:
    "Explore CodeNestTech services: custom software & SaaS, full-stack web apps, mobile apps, e-commerce, UI/UX design, AI automation, API integrations, cloud DevOps, and maintenance.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <Section className="hero-glow border-b border-border/60 py-14 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
            ]}
          />
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Full-spectrum engineering"
            title="Software services built for real business outcomes"
            description="Whether you need a custom SaaS platform, a fast e-commerce store, an AI workflow, or ongoing server care, our engineers deliver clean, well-documented software you fully own."
          />
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/contact#book"
              className={cn(buttonVariants({ variant: "accent", size: "lg" }))}
            >
              Discuss your project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/hire"
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
            >
              Hire dedicated developers
            </Link>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </Section>

      <CtaBanner
        title="Not sure which service fits your idea?"
        description="Tell us the business problem you're trying to solve and we'll recommend the smallest, cleanest technical path forward."
        primaryLabel="Book a free scoping call"
        secondaryLabel="See engagement models"
        secondaryHref="/hire"
      />
    </>
  );
}
