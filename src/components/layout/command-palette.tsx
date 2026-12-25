"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  Calendar,
  FileText,
  Mail,
  Monitor,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ui/service-icon";

export interface CommandBlogItem {
  slug: string;
  title: string;
  category: string;
}

const pageItems = [
  { label: "Home", href: "/", description: "CodeNestTech studio overview" },
  { label: "Services", href: "/services", description: "All 9 core software services" },
  { label: "Work", href: "/work", description: "Case studies and demo projects" },
  { label: "About", href: "/about", description: "Founder story, mission & values" },
  { label: "Blog", href: "/blog", description: "Engineering & product articles" },
  { label: "Pricing", href: "/pricing", description: "Fixed, monthly & hourly models" },
  { label: "Team", href: "/team", description: "Founder & project roles" },
  { label: "Careers", href: "/careers", description: "Open intern & developer roles" },
  { label: "Contact", href: "/contact", description: "Send an enquiry or book a call" },
];

export function CommandPalette({
  open,
  onOpenChange,
  posts = [],
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  posts?: CommandBlogItem[];
}) {
  const router = useRouter();
  const { setTheme } = useTheme();

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      } else if (event.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const runCommand = (action: () => void) => {
    onOpenChange(false);
    action();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border-strong bg-surface-1 shadow-card"
          >
            <Command label="Search CodeNestTech" className="w-full">
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <Search className="h-4 w-4 shrink-0 text-foreground-subtle" aria-hidden="true" />
                <Command.Input
                  autoFocus
                  placeholder="Search pages, services, articles, or actions..."
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-foreground-subtle focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close command palette"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-foreground-subtle hover:bg-surface-2 hover:text-foreground cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <Command.List className="max-h-[60vh] overflow-y-auto p-2">
                <Command.Empty className="py-10 text-center text-sm text-foreground-subtle">
                  No matching results found.
                </Command.Empty>

                <Command.Group heading="Quick Actions">
                  <Command.Item
                    value="book a free call schedule discovery"
                    onSelect={() => runCommand(() => router.push("/contact#book"))}
                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground"
                  >
                    <Calendar className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                    <span className="flex-1 font-medium">Book a free 30-min call</span>
                    <ArrowRight className="h-3.5 w-3.5 text-foreground-subtle" aria-hidden="true" />
                  </Command.Item>
                  <Command.Item
                    value="email us contact hello"
                    onSelect={() =>
                      runCommand(() => {
                        window.location.href = `mailto:${siteConfig.contact.email}`;
                      })
                    }
                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground"
                  >
                    <Mail className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                    <span className="flex-1 font-medium">Email {siteConfig.contact.email}</span>
                  </Command.Item>
                  <Command.Item
                    value="theme dark mode"
                    onSelect={() => runCommand(() => setTheme("dark"))}
                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground"
                  >
                    <Moon className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                    <span>Switch to Dark theme</span>
                  </Command.Item>
                  <Command.Item
                    value="theme light mode"
                    onSelect={() => runCommand(() => setTheme("light"))}
                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground"
                  >
                    <Sun className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                    <span>Switch to Light theme</span>
                  </Command.Item>
                  <Command.Item
                    value="theme system mode"
                    onSelect={() => runCommand(() => setTheme("system"))}
                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground"
                  >
                    <Monitor className="h-4 w-4 text-foreground-muted" aria-hidden="true" />
                    <span>Use System theme</span>
                  </Command.Item>
                </Command.Group>

                <Command.Group heading="Pages">
                  {pageItems.map((item) => (
                    <Command.Item
                      key={item.href}
                      value={`${item.label} ${item.description}`}
                      onSelect={() => runCommand(() => router.push(item.href))}
                      className="flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground"
                    >
                      <span className="font-medium">{item.label}</span>
                      <span className="truncate text-xs text-foreground-subtle">
                        {item.description}
                      </span>
                    </Command.Item>
                  ))}
                </Command.Group>

                <Command.Group heading="Services">
                  {services.slice(0, 9).map((service) => (
                    <Command.Item
                      key={service.slug}
                      value={`${service.title} ${service.category} ${service.technologies.join(" ")}`}
                      onSelect={() =>
                        runCommand(() => router.push(`/services/${service.slug}`))
                      }
                      className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground"
                    >
                      <ServiceIcon
                        name={service.icon}
                        className="h-4 w-4 shrink-0 text-brand-blue"
                      />
                      <span className="flex-1 truncate font-medium">{service.shortTitle}</span>
                      <span className="text-xs text-foreground-subtle">{service.category}</span>
                    </Command.Item>
                  ))}
                </Command.Group>

                {posts.length > 0 && (
                  <Command.Group heading="Blog Articles">
                    {posts.map((post) => (
                      <Command.Item
                        key={post.slug}
                        value={`${post.title} ${post.category}`}
                        onSelect={() => runCommand(() => router.push(`/blog/${post.slug}`))}
                        className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground"
                      >
                        <FileText className="h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                        <span className="flex-1 truncate font-medium">{post.title}</span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                )}
              </Command.List>

              <div className="flex items-center justify-between border-t border-border bg-surface-2 px-4 py-2 text-[11px] text-foreground-subtle">
                <span>Use ↑ ↓ to navigate · Enter to select</span>
                <kbd className="rounded border border-border-strong bg-surface-1 px-1.5 py-0.5 font-mono text-[10px]">
                  ESC
                </kbd>
              </div>
            </Command>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
