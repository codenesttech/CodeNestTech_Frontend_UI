"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileText,
  Globe,
  Layers,
  Lock,
  Mail,
  Phone,
  Play,
  Rocket,
  ShieldCheck,
  SkipForward,
  Smartphone,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import { useTheme } from "next-themes";
import { studioEase } from "@/components/motion/variants";
import { FireworksCelebration } from "@/components/motion/fireworks-celebration";
import { BrandLogo } from "@/components/layout/brand-logo";
import { cn } from "@/lib/utils";

const INTRO_VIDEOS = [
  "/videos/good_generate_a_new_video_you.mp4",
  "/videos/generate_second_part_of_that_v.mp4",
  "/videos/good_but_in_bg_explane_using_w.mp4",
];

const SCENES = ["services", "build", "stack", "why", "start"] as const;
type SceneKey = (typeof SCENES)[number];

const SCENE_LABELS: Record<SceneKey, string> = {
  services: "Services",
  build: "Live Build",
  stack: "Stack",
  why: "Why Us",
  start: "Start",
};

const SCENE_URLS: Record<SceneKey, string> = {
  services: "codenesttech.in/services",
  build: "codenesttech.in/studio/build",
  stack: "codenesttech.in/tech-stack",
  why: "codenesttech.in/why-us",
  start: "codenesttech.in/quote",
};

const DURATIONS: Record<SceneKey, number> = {
  services: 7200,
  build: 6800,
  stack: 6200,
  why: 5400,
  start: 6500,
};

const SERVICES_PREVIEW = [
  {
    icon: Globe,
    title: "Web Apps & SaaS",
    desc: "Websites, dashboards & portals",
    tag: "Web",
    grad: "from-blue-600 to-sky-500",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    desc: "Android, iOS & React Native",
    tag: "Mobile",
    grad: "from-emerald-600 to-teal-500",
  },
  {
    icon: Database,
    title: "Backend & APIs",
    desc: "REST, GraphQL, Auth & DBs",
    tag: "API",
    grad: "from-indigo-600 to-violet-500",
  },
  {
    icon: Layers,
    title: "UI/UX & Frontend",
    desc: "Figma systems & fast UI",
    tag: "Design",
    grad: "from-violet-600 to-purple-500",
  },
  {
    icon: Cpu,
    title: "AI & Automation",
    desc: "Chatbots, agents & workflows",
    tag: "AI",
    grad: "from-orange-500 to-amber-500",
  },
  {
    icon: Cloud,
    title: "Cloud, QA & Care",
    desc: "AWS, Docker, Jenkins & QA",
    tag: "DevOps",
    grad: "from-cyan-600 to-blue-600",
  },
];

const SPRINT_STEPS = [
  { label: "UI Design System", meta: "14 screens synced", done: true },
  { label: "Payments & Auth", meta: "Stripe + JWT ready", done: true },
  { label: "AI Support Copilot", meta: "Streaming QA pass", done: true },
  { label: "Staging Release", meta: "preview.clientapp.in", live: true },
] as const;

const SPRINT_KPI = [
  { label: "Monthly Rev", val: "₹8.4L", delta: "+24%", tone: "text-emerald-600 dark:text-emerald-400" },
  { label: "Active Users", val: "14.2k", delta: "+18%", tone: "text-blue-600 dark:text-sky-400" },
  { label: "AI Resolved", val: "92%", delta: "Auto", tone: "text-violet-600 dark:text-violet-400" },
] as const;

const STACK_LAYERS = [
  {
    layer: "Frontend",
    dot: "bg-sky-500",
    tools: ["React", "Next.js", "TypeScript"],
  },
  {
    layer: "Backend",
    dot: "bg-indigo-500",
    tools: ["Node.js", "Python", "REST / GQL"],
  },
  {
    layer: "Mobile",
    dot: "bg-emerald-500",
    tools: ["React Native", "Android", "iOS"],
  },
  {
    layer: "Databases",
    dot: "bg-violet-500",
    tools: ["PostgreSQL", "MongoDB"],
  },
  {
    layer: "Cloud & CI/CD",
    dot: "bg-orange-500",
    tools: ["AWS", "Docker", "Jenkins"],
  },
  {
    layer: "Design & QA",
    dot: "bg-cyan-500",
    tools: ["Figma", "Automation QA"],
  },
];

