import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { Container, Section } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: `General website terms and engagement overview for ${siteConfig.legalName}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Section>
      <Container className="max-w-3xl space-y-6">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Terms of Service", href: "/terms" },
          ]}
        />
        <Badge variant="accent">Template — have a lawyer review before launch</Badge>
        <h1 className="font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
          Terms of Service
        </h1>
        <p className="text-sm text-foreground-subtle">
          Last updated: December 2026 · {siteConfig.legalName}
        </p>

        <div className="space-y-6 text-sm leading-7 text-foreground-muted sm:text-base">
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing this website, you agree to use it lawfully and not attempt to disrupt,
              scrape abusively, or misuse our contact forms and APIs.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">
              2. Project Agreements &amp; Scope
            </h2>
            <p>
              Information on this site is for general overview only and does not form a binding
              service contract. Actual deliverables, timelines, pricing, payment milestones, NDAs,
              and intellectual property ownership are governed by a separate written Statement of
              Work or Master Services Agreement signed by both parties.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">
              3. Intellectual Property
            </h2>
            <p>
              Website branding, copy, and code belong to {siteConfig.legalName} unless otherwise
              noted. For client engagements, custom source code and IP transfer according to the
              terms of the signed agreement upon settlement of agreed fees.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">
              4. Limitation of Liability
            </h2>
            <p>
              While we strive to keep website information accurate and up to date, this site is
              provided &ldquo;as is&rdquo; without warranties of completeness or uninterrupted
              availability.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">
              5. Governing Law
            </h2>
            <p>
              These terms are governed by applicable laws of India. Replace with your specific
              jurisdiction/city upon legal review.
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
