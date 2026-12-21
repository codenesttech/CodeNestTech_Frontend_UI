"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/layout/brand-logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { ServiceIcon } from "@/components/ui/service-icon";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [megaOpen, setMegaOpen] = React.useState(false);
  const [prevPathname, setPrevPathname] = React.useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setMegaOpen(false);
  }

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

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-250",
        scrolled
          ? "border-b border-border bg-background/88 backdrop-blur-xl shadow-soft"
          : "border-b border-border/40 bg-background/70 backdrop-blur-md"
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-250 sm:px-6 lg:px-8",
          scrolled ? "h-15" : "h-16"
        )}
      >
        {/* Dual-theme Brand Logo */}
        <Link
          href="/"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <BrandLogo showTagline />
        </Link>

        {/* Desktop Nav with animated active indicator */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {siteConfig.nav.map((item) => {
            const isActive = pathname.startsWith(item.href);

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
                      "relative inline-flex items-center gap-1 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer",
                      isActive || megaOpen
                        ? "text-foreground"
                        : "text-foreground-muted hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 -z-10 rounded-xl border border-border-strong bg-surface-2"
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
                        className="absolute left-1/2 top-full z-50 w-[700px] -translate-x-1/2 pt-3"
                      >
                        <div className="rounded-2xl border border-border-strong bg-surface-1 p-4 shadow-card backdrop-blur-xl">
                          <div className="grid grid-cols-2 gap-1.5">
                            {services.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-surface-2"
                              >
                                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-brand-blue-soft text-brand-blue transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                  <ServiceIcon name={service.icon} className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm font-semibold text-foreground">
                                    {service.shortTitle}
                                  </span>
                                  <span className="block line-clamp-1 text-xs text-foreground-subtle">
                                    {service.tagline}
                                  </span>
                                </span>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-3 flex items-center justify-between border-t border-border pt-3 px-2">
                            <span className="text-xs text-foreground-subtle">
                              Not sure what fits best? Let&apos;s scope it together.
                            </span>
                            <Link
                              href="/services"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline"
                            >
                              View all services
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
                className={cn(
                  "relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-foreground-muted hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-xl border border-border-strong bg-surface-2"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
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

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 4rem)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-y-auto border-t border-border bg-background lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-4 py-6 space-y-6">
              <div className="space-y-1">
                <Link
                  href="/services"
                  className="block rounded-xl px-4 py-3 text-base font-semibold text-foreground hover:bg-surface-2"
                >
                  Services
                </Link>
                <div className="ml-3 grid grid-cols-1 gap-0.5 border-l border-border pl-3">
                  {services.slice(0, 6).map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="rounded-lg px-3 py-2 text-sm text-foreground-muted hover:bg-surface-2 hover:text-foreground"
                    >
                      {service.shortTitle}
                    </Link>
                  ))}
                  <Link
                    href="/services"
                    className="rounded-lg px-3 py-2 text-sm font-medium text-brand-blue"
                  >
                    See all {services.length} services →
                  </Link>
                </div>

                {[
                  { label: "Work & Case Studies", href: "/work" },
                  { label: "Hire Developers", href: "/hire" },
                  { label: "Freelancers & Partners", href: "/freelancers" },
                  { label: "About Us", href: "/about" },
                  { label: "Team", href: "/team" },
                  { label: "Careers", href: "/careers" },
                  { label: "Blog", href: "/blog" },
                  { label: "Contact", href: "/contact" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block rounded-xl px-4 py-3 text-base font-semibold text-foreground hover:bg-surface-2"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="border-t border-border pt-5">
                <Link
                  href="/contact#book"
                  className={cn(buttonVariants({ variant: "accent", size: "lg" }), "w-full")}
                >
                  Book a free call
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="mt-3 text-center text-xs text-foreground-subtle">
                  {siteConfig.contact.email} · {siteConfig.contact.workingHours}
                </p>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
