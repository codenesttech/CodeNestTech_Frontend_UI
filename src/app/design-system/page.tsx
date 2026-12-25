import { buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { CodeBlock } from "@/components/ui/code-block";
import { BrandLogo } from "@/components/layout/brand-logo";
import { NestDivider } from "@/components/layout/nest-divider";
import { DesignSystemDemos } from "@/components/sections/design-system-demos";

export const metadata = buildMetadata({
  title: "Design System",
  description: "Internal CodeNestTech design system showcase (noindex).",
  path: "/design-system",
  noIndex: true,
});

const colorTokens = [
  { name: "Background", varName: "--background", className: "bg-background" },
  { name: "Surface 1", varName: "--surface-1", className: "bg-surface-1" },
  { name: "Surface 2", varName: "--surface-2", className: "bg-surface-2" },
  { name: "Surface 3", varName: "--surface-3", className: "bg-surface-3" },
  { name: "Primary (Blue)", varName: "--primary", className: "bg-primary" },
  { name: "Accent (Orange)", varName: "--accent", className: "bg-accent" },
  { name: "Success", varName: "--success", className: "bg-success" },
  { name: "Warning", varName: "--warning", className: "bg-warning" },
  { name: "Danger", varName: "--danger", className: "bg-danger" },
  { name: "Info", varName: "--info", className: "bg-info" },
];

const sampleCode = `import { createClient } from '@codenesttech/sdk';

// Automatically highlights in github-dark and github-light via Shiki
export async function launchProduct(scope: string) {
  const studio = createClient({
    access: 'direct-to-engineers',
    themeDefault: 'dark',
    wcagTarget: 'AA',
  });

  return studio.deploy({ scope, handover: '100%-ownership' });
}`;

export default function DesignSystemPage() {
  return (
    <Section className="hero-glow pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-10 lg:pb-18">
      <Container className="space-y-14 max-w-5xl">
        <div>
          <Badge variant="accent" className="mb-4">
            Hidden Internal Reference · noindex
          </Badge>
          <SectionHeading
            as="h1"
            align="left"
            title="CodeNestTech Design System"
            description="Toggle between Dark, Light, and System in the navbar to inspect tokens, contrast pairings, typography, components, and dual-theme Shiki code blocks."
          />
        </div>

        {/* Dual-theme Logo & Nest-to-Code Divider */}
        <section className="space-y-4">
          <h2 className="font-heading text-2xl font-bold text-foreground">
            Logo Variants &amp; &ldquo;From Nest to Code&rdquo; Motif
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center justify-center rounded-2xl border border-border bg-surface-1 p-8">
              <BrandLogo size="lg" showTagline />
            </div>
            <div className="flex items-center justify-center rounded-2xl border border-border bg-surface-2 p-8">
              <BrandLogo size="md" />
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-surface-1 px-6 py-8">
            <p className="mb-4 text-center font-mono text-[11px] uppercase tracking-widest text-foreground-subtle">
              Recurring section divider motif
            </p>
            <NestDivider />
          </div>
        </section>

        {/* Color Tokens */}
        <section className="space-y-4">
          <h2 className="font-heading text-2xl font-bold text-foreground">Color Tokens</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {colorTokens.map((token) => (
              <div
                key={token.name}
                className="overflow-hidden rounded-2xl border border-border bg-surface-1"
              >
                <div className={`h-16 w-full border-b border-border ${token.className}`} />
                <div className="p-3">
                  <p className="text-xs font-semibold text-foreground">{token.name}</p>
                  <p className="font-mono text-[10px] text-foreground-subtle">{token.varName}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="space-y-4">
          <h2 className="font-heading text-2xl font-bold text-foreground">Fluid Typography Scale</h2>
          <div className="space-y-4 rounded-2xl border border-border bg-surface-1 p-6">
            <p className="font-heading text-fluid-hero font-extrabold text-foreground">
              Hero Display (clamp)
            </p>
            <p className="font-heading text-fluid-h2 font-bold text-foreground">
              Section Heading H2
            </p>
            <p className="font-heading text-fluid-h3 font-bold text-foreground">
              Subsection Heading H3
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-foreground-muted">
              Body copy uses Inter at comfortable line height (1.6) and muted slate ink verified
              above 7:1 contrast in both dark and light themes.
            </p>
            <p className="font-mono text-sm text-brand-blue">
              Mono accent — JetBrains Mono for code, artifacts, and metrics.
            </p>
          </div>
        </section>

        {/* Badges */}
        <section className="space-y-4">
          <h2 className="font-heading text-2xl font-bold text-foreground">Badges</h2>
          <div className="flex flex-wrap gap-2.5 rounded-2xl border border-border bg-surface-1 p-6">
            <Badge variant="default">Default Blue</Badge>
            <Badge variant="accent">Accent Orange</Badge>
            <Badge variant="neutral">Neutral</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </section>

        {/* Dual-Theme Shiki CodeBlock */}
        <section className="space-y-4">
          <h2 className="font-heading text-2xl font-bold text-foreground">
            Dual-Theme Shiki Code Block (github-dark / github-light)
          </h2>
          <CodeBlock code={sampleCode} lang="typescript" filename="studio.config.ts" />
        </section>

        {/* Interactive Demos */}
        <DesignSystemDemos />
      </Container>
    </Section>
  );
}
