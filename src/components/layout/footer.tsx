"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  Bot,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesColumn,
  Clock,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Globe,
  GraduationCap,
  Headphones,
  HeartPulse,
  House,
  Layers,
  type LucideIcon,
  Mail,
  MessageCircle,
  Monitor,
  Package,
  Palette,
  Rocket,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Users,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { FooterBackground } from "@/components/layout/footer-background";
import "./Footer.css";

interface FooterNavItem {
  name: string;
  href: string;
  icon: LucideIcon;
}

const SERVICES_ITEMS: FooterNavItem[] = [
  { name: "Web Apps", href: "/services/web-development", icon: Monitor },
  { name: "Mobile Apps", href: "/services/mobile-app-development", icon: Smartphone },
  { name: "Frontend", href: "/services/web-development", icon: Code2 },
  { name: "Backend", href: "/services/api-integrations", icon: Layers },
  { name: "UI/UX Design", href: "/services/ui-ux-design", icon: Palette },
  { name: "AI & Automation", href: "/services/ai-automation", icon: Cpu },
  { name: "Cloud & DevOps", href: "/services/cloud-devops", icon: Cloud },
  { name: "Testing & QA", href: "/services/website-maintenance", icon: ShieldCheck },
  { name: "Support & Growth", href: "/services/website-maintenance", icon: Headphones },
];

const PRODUCT_ITEMS: FooterNavItem[] = [
  { name: "SaaS Platforms", href: "/products#solutions", icon: Cloud },
  { name: "ERP & CRM Systems", href: "/products#solutions", icon: ChartNoAxesColumn },
  { name: "E-Commerce & Marketplaces", href: "/products#solutions", icon: ShoppingCart },
  { name: "AI Chatbots & Agents", href: "/products#solutions", icon: Bot },
  { name: "Admin Dashboards & Portals", href: "/products#solutions", icon: Package },
  { name: "FinTech & Healthcare", href: "/products#solutions", icon: HeartPulse },
  { name: "LMS & Booking Platforms", href: "/products#solutions", icon: GraduationCap },
];

const COMPANY_ITEMS: FooterNavItem[] = [
  { name: "Home", href: "/", icon: House },
  { name: "About Us", href: "/about", icon: Compass },
  { name: "Products", href: "/products", icon: Package },
  { name: "Portfolio", href: "/work", icon: BriefcaseBusiness },
  { name: "Get a Quote", href: "/quote", icon: MessageCircle },
  { name: "Team & Careers", href: "/team", icon: Users },
  { name: "Contact", href: "/contact", icon: Mail },
];

function SocialIcon({ name }: { name: "github" | "linkedin" | "twitter" | "instagram" }) {
  if (name === "github") {
    return (
      <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-current" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
      </svg>
    );
  }
  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.27-1.74-4.79-4.07-4.79-1.88 0-2.72 1.03-3.19 1.76V8.5H9.81c.04.95 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.46v5.92h3.44v-6.48Z" />
      </svg>
    );
  }
  if (name === "twitter") {
    return (
      <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-current" aria-hidden="true">
        <path d="M18.24 2.25h3.31l-7.23 8.26L22.83 21.75h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[19px] w-[19px] fill-none stroke-current"
      strokeWidth="2"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
    </svg>
  );
}

