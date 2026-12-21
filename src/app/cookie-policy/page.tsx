import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { Container, Section } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Badge } from "@/components/ui/badge";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description: `Details on cookies and local storage used by ${siteConfig.name}.`,
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <Section>
      <Container className="max-w-3xl space-y-6">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Cookie Policy", href: "/cookie-policy" },
          ]}
        />
        <Badge variant="accent">Template — have a lawyer review before launch</Badge>
        <h1 className="font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
          Cookie Policy
        </h1>
        <p className="text-sm text-foreground-subtle">
          Last updated: December 2026 · {siteConfig.legalName}
        </p>

        <div className="space-y-6 text-sm leading-7 text-foreground-muted sm:text-base">
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">
              1. Essential Storage
            </h2>
            <p>
              We store minimal browser preferences strictly necessary for site functionality — such
              as your selected color theme (light or dark mode) and your cookie consent preference.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">
              2. Optional Analytics
            </h2>
            <p>
              If enabled via environment configuration and accepted by you in the cookie banner, we
              may load Google Analytics or Plausible Analytics to understand aggregate page visits
              and improve our site.
            </p>
          </section>
          <section>
            <h2 className="font-heading text-xl font-bold text-foreground mb-2">
              3. Managing Preferences
            </h2>
            <p>
              You can clear site cookies or local storage at any time from your browser settings.
              When cleared, the cookie banner will appear again on your next visit.
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
