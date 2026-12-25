"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  Building2,
  ChevronDown,
  Gift,
  Globe,
  Handshake,
  Headphones,
  Layers,
  Menu,
  Newspaper,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/layout/brand-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { type CommandBlogItem } from "@/components/layout/command-palette";
import { buttonVariants } from "@/components/ui/button";
import { ServiceIcon } from "@/components/ui/service-icon";

const COMPANY_MENU_ITEMS = [
  {
    label: "About Us",
    category: "Company & Mission",
    href: "/about",
    icon: Building2,
    tone: "border-blue-200/80 bg-blue-50 text-blue-600 dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-sky-300",
  },
  {
    label: "Our Team",
    category: "Leadership & Pods",
    href: "/team",
    icon: Users,
    tone: "border-violet-200/80 bg-violet-50 text-violet-600 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300",
  },
  {
    label: "Culture & Events",
    category: "Demo Days & Labs",
    href: "/about#culture",
    icon: Gift,
    tone: "border-emerald-200/80 bg-emerald-50 text-emerald-600 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
  {
    label: "Global Delivery",
    category: "India, US, UK & UAE",
    href: "/about#global",
    icon: Globe,
    tone: "border-orange-200/80 bg-orange-50 text-orange-600 dark:border-orange-400/25 dark:bg-orange-500/15 dark:text-orange-300",
  },
  {
    label: "Blog & Insights",
    category: "Engineering Guides",
    href: "/blog",
    icon: Newspaper,
    tone: "border-rose-200/80 bg-rose-50 text-rose-600 dark:border-rose-400/25 dark:bg-rose-500/15 dark:text-rose-300",
  },
  {
    label: "Service Plans",
    category: "MVPs & Dedicated Pods",
    href: "/quote",
    icon: Layers,
    tone: "border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-300",
  },
  {
    label: "Careers",
    category: "Open Roles · Hiring",
    href: "/careers",
    icon: Briefcase,
    tone: "border-sky-200/80 bg-sky-50 text-sky-600 dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-sky-300",
  },
  {
    label: "Partner Network",
    category: "Freelance Collaboration",
    href: "/freelancers",
    icon: Handshake,
    tone: "border-amber-200/80 bg-amber-50 text-amber-600 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-300",
  },
  {
    label: "Get In Touch",
    category: "Direct Tech Access",
    href: "/contact",
    icon: Headphones,
    tone: "border-teal-200/80 bg-teal-50 text-teal-600 dark:border-teal-400/25 dark:bg-teal-500/15 dark:text-teal-300",
  },
] as const;

export function Navbar({ posts: _posts = [] }: { posts?: CommandBlogItem[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [megaOpen, setMegaOpen] = React.useState(false);
  const [companyOpen, setCompanyOpen] = React.useState(false);
  const [pendingPath, setPendingPath] = React.useState<string | null>(null);
  const [prevPathname, setPrevPathname] = React.useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setPendingPath(null);
    setMobileOpen(false);
    setMegaOpen(false);
    setCompanyOpen(false);
  }

  const effectivePath = pendingPath ?? pathname;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navServices = services.slice(0, 9);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-250",
        scrolled
          ? "border-b border-border bg-background/90 backdrop-blur-xl shadow-soft"
          : "border-b border-border/40 bg-background/75 backdrop-blur-md"
      )}
    >
      {pendingPath && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#1E3A8A] via-blue-500 to-[#EA580C] animate-pulse"
        />
      )}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary-solid focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-250 sm:px-6 lg:px-8",
          scrolled ? "h-15" : "h-16"
        )}
      >
        <Link
          href="/"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandLogo showTagline />
        </Link>

        {/* Clean desktop navbar with 10px rounded gradient active tab */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1.5">
          {siteConfig.nav.map((item) => {
            const isActive =
              item.href === "/"
                ? effectivePath === "/"
                : !item.href.includes("#") && effectivePath.startsWith(item.href);

            if ("hasCompanyMenu" in item && item.hasCompanyMenu) {
              const companyActive = ["/about", "/blog", "/team", "/careers"].some((p) =>
                effectivePath.startsWith(p)
              );
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setCompanyOpen(true)}
                  onMouseLeave={() => setCompanyOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={companyOpen}
                    aria-haspopup="true"
                    onClick={() => setCompanyOpen((prev) => !prev)}
                    className={cn(
                      "relative inline-flex items-center gap-1 rounded-[10px] px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40",
                      companyActive
                        ? "text-white"
                        : companyOpen
                          ? "text-foreground bg-surface-2"
                          : "text-foreground-muted hover:text-foreground hover:bg-surface-2/60"
                    )}
                  >
                    {companyActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 -z-10 rounded-[10px] bg-gradient-to-r from-[#1E3A8A] via-blue-600 to-[#EA580C] shadow-[0_6px_18px_-6px_rgba(30,58,138,0.55)]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-150",
                        companyOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {companyOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute -left-24 top-full z-50 w-[860px] max-w-[calc(100vw-2rem)] pt-3"
                      >
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_28px_70px_-18px_rgba(15,23,42,0.3)] dark:border-white/15 dark:bg-[#0D1426]">
                          {/* Distinct Header Bar matching Services */}
                          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-3.5 dark:border-white/10">
                            <div className="flex items-center gap-2.5">
                              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900 dark:text-white">
                                Company &amp; Engineering Studio
                              </span>
                              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-blue-700 dark:bg-blue-500/15 dark:text-sky-300">
                                India &amp; Global
                              </span>
                            </div>
                            <Link
                              href="/about"
                              prefetch={true}
                              onClick={() => {
                                if ("/about" !== pathname) setPendingPath("/about");
                                setCompanyOpen(false);
                              }}
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#1E3A8A] transition-colors hover:text-[#EA580C] dark:text-sky-300"
                            >
                              About us
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>

                          {/* 3-Column Color-Coded Company Tile Cards matching Services */}
                          <div className="grid grid-cols-3 gap-2.5 p-5">
                            {COMPANY_MENU_ITEMS.map((entry) => {
                              const EntryIcon = entry.icon;
                              return (
                                <Link
                                  key={entry.label}
                                  href={entry.href}
                                  prefetch={true}
                                  onClick={() => {
                                    const base = entry.href.split("#")[0];
                                    if (base && base !== pathname) setPendingPath(base);
                                    setCompanyOpen(false);
                                  }}
                                  className="group flex items-start gap-3 rounded-xl border border-slate-200/75 bg-slate-50/50 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-md dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-blue-400/40 dark:hover:bg-white/[0.07]"
                                >
                                  <span
                                    className={cn(
                                      "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
                                      entry.tone
                                    )}
                                  >
                                    <EntryIcon className="h-[17px] w-[17px]" aria-hidden="true" />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block font-heading text-[13.5px] font-bold leading-snug text-slate-900 dark:text-white">
                                      {entry.label}
                                    </span>
                                    <span className="mt-0.5 block text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
                                      {entry.category}
                                    </span>
                                  </span>
                                </Link>
                              );
                            })}
                          </div>

                          {/* Distinct Action Footer matching Services */}
                          <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-3.5 dark:border-white/10 dark:bg-[#0A1020]">
                            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                              Direct developer access · Weekly live staging demos · 100% client code ownership.
                            </span>
                            <Link
                              href="/contact#book"
                              prefetch={true}
                              onClick={() => setCompanyOpen(false)}
                              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#EA580C] dark:bg-blue-600 dark:hover:bg-orange-500"
                            >
                              Book a free call
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            if ("hasMegaMenu" in item && item.hasMegaMenu) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    onClick={() => setMegaOpen((prev) => !prev)}
                    className={cn(
                      "relative inline-flex items-center gap-1 rounded-[10px] px-4 py-2 text-sm font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40",
                      isActive
                        ? "text-white"
                        : megaOpen
                          ? "text-foreground bg-surface-2"
                          : "text-foreground-muted hover:text-foreground hover:bg-surface-2/60"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 -z-10 rounded-[10px] bg-gradient-to-r from-[#1E3A8A] via-blue-600 to-[#EA580C] shadow-[0_6px_18px_-6px_rgba(30,58,138,0.55)]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-150",
                        megaOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-1/2 top-full z-50 w-[860px] -translate-x-1/2 pt-3"
                      >
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_28px_70px_-18px_rgba(15,23,42,0.3)] dark:border-white/15 dark:bg-[#0D1426]">
                          {/* Distinct Header Bar */}
                          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-3.5 dark:border-white/10">
                            <div className="flex items-center gap-2.5">
                              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-900 dark:text-white">
                                Engineering &amp; Product Services
                              </span>
                              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-blue-700 dark:bg-blue-500/15 dark:text-sky-300">
                                9 Capabilities
                              </span>
                            </div>
                            <Link
                              href="/services"
                              prefetch={true}
                              onClick={() => setMegaOpen(false)}
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#1E3A8A] transition-colors hover:text-[#EA580C] dark:text-sky-300"
                            >
                              View all
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>

                          {/* 3-Column Color-Coded Service Tile Cards */}
                          <div className="grid grid-cols-3 gap-2.5 p-5">
                            {navServices.map((service, idx) => {
                              const chipTones = [
                                "border-blue-200/80 bg-blue-50 text-blue-600 dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-sky-300",
                                "border-violet-200/80 bg-violet-50 text-violet-600 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-300",
                                "border-emerald-200/80 bg-emerald-50 text-emerald-600 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-300",
                                "border-orange-200/80 bg-orange-50 text-orange-600 dark:border-orange-400/25 dark:bg-orange-500/15 dark:text-orange-300",
                                "border-rose-200/80 bg-rose-50 text-rose-600 dark:border-rose-400/25 dark:bg-rose-500/15 dark:text-rose-300",
                                "border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-300",
                                "border-sky-200/80 bg-sky-50 text-sky-600 dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-sky-300",
                                "border-amber-200/80 bg-amber-50 text-amber-600 dark:border-amber-400/25 dark:bg-amber-500/15 dark:text-amber-300",
                                "border-teal-200/80 bg-teal-50 text-teal-600 dark:border-teal-400/25 dark:bg-teal-500/15 dark:text-teal-300",
                              ];
                              return (
                                <Link
                                  key={service.slug}
                                  href={`/services/${service.slug}`}
                                  prefetch={true}
                                  onClick={() => setMegaOpen(false)}
                                  className="group flex items-start gap-3 rounded-xl border border-slate-200/75 bg-slate-50/50 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-md dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-blue-400/40 dark:hover:bg-white/[0.07]"
                                >
                                  <span
                                    className={cn(
                                      "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
                                      chipTones[idx % chipTones.length]
                                    )}
                                  >
                                    <ServiceIcon name={service.icon} className="h-[17px] w-[17px]" />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block font-heading text-[13.5px] font-bold leading-snug text-slate-900 dark:text-white">
                                      {service.shortTitle}
                                    </span>
                                    <span className="mt-0.5 block text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
                                      {service.category}
                                    </span>
                                  </span>
                                </Link>
                              );
                            })}
                          </div>

                          {/* Distinct Action Footer */}
                          <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-3.5 dark:border-white/10 dark:bg-[#0A1020]">
                            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                              Not sure which scope fits? Share your idea for a free scoping call &amp; estimate.
                            </span>
                            <Link
                              href="/quote"
                              prefetch={true}
                              onClick={() => setMegaOpen(false)}
                              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#EA580C] dark:bg-blue-600 dark:hover:bg-orange-500"
                            >
                              Get a Quote
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                onClick={() => {
                  if (item.href !== pathname) setPendingPath(item.href);
                }}
                className={cn(
                  "relative rounded-[10px] px-4 py-2 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40",
                  isActive
                    ? "text-white"
                    : "text-foreground-muted hover:text-foreground hover:bg-surface-2/60"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-[10px] bg-gradient-to-r from-[#1E3A8A] via-blue-600 to-[#EA580C] shadow-[0_6px_18px_-6px_rgba(30,58,138,0.55)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions: Direct Theme Toggle Switch & Primary CTA (search removed) */}
        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <Link
            href="/contact#book"
            className={cn(
              buttonVariants({ variant: "accent", size: "sm" }),
              "hidden sm:inline-flex min-h-10 h-10 px-4"
            )}
          >
            Book a free call
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-1 text-foreground lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Sheet Menu with pinned CTA */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-border bg-background lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="px-6 py-8 space-y-2">
              {siteConfig.nav.map((item) => {
                const isActive =
                  item.href === "/"
                    ? effectivePath === "/"
                    : !item.href.includes("#") && effectivePath.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={true}
                    onClick={() => {
                      if (item.href !== pathname) setPendingPath(item.href);
                      setMobileOpen(false);
                    }}
                    className={cn(
                      "flex items-center justify-between rounded-[10px] px-4 py-3.5 font-heading text-2xl font-bold transition-colors",
                      isActive
                        ? "bg-gradient-to-r from-[#1E3A8A] via-blue-600 to-[#EA580C] text-white shadow-sm"
                        : "text-foreground hover:bg-surface-1"
                    )}
                  >
                    {item.label}
                    <ArrowRight
                      className={cn("h-5 w-5", isActive ? "opacity-90" : "opacity-45")}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
              <div className="pt-4 border-t border-border grid grid-cols-3 gap-2">
                <Link
                  href="/pricing"
                  className="rounded-xl border border-border bg-surface-1 px-3 py-2.5 text-center text-sm font-medium text-foreground-muted hover:text-foreground"
                >
                  Pricing
                </Link>
                <Link
                  href="/team"
                  className="rounded-xl border border-border bg-surface-1 px-3 py-2.5 text-center text-sm font-medium text-foreground-muted hover:text-foreground"
                >
                  Team
                </Link>
                <Link
                  href="/careers"
                  className="rounded-xl border border-border bg-surface-1 px-3 py-2.5 text-center text-sm font-medium text-foreground-muted hover:text-foreground"
                >
                  Careers
                </Link>
              </div>
            </nav>

            <div className="sticky bottom-0 border-t border-border bg-background/95 p-5 backdrop-blur">
              <Link
                href="/contact#book"
                className={cn(buttonVariants({ variant: "accent", size: "lg" }), "w-full")}
              >
                Book a free call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="mt-2.5 text-center text-xs text-foreground-subtle">
                {siteConfig.contact.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