function FooterColumn({
  title,
  icon: Icon,
  items,
  accent,
}: {
  title: string;
  icon: LucideIcon;
  items: FooterNavItem[];
  accent: "blue" | "purple" | "orange";
}) {
  return (
    <div className={`footer-column ${accent}`}>
      <div className="footer-column-heading">
        <span className="footer-heading-icon" aria-hidden="true">
          <Icon size={18} strokeWidth={2.2} />
        </span>
        <h3>{title}</h3>
      </div>

      <span className="footer-heading-line" aria-hidden="true" />

      <ul>
        {items.map((item) => {
          const ItemIcon = item.icon;
          return (
            <li key={item.name}>
              <Link href={item.href}>
                <span className="footer-link-icon" aria-hidden="true">
                  <ItemIcon size={14} strokeWidth={2.1} />
                </span>
                <span>{item.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="main-footer" id="footer">
      {/* Clean luminous glass-wave & live constellation backdrop */}
      <FooterBackground />

      <div className="footer-container">
        {/* Main footer (4 balanced columns spanning full width) */}
        <div className="footer-main">
          {/* Brand section */}
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              <div className="footer-logo-mark">
                <svg
                  viewBox="0 0 64 64"
                  fill="none"
                  aria-hidden="true"
                  className="h-full w-full"
                >
                  <defs>
                    <linearGradient id="footerLogoGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#1E3A8A" />
                      <stop offset="55%" stopColor="#1D4ED8" />
                      <stop offset="100%" stopColor="#2563EB" />
                    </linearGradient>
                    <linearGradient id="footerLogoSheen" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id="footerNodeGlow" cx="32" cy="26" r="14" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FF8A3D" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#FF8A3D" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <rect width="64" height="64" rx="17" fill="url(#footerLogoGrad)" />
                  <path d="M0 17 C0 7.6 7.6 0 17 0 H52 L16 52 H0 V17 Z" fill="url(#footerLogoSheen)" />
                  <rect x="1" y="1" width="62" height="62" rx="16" stroke="rgba(255,255,255,0.24)" strokeWidth="1.5" />
                  <circle cx="32" cy="26" r="14" fill="url(#footerNodeGlow)" />
                  <path
                    d="M16 40C23 49 41 49 48 40"
                    stroke="rgba(255,255,255,0.52)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M24 19L15 28L24 37"
                    stroke="#FFFFFF"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M40 19L49 28L40 37"
                    stroke="#FFFFFF"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="32" cy="26" r="4.5" fill="#FF8A3D" />
                </svg>
              </div>

              <div className="footer-logo-text">
                <h2>
                  CodeNest<span>Tech</span>
                </h2>
                <p>Where ideas grow into software</p>
              </div>
            </Link>

            <div className="brand-gradient-line" aria-hidden="true" />

            <p className="footer-description">
              We partner with ambitious startups and businesses to design, engineer, and scale
              production web apps, mobile apps, SaaS platforms, AI workflows, and cloud systems —
              with direct developer access and 100% IP ownership.
            </p>

            <div className="footer-contact">
              <a href={`mailto:${siteConfig.contact.email}`}>
                <span className="contact-icon contact-icon-blue">
                  <Mail size={15} strokeWidth={2.1} aria-hidden="true" />
                </span>
                {siteConfig.contact.email}
              </a>

              <div className="contact-location">
                <span className="contact-icon contact-icon-green">
                  <Clock size={15} strokeWidth={2.1} aria-hidden="true" />
                </span>
                Always-On Engineering · 24/7 Across All Time Zones
              </div>

              <div className="contact-location">
                <span className="contact-icon contact-icon-orange">
                  <Globe size={15} strokeWidth={2.1} aria-hidden="true" />
                </span>
                Serving India, US, UK, UAE &amp; Worldwide
              </div>
            </div>

            {/* CTA and social links */}
            <div className="footer-social-area">
              <Link href="/quote" className="footer-cta">
                Start a Project
                <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
              </Link>

              <div className="footer-socials">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="social-github"
                >
                  <SocialIcon name="github" />
                </a>

                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="social-linkedin"
                >
                  <SocialIcon name="linkedin" />
                </a>

                <a
                  href={siteConfig.socials.twitter}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                  className="social-x"
                >
                  <SocialIcon name="twitter" />
                </a>

                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="social-instagram"
                >
                  <SocialIcon name="instagram" />
                </a>
              </div>
            </div>
          </div>

          {/* Services */}
          <FooterColumn
            title="Services"
            icon={Rocket}
            items={SERVICES_ITEMS}
            accent="blue"
          />

          {/* Products */}
          <FooterColumn
            title="Products & Solutions"
            icon={Package}
            items={PRODUCT_ITEMS}
            accent="purple"
          />

          {/* Company */}
          <FooterColumn
            title="Company"
            icon={Building2}
            items={COMPANY_ITEMS}
            accent="orange"
          />

          {/* Website Motto shifted cleanly left below Products & Company */}
          <div className="footer-motto" aria-label="Build Smarter, Scale Faster!">
            <span className="footer-motto-stars" aria-hidden="true">
              <Sparkles className="footer-motto-sparkle" size={26} strokeWidth={2.2} />
              <span className="footer-motto-dot" />
            </span>
            <p className="footer-motto-line-one">Build Smarter,</p>
            <p className="footer-motto-line-two">Scale Faster!</p>
            <svg
              className="footer-motto-swoosh"
              viewBox="0 0 210 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="mottoGold" x1="0" y1="0" x2="210" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1E3A8A" />
                  <stop offset="48%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#EA580C" />
                </linearGradient>
              </defs>
              <path
                d="M3 10.5 C64 4.5 142 3.2 206 5.5"
                stroke="url(#mottoGold)"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <span>
              © {siteConfig.copyrightYear} {siteConfig.legalName}.
            </span>

            <span className="bottom-divider" aria-hidden="true" />

            <span className="trust-item">
              <ShieldCheck size={19} aria-hidden="true" />
              100% IP Ownership
            </span>

            <span className="bottom-divider" aria-hidden="true" />

            <span className="trust-item">
              <Globe size={19} aria-hidden="true" />
              India &amp; Global
            </span>
          </div>

          <div className="footer-bottom-right">
            {siteConfig.footerLinks.legal.map((link) => (
              <React.Fragment key={link.href}>
                <Link href={link.href}>{link.label}</Link>
                <span aria-hidden="true" />
              </React.Fragment>
            ))}
            <div className="working-hours">
              <Clock size={14} aria-hidden="true" />
              24/7 · Global Overlap
            </div>
          </div>
        </div>
      </div>

      {/* Floating back to top */}
      <button
        type="button"
        className="floating-top"
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <ArrowUp size={22} aria-hidden="true" />
      </button>
    </footer>
  );
}

export default Footer;
