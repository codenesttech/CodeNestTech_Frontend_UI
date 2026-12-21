import { CheckCircle2 } from "lucide-react";
import { freelancerBenefits, vettingSteps } from "@/data/company";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Card } from "@/components/ui/card";
import { Accordion } from "@/components/ui/accordion";
import { JsonLd } from "@/components/ui/json-ld";
import { FreelancerForm } from "@/components/forms/freelancer-form";

export const metadata = buildMetadata({
  title: "Freelancers & Partner Network",
  description:
    "Join CodeNestTech's vetted network of freelance developers, designers, and remote engineers working on quality software projects.",
  path: "/freelancers",
});

const freelancerFaqs = [
  {
    question: "Is there any fee to join the partner network?",
    answer: "No. Applying and staying on our vetted partner bench is completely free.",
  },
  {
    question: "Are projects part-time, full-time, or milestone-based?",
    answer:
      "All three. We match engagements to your stated availability — whether you prefer focused sprint deliverables or recurring monthly retainers.",
  },
  {
    question: "How does payout work?",
    answer:
      "We agree on rates in writing before a project begins and pay reliably on schedule via bank transfer/UPI in India or international transfer options.",
  },
  {
    question: "Do I need years of agency experience?",
    answer:
      "Not necessarily. We care most about clean real-world work, honest communication, meeting agreed deadlines, and strong problem-solving.",
  },
];

export default function FreelancersPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(freelancerFaqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Freelancers & Partners", path: "/freelancers" },
        ])}
      />

      <Section className="hero-glow border-b border-border/60 py-14 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Freelancers & Partners", href: "/freelancers" },
            ]}
          />
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Partner network"
            title="Build great software with us — skip bidding wars and chasing invoices"
            description="Alongside our core team, CodeNestTech collaborates with vetted freelancers and remote developers across web, mobile, AI, cloud, and UI/UX design."
          />
        </Container>
      </Section>

      {/* Benefits */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Why partner with us"
            title="Built around respect for engineering craft"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {freelancerBenefits.map((benefit) => (
              <Card key={benefit.title}>
                <CheckCircle2
                  className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <h2 className="mt-3 font-heading text-lg font-bold text-foreground">
                  {benefit.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
                  {benefit.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* Vetting + Form */}
      <Section subtle id="apply">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="Vetting process"
                title="Simple, fair, and practical"
                description="We review every submission personally and keep the process lightweight."
              />
              <div className="mt-8 space-y-5">
                {vettingSteps.map((step) => (
                  <div key={step.step} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F97316] font-mono text-xs font-bold text-white">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm text-foreground-muted">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <Card className="p-6 sm:p-8 shadow-card">
                <h2 className="font-heading text-2xl font-bold text-foreground">
                  Join our network
                </h2>
                <p className="mb-6 mt-1 text-sm text-foreground-muted">
                  Tell us about your strengths, GitHub/portfolio, expected rate, and availability.
                </p>
                <FreelancerForm />
              </Card>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-3xl">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-foreground">
            Freelancer &amp; Partner FAQ
          </h2>
          <Accordion items={freelancerFaqs} defaultOpenIndex={0} />
        </Container>
      </Section>
    </>
  );
}