const WHY_CARDS = [
  {
    icon: Zap,
    stat: "9 Services",
    desc: "Web, mobile, AI, QA & cloud under one roof",
    bar: "from-blue-600 to-sky-400",
    badge: "bg-blue-500/10 text-blue-600 dark:bg-sky-500/15 dark:text-sky-300",
  },
  {
    icon: Layers,
    stat: "8 Stages",
    desc: "Clear deliverables from discovery to launch",
    bar: "from-indigo-600 to-violet-500",
    badge: "bg-violet-500/10 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300",
  },
  {
    icon: Rocket,
    stat: "Weekly Demos",
    desc: "Live staging previews every sprint",
    bar: "from-orange-500 to-amber-400",
    badge: "bg-orange-500/10 text-orange-600 dark:bg-orange-500/15 dark:text-orange-300",
  },
  {
    icon: ShieldCheck,
    stat: "100% IP",
    desc: "Full repository & cloud ownership",
    bar: "from-emerald-600 to-teal-400",
    badge: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
];

const START_STEPS = [
  { num: "01", label: "Share Idea", icon: Mail },
  { num: "02", label: "Plan & Scope", icon: FileText },
  { num: "03", label: "Build Sprints", icon: Phone },
  { num: "04", label: "Launch Live", icon: Rocket },
];

const emptySubscribe = () => () => {};

export function HeroVisual() {
  const prefersReduced = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const dark = mounted && resolvedTheme === "dark";

  const [showIntroPopup, setShowIntroPopup] = React.useState(true);
  const [boomActive, setBoomActive] = React.useState(false);
  const [isPlayingVideos, setIsPlayingVideos] = React.useState(false);
  const [videoIndex, setVideoIndex] = React.useState(0);
  const [isMuted, setIsMuted] = React.useState(false);
  const [sceneIdx, setSceneIdx] = React.useState(0);
  const videoRefs = React.useRef<(HTMLVideoElement | null)[]>([]);
  const boomTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const scene = SCENES[sceneIdx];

  const triggerBoom = () => {
    setBoomActive(true);
    if (boomTimerRef.current) clearTimeout(boomTimerRef.current);
    boomTimerRef.current = setTimeout(() => {
      setBoomActive(false);
    }, 2800);
  };

  React.useEffect(() => {
    return () => {
      if (boomTimerRef.current) clearTimeout(boomTimerRef.current);
    };
  }, []);

  // Called directly from user click gesture so browser allows unmuted audio playback
  const startIntroWithSound = () => {
    setShowIntroPopup(false);
    triggerBoom();
    setIsMuted(false);
    setVideoIndex(0);
    setIsPlayingVideos(true);
    requestAnimationFrame(() => {
      const v = videoRefs.current[0];
      if (v) {
        v.muted = false;
        v.currentTime = 0;
        v.play().catch(() => {
          setIsMuted(true);
          v.muted = true;
          v.play().catch(() => {});
        });
      }
    });
  };

  React.useEffect(() => {
    if (!isPlayingVideos) return;
    INTRO_VIDEOS.forEach((_, idx) => {
      const v = videoRefs.current[idx];
      if (!v) return;
      v.muted = isMuted;
      if (idx === videoIndex) {
        if (v.paused) {
          v.currentTime = 0;
          const p = v.play();
          if (p !== undefined) {
            p.catch(() => {
              setIsMuted(true);
              v.muted = true;
              v.play().catch(() => {});
            });
          }
        }
      } else {
        v.pause();
      }
    });
  }, [videoIndex, isPlayingVideos, isMuted]);

  React.useEffect(() => {
    if (isPlayingVideos || showIntroPopup) return;
    const t = setTimeout(() => {
      setSceneIdx((i) => (i + 1) % SCENES.length);
    }, DURATIONS[scene]);
    return () => clearTimeout(t);
  }, [scene, isPlayingVideos, showIntroPopup]);

  const handleNextVideo = () => {
    if (videoIndex < INTRO_VIDEOS.length - 1) {
      setVideoIndex((prev) => prev + 1);
    } else {
      setIsPlayingVideos(false);
    }
  };

  const canvasBg = dark
    ? "bg-gradient-to-br from-[#0A1020] via-[#0E162B] to-[#141D36]"
    : "bg-gradient-to-br from-[#F8FAFC] via-white to-[#EEF2FF]";

  const tile = dark
    ? "border-white/[0.1] bg-[#131C34]/95 text-white"
    : "border-slate-200/90 bg-white text-slate-900 shadow-[0_6px_18px_-14px_rgba(15,23,42,0.16)]";

  const muted = dark ? "text-slate-400" : "text-slate-600";

  const renderScene = () => {
    if (scene === "services") {
      return (
        <div className={cn("flex h-full w-full flex-col justify-between p-4 sm:p-5", canvasBg)}>
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className={cn("text-sm sm:text-[16px] font-extrabold tracking-tight", dark ? "text-white" : "text-slate-900")}>
                End-to-End Services
              </h3>
              <p className={cn("text-[10px] sm:text-[11.5px]", muted)}>
                One team covering design, engineering, AI &amp; launch
              </p>
            </div>
            <span className={cn("hidden sm:inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold", dark ? "border-blue-400/25 bg-blue-500/10 text-sky-300" : "border-blue-200 bg-blue-50 text-blue-700")}>
              9 Capabilities
            </span>
          </div>

          <div className="mt-3 grid flex-1 grid-cols-1 sm:grid-cols-2 gap-2.5 min-h-0">
            {SERVICES_PREVIEW.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={cn("flex items-center gap-3 rounded-xl border px-3 py-2.5", tile)}
                >
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm",
                      item.grad
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[11.5px] sm:text-[12px] font-bold leading-tight">
                        {item.title}
                      </p>
                      <span className={cn("hidden sm:inline shrink-0 font-mono text-[9px] font-semibold uppercase", muted)}>
                        {item.tag}
                      </span>
                    </div>
                    <p className={cn("mt-0.5 truncate text-[10px]", muted)}>{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (scene === "build") {
      return (
        <div className={cn("flex h-full w-full flex-col gap-2.5 p-3 sm:p-3.5 overflow-hidden", canvasBg)}>
          {/* Compact Scene Header */}
          <div className="flex shrink-0 items-center justify-between gap-2">
            <div className="min-w-0">
              <h3 className={cn("truncate text-[13px] sm:text-[14.5px] font-extrabold tracking-tight leading-tight", dark ? "text-white" : "text-slate-900")}>
                Live Client Sprint
              </h3>
              <p className={cn("truncate text-[9.5px] sm:text-[10.5px]", muted)}>
                Week 03 · Real-time product build &amp; staging preview
              </p>
            </div>
            <span className={cn("inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9px] sm:text-[9.5px] font-bold", dark ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-300" : "border-emerald-200 bg-emerald-50 text-emerald-700")}>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Staging Live
            </span>
          </div>

          {/* 2-Column Live Product UI + Sprint Feed */}
          <div className="grid flex-1 min-h-0 grid-cols-12 gap-2.5 overflow-hidden">
            {/* Left: Live Client Web App Preview Frame */}
            <div className={cn("col-span-12 sm:col-span-7 flex min-h-0 flex-col justify-between overflow-hidden rounded-xl border", dark ? "border-white/10 bg-[#0D1528]" : "border-slate-200/95 bg-white shadow-sm")}>
              {/* Mini App Chrome */}
              <div className={cn("flex shrink-0 items-center justify-between border-b px-2.5 py-1.5", dark ? "border-white/[0.08] bg-white/[0.03]" : "border-slate-100 bg-slate-50/90")}>
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-gradient-to-br from-[#1E3A8A] to-blue-600 text-[8px] font-extrabold text-white">
                    C
                  </span>
                  <span className={cn("truncate text-[9.5px] font-bold", dark ? "text-white" : "text-slate-900")}>
                    ClientApp
                  </span>
                  <span className={cn("hidden sm:inline rounded px-1.5 py-0.5 font-mono text-[7.5px] font-semibold", dark ? "bg-blue-500/15 text-sky-300" : "bg-blue-50 text-blue-700")}>
                    Overview
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[8px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  v3.2
                </span>
              </div>

              {/* Mini KPI Grid inside Client App */}
              <div className="grid shrink-0 grid-cols-3 gap-1.5 px-2.5 pt-2">
                {SPRINT_KPI.map((kpi) => (
                  <div
                    key={kpi.label}
                    className={cn(
                      "rounded-lg border px-2 py-1.5",
                      dark ? "border-white/[0.08] bg-white/[0.03]" : "border-slate-200/80 bg-slate-50/60"
                    )}
                  >
                    <p className={cn("truncate text-[7.5px] font-medium", muted)}>{kpi.label}</p>
                    <div className="mt-0.5 flex items-baseline justify-between gap-1">
                      <span className={cn("font-heading text-[11px] sm:text-[12px] font-extrabold leading-none", dark ? "text-white" : "text-slate-900")}>
                        {kpi.val}
                      </span>
                      <span className={cn("font-mono text-[7.5px] font-bold", kpi.tone)}>
                        {kpi.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mini Analytics Chart Visual */}
              <div className="mx-2.5 my-1.5 flex flex-1 min-h-0 flex-col justify-between rounded-lg border border-dashed border-slate-200/90 bg-gradient-to-b from-blue-50/50 to-transparent p-2 dark:border-white/10 dark:from-blue-500/[0.06]">
                <div className="flex items-center justify-between text-[8px]">
                  <span className={cn("font-semibold", dark ? "text-slate-300" : "text-slate-700")}>
                    Live Growth &amp; API Traffic
                  </span>
                  <span className="font-mono font-semibold text-blue-600 dark:text-sky-400">
                    38ms avg
                  </span>
                </div>
                <svg viewBox="0 0 240 54" className="mt-1 h-10 w-full overflow-visible" aria-hidden="true">
                  <defs>
                    <linearGradient id="liveBuildChartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 44 C25 40, 42 30, 68 33 C92 36, 108 18, 136 22 C162 25, 185 10, 212 12 C224 13, 232 6, 240 4 L240 54 L0 54 Z"
                    fill="url(#liveBuildChartGrad)"
                  />
                  <path
                    d="M0 44 C25 40, 42 30, 68 33 C92 36, 108 18, 136 22 C162 25, 185 10, 212 12 C224 13, 232 6, 240 4"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="240" cy="4" r="3" fill="#EA580C" />
                </svg>
              </div>

              {/* Mini App Bottom Strip */}
              <div className={cn("flex shrink-0 items-center justify-between border-t px-2.5 py-1 font-mono text-[8px]", dark ? "border-white/[0.08] bg-black/20 text-slate-400" : "border-slate-100 bg-slate-50/80 text-slate-500")}>
                <span>staging.clientapp.in</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">Lighthouse 99</span>
              </div>
            </div>

            {/* Right: Live Sprint Milestone Stream */}
            <div className={cn("hidden sm:flex sm:col-span-5 min-h-0 flex-col justify-between rounded-xl border p-2.5 overflow-hidden", dark ? "border-white/10 bg-[#11192E]" : "border-slate-200/95 bg-white shadow-sm")}>
              <div className="flex shrink-0 items-center justify-between gap-1">
                <span className={cn("text-[9.5px] font-bold", dark ? "text-white" : "text-slate-900")}>
                  Sprint Stream
                </span>
                <span className="font-mono text-[8px] font-bold text-blue-600 dark:text-sky-400">
                  {SPRINT_STEPS.length}/{SPRINT_STEPS.length} Ready
                </span>
              </div>

              {/* Animated Sprint Steps */}
              <div className="my-1 flex-1 min-h-0 flex flex-col justify-center gap-1.5">
                {SPRINT_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.label}
                    initial={prefersReduced ? false : { opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: prefersReduced ? 0 : idx * 0.12 }}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-lg border px-2 py-1.5",
                      "live" in step && step.live
                        ? dark
                          ? "border-emerald-400/30 bg-emerald-500/10"
                          : "border-emerald-200 bg-emerald-50/80"
                        : dark
                          ? "border-white/[0.08] bg-white/[0.03]"
                          : "border-slate-200/80 bg-slate-50/70"
                    )}
                  >
                    <div className="min-w-0">
                      <p className={cn("truncate text-[9px] font-bold leading-tight", dark ? "text-slate-100" : "text-slate-900")}>
                        {step.label}
                      </p>
                      <p className={cn("truncate font-mono text-[7.5px]", muted)}>{step.meta}</p>
                    </div>
                    {"live" in step && step.live ? (
                      <span className="shrink-0 rounded-full bg-emerald-500 px-1.5 py-0.5 text-[7px] font-bold uppercase text-white">
                        Live
                      </span>
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Bottom PR Summary */}
              <div className={cn("flex shrink-0 items-center justify-between border-t pt-1.5 font-mono text-[7.5px]", dark ? "border-white/10 text-slate-400" : "border-slate-100 text-slate-500")}>
                <span>PR #48 merged</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">0 issues</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (scene === "stack") {
      return (
        <div className={cn("flex h-full w-full flex-col justify-between p-4 sm:p-5", canvasBg)}>
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className={cn("text-sm sm:text-[16px] font-extrabold tracking-tight", dark ? "text-white" : "text-slate-900")}>
                Verified Tech Stack
              </h3>
              <p className={cn("text-[10px] sm:text-[11.5px]", muted)}>
                Modern frameworks built to scale &amp; maintain
              </p>
            </div>
            <Code2 className="h-4 w-4 text-blue-600 dark:text-sky-400" />
          </div>

          <div className="mt-3 grid flex-1 grid-cols-2 sm:grid-cols-3 gap-2.5 min-h-0">
            {STACK_LAYERS.map((group) => (
              <div key={group.layer} className={cn("flex flex-col justify-between rounded-xl border p-3", tile)}>
                <div className="flex items-center gap-2">
                  <span className={cn("h-2 w-2 rounded-full", group.dot)} />
                  <p className="text-[11.5px] font-extrabold">{group.layer}</p>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {group.tools.map((t) => (
                    <span
                      key={t}
                      className={cn(
                        "rounded-md px-2 py-0.5 text-[9.5px] font-semibold",
                        dark ? "bg-white/[0.06] text-slate-200" : "bg-slate-100 text-slate-700"
                      )}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (scene === "why") {
      return (
        <div className={cn("flex h-full w-full flex-col justify-between p-4 sm:p-5", canvasBg)}>
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className={cn("text-sm sm:text-[16px] font-extrabold tracking-tight", dark ? "text-white" : "text-slate-900")}>
                Why Choose CodeNestTech
              </h3>
              <p className={cn("text-[10px] sm:text-[11.5px]", muted)}>
                Built for clarity, speed, and long-term ownership
              </p>
            </div>
            <Sparkles className="h-4 w-4 text-orange-500" />
          </div>

          <div className="mt-3 grid flex-1 grid-cols-2 gap-3 min-h-0">
            {WHY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.stat}
                  className={cn("relative flex flex-col justify-center gap-2 overflow-hidden rounded-xl border px-4 py-3.5", tile)}
                >
                  <span className={cn("absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r", card.bar)} />
                  <div className="flex items-center gap-2.5">
                    <span className={cn("inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg", card.badge)}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="font-heading text-base sm:text-lg font-extrabold leading-none">
                      {card.stat}
                    </p>
                  </div>
                  <p className={cn("text-[10.5px] sm:text-[11px] leading-snug", muted)}>{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    return (
      <div className={cn("flex h-full w-full flex-col items-center justify-between p-5 text-center", canvasBg)}>
        <div>
          <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider", dark ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300" : "border-emerald-200 bg-emerald-50 text-emerald-700")}>
            <CheckCircle2 className="h-3 w-3" /> Start Your Project
          </span>
          <h3 className={cn("mt-2.5 text-base sm:text-lg font-extrabold tracking-tight", dark ? "text-white" : "text-slate-900")}>
            From Idea to Production, Every Sprint
          </h3>
          <p className={cn("mt-1 text-[11px]", muted)}>
            Hire a team that can build your business end to end.
          </p>
        </div>

        <div className="grid w-full grid-cols-4 gap-2.5">
          {START_STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.num} className={cn("rounded-xl border p-2.5 sm:p-3", tile)}>
                <Icon className="mx-auto h-4 w-4 text-blue-600 dark:text-sky-400" />
                <p className="mt-1.5 font-mono text-[9px] font-bold text-orange-600 dark:text-orange-400">
                  {s.num}
                </p>
                <p className="text-[9.5px] sm:text-[11px] font-bold leading-tight">{s.label}</p>
              </div>
            );
          })}
        </div>

        <Link
          href="/quote"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1E3A8A] via-blue-600 to-violet-600 px-5 py-2 text-xs font-bold text-white shadow-md transition hover:opacity-95"
        >
          Get a Project Quote
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    );
  };

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: studioEase }}
      className="relative mx-auto w-full max-w-[640px] select-none py-4"
    >
      {/* Subtle Ambient Aura behind MacBook */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 -top-4 bottom-4 rounded-[44px]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(30,58,138,0.18) 0%, rgba(124,58,237,0.11) 50%, transparent 76%)",
        }}
      />

      {/* Subtle Floating Badge — Top Right */}
      <div
        aria-hidden="true"
        className={cn(
          "hidden sm:inline-flex absolute -top-2 -right-2 z-30 items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold shadow-card backdrop-blur-md",
          dark
            ? "border-white/15 bg-[#10182C]/90 text-slate-200"
            : "border-slate-200/90 bg-white/95 text-slate-800"
        )}
      >
        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
        <span>Weekly Live Staging Demos</span>
      </div>

      {/* Subtle Floating Badge — Bottom Left */}
      <div
        aria-hidden="true"
        className={cn(
          "hidden sm:inline-flex absolute -bottom-1 -left-3 z-30 items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold shadow-card backdrop-blur-md",
          dark
            ? "border-white/15 bg-[#10182C]/90 text-slate-200"
            : "border-slate-200/90 bg-white/95 text-slate-800"
        )}
      >
        <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600" />
        <span>Web · Mobile · AI · Cloud</span>
      </div>

      {/* MacBook Lid Frame */}
      <div className="relative mx-auto w-[98%] sm:w-[97%] rounded-t-[14px] sm:rounded-t-[18px] bg-gradient-to-b from-[#B6C2D2] via-[#8F9DB2] to-[#64748B] p-[3px] sm:p-[4px] pb-[2px] shadow-[0_24px_56px_rgba(15,23,42,0.18)] dark:from-[#434B59] dark:via-[#262C37] dark:to-[#11151E] dark:shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        {/* Clean Edge-to-Edge 16:10 Display */}
        <div
          className={cn(
            "relative aspect-[16/10] w-full overflow-hidden rounded-[11px] sm:rounded-[14px]",
            isPlayingVideos ? "bg-black" : dark ? "bg-[#0A1020]" : "bg-[#F8FAFC]"
          )}
        >
          {isPlayingVideos ? (
            <div className="relative h-full w-full bg-black overflow-hidden">
              {INTRO_VIDEOS.map((src, idx) => (
                <video
                  key={src}
                  ref={(el) => {
                    videoRefs.current[idx] = el;
                  }}
                  src={src}
                  preload="auto"
                  muted={isMuted}
                  playsInline
                  onEnded={() => {
                    if (idx === videoIndex) handleNextVideo();
                  }}
                  onError={() => {
                    if (idx === videoIndex) handleNextVideo();
                  }}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-150",
                    idx === videoIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  )}
                />
              ))}

              {/* Floating Top Controls Overlay */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between bg-gradient-to-b from-black/65 via-black/25 to-transparent px-2.5 pt-2 pb-4 sm:px-3.5 sm:pt-2.5 sm:pb-6">
                <div className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2 py-0.5 sm:px-2.5 sm:py-1 backdrop-blur-sm">
                  <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-sky-500" />
                  </span>
                  <span className="font-mono text-[8.5px] sm:text-[10.5px] font-semibold text-white">
                    Intro {videoIndex + 1}/{INTRO_VIDEOS.length}
                  </span>
                </div>

                <div className="pointer-events-auto flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    className="flex items-center gap-1 rounded-full border border-white/15 bg-black/50 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[8.5px] sm:text-[10px] font-medium text-white backdrop-blur-sm transition hover:bg-black/75 cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="h-3 w-3 text-rose-400" />
                    ) : (
                      <Volume2 className="h-3 w-3 text-emerald-400" />
                    )}
                    <span>{isMuted ? "Muted" : "Sound On"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPlayingVideos(false)}
                    className="flex items-center gap-1 rounded-full bg-sky-500 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[8.5px] sm:text-[10px] font-bold text-slate-950 shadow-md transition hover:bg-sky-400 cursor-pointer"
                  >
                    <span>Skip</span>
                    <SkipForward className="h-2.5 w-2.5" />
                  </button>
                </div>
              </div>

              {/* Floating Bottom Progress Dots */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-center justify-center gap-1.5 bg-gradient-to-t from-black/60 via-black/20 to-transparent pt-4 pb-2">
                {INTRO_VIDEOS.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setVideoIndex(idx)}
                    aria-label={`Play intro video ${idx + 1}`}
                    className="pointer-events-auto py-1 cursor-pointer"
                  >
                    <span
                      className={cn(
                        "block h-1 rounded-full transition-all duration-300",
                        idx === videoIndex
                          ? "w-7 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]"
                          : idx < videoIndex
                            ? "w-3 bg-white/75"
                            : "w-3 bg-white/35 hover:bg-white/60"
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex h-full w-full flex-col overflow-hidden">
              {/* Top Browser / Studio Chrome Bar */}
              <div
                className={cn(
                  "flex shrink-0 items-center justify-between gap-2 border-b px-3.5 py-2",
                  dark ? "border-white/10 bg-[#0F172A]" : "border-slate-200 bg-white"
                )}
              >
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                </div>

                <div
                  className={cn(
                    "flex max-w-[260px] flex-1 items-center justify-center gap-1.5 truncate rounded-md border px-2.5 py-0.5 font-mono text-[9px] sm:text-[10px]",
                    dark
                      ? "border-white/10 bg-white/[0.04] text-slate-300"
                      : "border-slate-200 bg-slate-50 text-slate-600"
                  )}
                >
                  <Lock className="h-2.5 w-2.5 shrink-0 text-emerald-500" />
                  <span className="truncate">{SCENE_URLS[scene]}</span>
                </div>

                <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[9px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Live
                </span>
              </div>

              {/* Active Scene Body */}
              <div className="relative flex-1 min-h-0 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={scene}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="h-full w-full"
                  >
                    {renderScene()}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interactive Bottom Tab Bar */}
              <div
                className={cn(
                  "flex shrink-0 items-center justify-between gap-2 border-t px-3 py-1.5",
                  dark ? "border-white/10 bg-[#0F172A]" : "border-slate-200 bg-white"
                )}
              >
                <button
                  type="button"
                  onClick={startIntroWithSound}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[8.5px] sm:text-[9.5px] font-semibold transition cursor-pointer",
                    dark
                      ? "bg-sky-500/15 text-sky-400 hover:bg-sky-500/25"
                      : "bg-sky-50 text-sky-700 hover:bg-sky-100"
                  )}
                >
                  <Play className="h-2.5 w-2.5" />
                  <span>Intro Video</span>
                </button>

                <div className="flex items-center gap-1">
                  {SCENES.map((key, i) => {
                    const active = sceneIdx === i;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSceneIdx(i)}
                        className={cn(
                          "rounded-full px-2 sm:px-2.5 py-0.5 text-[8px] sm:text-[9.5px] font-semibold transition cursor-pointer",
                          active
                            ? "bg-gradient-to-r from-[#1E3A8A] via-blue-600 to-violet-600 text-white shadow-sm"
                            : dark
                              ? "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                              : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                        )}
                      >
                        {SCENE_LABELS[key]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Subtle Diagonal Glass Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "linear-gradient(125deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 30%, transparent 55%)",
            }}
          />
        </div>
      </div>

      {/* Boom / Confetti Celebration & Welcome Popup rendered in a Portal so they center over the full viewport, never trapped inside the laptop frame */}
      {mounted &&
        createPortal(
          <>
            <FireworksCelebration active={boomActive} loop={false} />
            <AnimatePresence>
              {showIntroPopup && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={startIntroWithSound}
                  className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 sm:p-6 backdrop-blur-sm"
                >
                  <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="intro-popup-title"
                    onClick={(e) => e.stopPropagation()}
                    initial={{ opacity: 0, scale: 0.94, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 8 }}
                    transition={{ duration: 0.22, ease: studioEase }}
                    className={cn(
                      "relative flex w-full max-w-[400px] sm:max-w-[420px] flex-col items-center rounded-3xl border px-7 pt-10 pb-8 sm:px-9 sm:pt-11 sm:pb-9 text-center shadow-[0_24px_70px_-20px_rgba(11,18,32,0.45)]",
                      dark
                        ? "border-white/15 bg-[#0D1426] text-white"
                        : "border-slate-200 bg-white text-slate-900"
                    )}
                  >
                    {/* Close icon positioned concentrically with card corner radius */}
                    <button
                      type="button"
                      aria-label="Close welcome dialog"
                      onClick={startIntroWithSound}
                      className={cn(
                        "absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full transition cursor-pointer",
                        dark
                          ? "text-slate-400 hover:bg-white/10 hover:text-white"
                          : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                      )}
                    >
                      <X className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                    </button>

                    <div className="flex w-full justify-center">
                      <BrandLogo size="lg" className="justify-center" />
                    </div>

                    <div className="mt-6 flex w-full flex-col items-center">
                      <h2
                        id="intro-popup-title"
                        className="w-full font-heading text-[22px] sm:text-[24px] font-extrabold tracking-tight leading-tight text-balance"
                      >
                        Welcome to CodeNestTech
                      </h2>
                      <p className={cn("mt-2.5 max-w-[320px] text-sm leading-relaxed text-balance", muted)}>
                        Grow your business with us. From idea to launch, we build digital products ready to scale.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={startIntroWithSound}
                      className="btn-shine mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C2410C] px-6 text-sm font-bold text-white shadow-[0_10px_22px_-8px_rgba(194,65,12,0.55)] transition hover:-translate-y-0.5 hover:bg-[#9A3412] active:scale-[0.99] cursor-pointer"
                    >
                      <span>Let&apos;s Discuss Your Business</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </>,
          document.body
        )}

      {/* MacBook Hinge Seam */}
      <div
        aria-hidden="true"
        className="relative mx-auto h-[3px] sm:h-[4px] w-[97%] sm:w-[95%] bg-gradient-to-b from-[#334155] via-[#64748B] to-[#94A3B8] dark:from-[#090B0F] dark:via-[#1C212C] dark:to-[#2B313F]"
      />

      {/* Brushed Aluminum Base Chassis with Thumb-Lift Notch */}
      <div className="relative mx-auto w-full">
        <div className="relative h-[10px] sm:h-[13px] w-full overflow-hidden rounded-t-[2px] rounded-b-[14px] sm:rounded-b-[18px] border-t border-white/60 bg-gradient-to-b from-[#CBD5E1] via-[#94A3B8] to-[#64748B] shadow-[0_18px_36px_rgba(15,23,42,0.20)] dark:border-white/25 dark:from-[#4B5563] dark:via-[#2F3642] dark:to-[#111827] dark:shadow-[0_14px_30px_rgba(0,0,0,0.65)]">
          <div
            aria-hidden="true"
            className="mx-auto h-[4px] sm:h-[5px] w-[14%] min-w-[44px] max-w-[82px] rounded-b-full border-x border-b border-slate-600/30 bg-[#64748B]/75 shadow-inner dark:border-white/10 dark:bg-[#181C24]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-[1px] h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-white/30"
          />
        </div>

        {/* Grounding Contact Shadow */}
        <div
          aria-hidden="true"
          className="mx-auto mt-[2px] h-[10px] w-[88%] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(15,23,42,0.24) 0%, rgba(15,23,42,0.06) 55%, transparent 80%)",
          }}
        />
      </div>
    </motion.div>
  );
}
