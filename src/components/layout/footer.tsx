import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { services } from "@/data/services";
import { BrandLogo } from "@/components/layout/brand-logo";
import { Container } from "@/components/ui/container";

function SocialIcon({ name }: { name: "github" | "linkedin" | "twitter" | "instagram" }) {
  if (name === "github") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
      </svg>
    );
  }
  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.27-1.74-4.79-4.07-4.79-1.88 0-2.72 1.03-3.19 1.76V8.5H9.81c.04.95 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.46v5.92h3.44v-6.48Z" />
      </svg>
    );
  }
  if (name === "twitter") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.24 2.25h3.31l-7.23 8.26L22.83 21.75h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface-1">
      <Container className="relative z-10 py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex">
              <BrandLogo size="lg" showTagline />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-foreground-muted">
              {siteConfig.shortDescription}
            </p>

            <div className="space-y-2 text-sm text-foreground-muted">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Phone className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                <span>{siteConfig.contact.address.full}</span>
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {(
                [
                  { href: siteConfig.socials.github, label: "GitHub", name: "github" },
                  { href: siteConfig.socials.linkedin, label: "LinkedIn", name: "linkedin" },
                  { href: siteConfig.socials.twitter, label: "X (Twitter)", name: "twitter" },
                  { href: siteConfig.socials.instagram, label: "Instagram", name: "instagram" },
                ] as const
              ).map(({ href, label, name }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-2 text-foreground-muted transition-colors hover:border-brand-blue/40 hover:text-brand-blue"
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          </div>

          {/* Services column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-foreground">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.slice(0, 7).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 font-medium text-brand-blue hover:underline"
                >
                  All {services.length} services
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company column */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-foreground">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collaborate column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-foreground">
              Work With Us
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.footerLinks.engagement.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-foreground-muted transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-success hover:underline"
                >
                  Chat on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>

            <div className="mt-6 rounded-2xl border border-border bg-surface-2 p-4">
              <p className="text-xs font-semibold text-foreground">Working Hours</p>
              <p className="mt-1 text-xs text-foreground-muted">{siteConfig.contact.workingHours}</p>
              <p className="mt-1 text-xs text-foreground-subtle">{siteConfig.contact.timezoneOverlap}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-xs text-foreground-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {siteConfig.footerLinks.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/rss.xml" className="transition-colors hover:text-foreground">
              RSS
            </Link>
          </div>
        </div>
      </Container>

      {/* Signature faint giant background wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center leading-none -mb-6 sm:-mb-10"
      >
        <span className="inline-block font-heading text-[clamp(3.6rem,13.5vw,13rem)] font-extrabold tracking-[-0.05em] text-foreground/[0.035] dark:text-white/[0.03]">
          CodeNestTech
        </span>
      </div>
    </footer>
  );
}
