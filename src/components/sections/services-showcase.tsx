"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  Cloud,
  Globe,
  Layout,
  Palette,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
} from "lucide-react";
import { CORE_SERVICES, type CoreService } from "@/data/phase1";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

const serviceIconMap: Record<CoreService["icon"], React.ComponentType<{ className?: string }>> = {
  globe: Globe,
  smartphone: Smartphone,
  layout: Layout,
  server: Server,
  palette: Palette,
  sparkles: Sparkles,
  cloud: Cloud,
  shield: ShieldCheck,
  wrench: Wrench,
};

interface ThemePreset {
  pillText: string;
  pillBorder: string;
  iconBg: string;
  tagBg: string;
  tagText: string;
  checkBg: string;
  checkText: string;
  outlineBtn: string;
  solidBtn: string;
  badgeLabel: string;
  primaryImg: string;
  hoverImg: string;
}

const THEMES: ThemePreset[] = [
  // 1. Web Apps
  {
    pillText: "text-indigo-700 dark:text-indigo-300",
    pillBorder: "border-indigo-200 dark:border-indigo-400/25",
    iconBg: "bg-indigo-600",
    tagBg: "bg-indigo-50/90 dark:bg-indigo-500/15",
    tagText: "text-indigo-700 dark:text-indigo-300",
    checkBg: "bg-indigo-100 dark:bg-indigo-500/20",
    checkText: "text-indigo-600 dark:text-indigo-300",
    outlineBtn: "border-indigo-200 text-indigo-700 hover:bg-indigo-50 dark:border-indigo-400/30 dark:text-indigo-300 dark:hover:bg-indigo-500/10",
    solidBtn: "bg-indigo-600 hover:bg-indigo-700 text-white",
    badgeLabel: "Web & SaaS",
    primaryImg: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    hoverImg: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
  },
  // 2. Mobile Apps
  {
    pillText: "text-teal-700 dark:text-teal-300",
    pillBorder: "border-teal-200 dark:border-teal-400/25",
    iconBg: "bg-teal-700",
    tagBg: "bg-teal-50/90 dark:bg-teal-500/15",
    tagText: "text-teal-700 dark:text-teal-300",
    checkBg: "bg-teal-100 dark:bg-teal-500/20",
    checkText: "text-teal-700 dark:text-teal-300",
    outlineBtn: "border-teal-200 text-teal-700 hover:bg-teal-50 dark:border-teal-400/30 dark:text-teal-300 dark:hover:bg-teal-500/10",
    solidBtn: "bg-teal-700 hover:bg-teal-800 text-white",
    badgeLabel: "iOS & Android",
    primaryImg: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    hoverImg: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
  },
  // 3. Frontend
  {
    pillText: "text-emerald-700 dark:text-emerald-300",
    pillBorder: "border-emerald-200 dark:border-emerald-400/25",
    iconBg: "bg-emerald-700",
    tagBg: "bg-emerald-50/90 dark:bg-emerald-500/15",
    tagText: "text-emerald-700 dark:text-emerald-300",
    checkBg: "bg-emerald-100 dark:bg-emerald-500/20",
    checkText: "text-emerald-700 dark:text-emerald-300",
    outlineBtn: "border-emerald-200 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-400/30 dark:text-emerald-300 dark:hover:bg-emerald-500/10",
    solidBtn: "bg-emerald-700 hover:bg-emerald-800 text-white",
    badgeLabel: "UI Engineering",
    primaryImg: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    hoverImg: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
  },
  // 4. Backend
  {
    pillText: "text-blue-700 dark:text-sky-300",
    pillBorder: "border-blue-200 dark:border-blue-400/25",
    iconBg: "bg-blue-700",
    tagBg: "bg-blue-50/90 dark:bg-blue-500/15",
    tagText: "text-blue-700 dark:text-sky-300",
    checkBg: "bg-blue-100 dark:bg-blue-500/20",
    checkText: "text-blue-700 dark:text-sky-300",
    outlineBtn: "border-blue-200 text-blue-700 hover:bg-blue-50 dark:border-blue-400/30 dark:text-sky-300 dark:hover:bg-blue-500/10",
    solidBtn: "bg-blue-700 hover:bg-blue-800 text-white",
    badgeLabel: "APIs & Data",
    primaryImg: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    hoverImg: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  // 5. UI/UX Design
  {
    pillText: "text-rose-700 dark:text-rose-300",
    pillBorder: "border-rose-200 dark:border-rose-400/25",
    iconBg: "bg-rose-600",
    tagBg: "bg-rose-50/90 dark:bg-rose-500/15",
    tagText: "text-rose-700 dark:text-rose-300",
    checkBg: "bg-rose-100 dark:bg-rose-500/20",
    checkText: "text-rose-600 dark:text-rose-300",
    outlineBtn: "border-rose-200 text-rose-700 hover:bg-rose-50 dark:border-rose-400/30 dark:text-rose-300 dark:hover:bg-rose-500/10",
    solidBtn: "bg-rose-600 hover:bg-rose-700 text-white",
    badgeLabel: "Product Design",
    primaryImg: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
    hoverImg: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80",
  },
  // 6. AI & Automation
  {
    pillText: "text-violet-700 dark:text-violet-300",
    pillBorder: "border-violet-200 dark:border-violet-400/25",
    iconBg: "bg-violet-600",
    tagBg: "bg-violet-50/90 dark:bg-violet-500/15",
    tagText: "text-violet-700 dark:text-violet-300",
    checkBg: "bg-violet-100 dark:bg-violet-500/20",
    checkText: "text-violet-600 dark:text-violet-300",
    outlineBtn: "border-violet-200 text-violet-700 hover:bg-violet-50 dark:border-violet-400/30 dark:text-violet-300 dark:hover:bg-violet-500/10",
    solidBtn: "bg-violet-600 hover:bg-violet-700 text-white",
    badgeLabel: "AI & LLMs",
    primaryImg: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    hoverImg: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
  },
  // 7. Cloud & DevOps
  {
    pillText: "text-sky-700 dark:text-sky-300",
    pillBorder: "border-sky-200 dark:border-sky-400/25",
    iconBg: "bg-sky-700",
    tagBg: "bg-sky-50/90 dark:bg-sky-500/15",
    tagText: "text-sky-700 dark:text-sky-300",
    checkBg: "bg-sky-100 dark:bg-sky-500/20",
    checkText: "text-sky-700 dark:text-sky-300",
    outlineBtn: "border-sky-200 text-sky-700 hover:bg-sky-50 dark:border-sky-400/30 dark:text-sky-300 dark:hover:bg-sky-500/10",
    solidBtn: "bg-sky-700 hover:bg-sky-800 text-white",
    badgeLabel: "Cloud & CI/CD",
    primaryImg: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    hoverImg: "https://images.unsplash.com/photo-1544197151-b977b52d8304?auto=format&fit=crop&w=800&q=80",
  },
  // 8. Testing & QA
  {
    pillText: "text-amber-700 dark:text-amber-300",
    pillBorder: "border-amber-200 dark:border-amber-400/25",
    iconBg: "bg-amber-600",
    tagBg: "bg-amber-50/90 dark:bg-amber-500/15",
    tagText: "text-amber-700 dark:text-amber-300",
    checkBg: "bg-amber-100 dark:bg-amber-500/20",
    checkText: "text-amber-600 dark:text-amber-300",
    outlineBtn: "border-amber-200 text-amber-700 hover:bg-amber-50 dark:border-amber-400/30 dark:text-amber-300 dark:hover:bg-amber-500/10",
    solidBtn: "bg-amber-600 hover:bg-amber-700 text-white",
    badgeLabel: "Quality & QA",
    primaryImg: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    hoverImg: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=800&q=80",
  },
  // 9. Support
  {
    pillText: "text-slate-700 dark:text-slate-300",
    pillBorder: "border-slate-300 dark:border-slate-600",
    iconBg: "bg-slate-800 dark:bg-slate-700",
    tagBg: "bg-slate-100 dark:bg-white/10",
    tagText: "text-slate-700 dark:text-slate-200",
    checkBg: "bg-slate-200/80 dark:bg-white/15",
    checkText: "text-slate-700 dark:text-slate-200",
    outlineBtn: "border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-white/5",
    solidBtn: "bg-slate-800 hover:bg-slate-900 text-white dark:bg-blue-600 dark:hover:bg-blue-700",
    badgeLabel: "Maintenance",
    primaryImg: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    hoverImg: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
  },
];

export function ServicesShowcase() {
  return (
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {CORE_SERVICES.slice(0, 8).map((service, idx) => {
        const Icon = serviceIconMap[service.icon];
        const theme = THEMES[idx % THEMES.length];

        return (
          <Reveal key={service.id} delay={idx * 0.03} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/85 bg-white shadow-[0_4px_20px_-10px_rgba(15,23,42,0.1)] transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_20px_44px_-16px_rgba(15,23,42,0.22)] dark:border-white/10 dark:bg-[#0D1426] dark:hover:border-white/20">
              {/* Full-Bleed Image with Smooth Bottom-to-Top Slide Swap on Hover */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                {/* Primary Image (slides upward out on hover) */}
                <img
                  src={theme.primaryImg}
                  alt={service.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-hover:scale-105"
                />

                {/* Secondary Image (slides smoothly UP from bottom on hover) */}
                <img
                  src={theme.hoverImg}
                  alt={`${service.title} showcase`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full translate-y-full object-cover transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:scale-105"
                />

                {/* Subtle Gradient Veil */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-transparent" />

                {/* Subtle Bottom Hover Label */}
                <div className="pointer-events-none absolute bottom-2.5 left-3 z-10 flex items-center gap-1 text-[10.5px] font-semibold text-white opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <span>View {service.title}</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </div>

                {/* Category Pill Badge */}
                <span
                  className={cn(
                    "absolute right-2.5 top-2.5 z-10 rounded-full border bg-white/95 px-2.5 py-0.5 text-[10.5px] font-semibold shadow-sm backdrop-blur-sm dark:bg-[#0D1426]/95",
                    theme.pillText,
                    theme.pillBorder
                  )}
                >
                  {theme.badgeLabel}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                {/* Icon + Title + Summary */}
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm",
                      theme.iconBg
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-[15.5px] font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-snug text-slate-600 dark:text-slate-400">
                      {service.summary}
                    </p>
                  </div>
                </div>

                {/* 3 Checkmark Features */}
                <ul className="mt-3.5 flex-1 space-y-1.5 border-t border-slate-100 pt-3.5 text-xs text-slate-700 dark:border-white/[0.08] dark:text-slate-300">
                  {service.highlights.slice(0, 3).map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span
                        className={cn(
                          "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                          theme.checkBg,
                          theme.checkText
                        )}
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span className="truncate">{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Dual Action Buttons */}
                <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                  <Link
                    href={service.href}
                    className={cn(
                      "inline-flex h-9 items-center justify-center gap-1 rounded-lg border bg-white text-[11.5px] font-bold transition-colors dark:bg-transparent",
                      theme.outlineBtn
                    )}
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/quote"
                    className={cn(
                      "inline-flex h-9 items-center justify-center rounded-lg text-[11.5px] font-bold shadow-xs transition-colors",
                      theme.solidBtn
                    )}
                  >
                    Request Demo
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
