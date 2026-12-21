import { Calendar, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { Container, Section, SectionHeading } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Card } from "@/components/ui/card";
import { JsonLd } from "@/components/ui/json-ld";
import { ContactForm } from "@/components/forms/contact-form";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Contact Us & Book a Free Call",
  description:
    "Start your software project with CodeNestTech. Send an enquiry, chat on WhatsApp, or book a free 30-minute discovery call directly with our engineers.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <Section className="hero-glow border-b border-border/60 py-14 sm:py-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Contact", href: "/contact" },
            ]}
          />
          <SectionHeading
            as="h1"
            align="left"
            eyebrow="Get in touch"
            title="Tell us what you're building"
            description="No pressure, no scripted pitch. You'll hear directly from our engineering team within one business day with honest thoughts and clear next steps."
          />
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8 shadow-card">
              <h2 className="font-heading text-2xl font-bold text-foreground">Project enquiry</h2>
              <p className="mb-6 mt-1 text-sm text-foreground-muted">
                Fill in the details below. Fields marked with{" "}
                <span className="text-[#F97316]">*</span> are required.
              </p>
              <ContactForm />
            </Card>
          </div>

          {/* Contact details & booking */}
          <div className="lg:col-span-5 space-y-6">
            <Card id="book" className="border-brand-blue/30 bg-brand-blue-soft/40 p-6 scroll-mt-24">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1E3A8A] text-white">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-lg font-bold text-foreground">
                    Book a free 30-minute call
                  </h2>
                  <p className="mt-1 text-sm text-foreground-muted">
                    Prefer speaking live? Pick a slot directly on our calendar (placeholder link —
                    update <code className="font-mono text-xs">NEXT_PUBLIC_BOOKING_URL</code>).
                  </p>
                  <a
                    href={siteConfig.contact.bookingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(buttonVariants({ variant: "accent", size: "md" }), "mt-4")}
                  >
                    Open booking calendar
                  </a>
                </div>
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-foreground">Direct contact</h2>
              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3 text-foreground-muted hover:text-foreground"
                >
                  <Mail className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-3 text-foreground-muted hover:text-foreground"
                >
                  <Phone className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                  <span>{siteConfig.contact.phone}</span>
                </a>
                <p className="flex items-start gap-3 text-foreground-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span>{siteConfig.contact.address.full}</span>
                </p>
                <p className="flex items-start gap-3 text-foreground-muted">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span>
                    {siteConfig.contact.workingHours}
                    <br />
                    <span className="text-xs text-foreground-subtle">
                      {siteConfig.contact.timezoneOverlap}
                    </span>
                  </span>
                </p>
              </div>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1fb85a]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </Card>

            {/* Map embed placeholder */}
            <Card className="overflow-hidden p-0">
              <div className="flex h-44 flex-col items-center justify-center bg-dot-pattern bg-background-subtle px-6 text-center">
                <MapPin className="h-6 w-6 text-brand-blue" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-foreground">Map Embed Placeholder</p>
                <p className="mt-1 text-xs text-foreground-subtle">
                  Add your verified Google Maps embed iframe once your office address is finalized.
                </p>
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
