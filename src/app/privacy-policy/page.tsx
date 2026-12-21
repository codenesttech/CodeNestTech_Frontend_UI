import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { Container, Section } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.legalName} collects, uses, and protects your personal information.`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <Section>
      <Container className="max-w-3xl space-y-6">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Privacy Policy", href: "/privacy-policy" },
          ]}
        />
        <Badge variant="accent">Template — have a lawyer review before launch</Badge>
        <h1 className="font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="text-sm text-foreground-subtle">
          Last updated: December 2026 · {siteConfig.legalName}
        </p>

        <div className="space-y-6 text-sm leading-7 text-foreground-muted sm:text-base">
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit a contact enquiry, developer request, freelancer application, or job
              application on {siteConfig.name}, we collect the information you voluntarily provide
              — such as your name, email address, phone/WhatsApp number, company name, project
              details, and portfolio/resume links.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">
              2. How We Use Information
            </h2>
            <p>
              We use submitted information solely to respond to your enquiry, prepare proposals,
              coordinate discovery calls, or review partner/career applications. We do not sell,
              rent, or trade your personal information to third parties.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">
              3. Cookies &amp; Analytics
            </h2>
            <p>
              Essential cookies support basic preferences such as light/dark theme and cookie
              consent choices. Optional privacy-friendly analytics run only if you grant consent in
              our cookie banner.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">
              4. Data Retention &amp; Security
            </h2>
            <p>
              We keep enquiry records only as long as reasonably necessary for business
              communication, legal obligations, or active engagements. You can request deletion of
              your data anytime by emailing{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-medium text-brand-blue hover:underline"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">5. Contact</h2>
            <p>
              Questions about this policy can be sent to {siteConfig.contact.email} or{" "}
              {siteConfig.contact.address.full}.
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
