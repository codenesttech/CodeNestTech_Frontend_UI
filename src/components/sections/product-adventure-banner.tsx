"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useTheme } from "next-themes";
import { FireworksCelebration } from "@/components/motion/fireworks-celebration";

interface DevQuote {
  text: string;
  author: string;
}

interface Stage {
  id: "plan" | "build" | "launch";
  label: string;
  title: string;
  detail: string;
  bubbleLine1: string;
  bubbleLine2: string;
  positionClass: string;
  jumpPct: number;
  range: [number, number];
}

const ENGINEERING_QUOTES: DevQuote[] = [
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Clean code always looks like it was written by someone who cares.", author: "Robert C. Martin" },
  { text: "The best way to predict the future is to implement it.", author: "David Heinemeier Hansson" },
  { text: "Before software can be reusable, it first has to be usable.", author: "Ralph Johnson" },
  { text: "The function of good software is to make the complex appear to be simple.", author: "Grady Booch" },
  { text: "In software, the most important thing is the interface. Everything else is implementation detail.", author: "Scott Meyers" },
  { text: "First make it possible. Then make it beautiful. Then make it fast.", author: "Michael Nygard" },
  { text: "Good software, like wine, takes time.", author: "Joel Spolsky" },
  { text: "The most powerful tool we have as developers is automation.", author: "Scott Hanselman" },
  { text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler" },
  { text: "Every line of code is a hypothesis.", author: "Michael Feathers" },
  { text: "If it's not tested, it's broken.", author: "Bruce Eckel" },
  { text: "Technology is best when it brings people together.", author: "Matt Mullenweg" },
  { text: "An API that isn't comprehensible isn't usable.", author: "James Gosling" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
  { text: "The only way to go fast is to go well.", author: "Robert C. Martin" },
];

const WISDOM_ACCENT_COLORS = [
  "#2563EB",
  "#7C3AED",
  "#0284C7",
  "#059669",
  "#D97706",
  "#4F46E5",
  "#0EA5E9",
  "#C2410C",
];

const QUOTE_LS_KEY = "codenesttech_quote_queue";

function shuffleIndices(arr: number[]): number[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getOrInitQuoteQueue(): number[] {
  try {
    const raw = window.localStorage.getItem(QUOTE_LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  const fresh = shuffleIndices(ENGINEERING_QUOTES.map((_, i) => i));
  try {
    window.localStorage.setItem(QUOTE_LS_KEY, JSON.stringify(fresh));
  } catch {
    // ignore
  }
  return fresh;
}

function consumeNextQuote(currentText = ""): DevQuote {
  let queue = getOrInitQuoteQueue();
  let idx = queue.shift() ?? 0;
  if (queue.length === 0) queue = shuffleIndices(ENGINEERING_QUOTES.map((_, i) => i));
  let picked = ENGINEERING_QUOTES[idx] || ENGINEERING_QUOTES[0];
  if (currentText && picked.text === currentText && ENGINEERING_QUOTES.length > 1) {
    idx = queue.shift() ?? 1;
    if (queue.length === 0) queue = shuffleIndices(ENGINEERING_QUOTES.map((_, i) => i));
    picked = ENGINEERING_QUOTES[idx] || ENGINEERING_QUOTES[1];
  }
  try {
    window.localStorage.setItem(QUOTE_LS_KEY, JSON.stringify(queue));
  } catch {
    // ignore
  }
  return picked;
}

function EngineeringWisdomStrip({ dark }: { dark: boolean }) {
  const [quote, setQuote] = React.useState<DevQuote>(ENGINEERING_QUOTES[0]);
  const [accentIdx, setAccentIdx] = React.useState(0);

  const accent = WISDOM_ACCENT_COLORS[accentIdx];

  const advanceQuote = React.useCallback(() => {
    setQuote((prev) => consumeNextQuote(prev.text));
    setAccentIdx((i) => (i + 1) % WISDOM_ACCENT_COLORS.length);
  }, []);

  React.useEffect(() => {
    const timer = window.setTimeout(advanceQuote, 5200);
    return () => window.clearTimeout(timer);
  }, [quote, advanceQuote]);

  return (
    <div className="mx-auto mt-5 w-full max-w-3xl">
      <div className="mb-3.5 flex items-center justify-center gap-3 sm:mb-4 sm:gap-5">
        <div
          className="h-px flex-1"
          style={{
            background: dark
              ? "linear-gradient(to right, transparent, rgba(96, 165, 250, 0.35), rgba(255, 255, 255, 0.1))"
              : "linear-gradient(to right, transparent, rgba(30, 58, 138, 0.28), rgba(15, 23, 42, 0.08))",
          }}
        />
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[2.5px] transition-all duration-300 ${
            dark
              ? "border-blue-400/25 bg-blue-500/10 text-sky-300"
              : "border-blue-200 bg-white/90 text-[#1E3A8A] shadow-xs"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current opacity-85" />
          Engineering Wisdom
        </span>
        <div
          className="h-px flex-1"
          style={{
            background: dark
              ? "linear-gradient(to left, transparent, rgba(167, 139, 250, 0.35), rgba(255, 255, 255, 0.1))"
              : "linear-gradient(to left, transparent, rgba(124, 58, 237, 0.28), rgba(15, 23, 42, 0.08))",
          }}
        />
      </div>

      <motion.div
        onClick={advanceQuote}
        whileTap={{ scale: 0.99 }}
        className="group relative flex cursor-pointer select-none flex-col items-center px-3 text-center"
        title="Click to see another quote"
      >
        <div className="mb-2">
          <span
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border shadow-xs transition-all duration-500 sm:h-8 sm:w-8"
            style={{
              backgroundColor: `${accent}16`,
              borderColor: `${accent}42`,
              color: accent,
            }}
          >
            <Quote className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
          </span>
        </div>

        <div className="relative flex min-h-[60px] w-full items-center justify-center sm:min-h-[52px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={quote.text}
              initial={{ opacity: 0, y: 10, filter: "blur(3px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(3px)" }}
              transition={{ duration: 0.32, ease: "easeOut" }}
            >
              <blockquote
                className={`text-[15px] font-medium italic leading-[1.6] tracking-tight sm:text-[17px] md:text-[18px] ${
                  dark ? "text-slate-200" : "text-slate-800"
                }`}
              >
                &ldquo;{quote.text}&rdquo;
              </blockquote>

              <div className="mt-2.5 flex items-center justify-center gap-2.5">
                <span
                  className="inline-block h-[1.5px] w-5 rounded-full transition-all duration-500 sm:w-7"
                  style={{ backgroundColor: accent }}
                />
                <span
                  className="text-xs font-bold tracking-wide transition-colors duration-500 sm:text-sm"
                  style={{ color: accent }}
                >
                  {quote.author}
                </span>
                <span
                  className="inline-block h-[1.5px] w-5 rounded-full transition-all duration-500 sm:w-7"
                  style={{ backgroundColor: accent }}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

const STAGES: Stage[] = [
  {
    id: "plan",
    label: "PLAN & UX",
    title: "Plan & UX",
    detail: "Discovery, Wireframes & UI/UX",
    bubbleLine1: "Discovery, Wireframes",
    bubbleLine2: "& UI/UX Design >",
    positionClass: "left-[14%] sm:left-[18%]",
    jumpPct: 20,
    range: [0, 38],
  },
  {
    id: "build",
    label: "BUILD",
    title: "Build",
    detail: "Web, Mobile, Backend & AI",
    bubbleLine1: "Web, Mobile, APIs",
    bubbleLine2: "& AI Engineering >",
    positionClass: "left-[43%] sm:left-[50%]",
    jumpPct: 50,
    range: [38, 68],
  },
  {
    id: "launch",
    label: "LAUNCH",
    title: "Launch",
    detail: "QA, Cloud CI/CD & Support",
    bubbleLine1: "QA Tested, Cloud",
    bubbleLine2: "& Launched Live >",
    positionClass: "left-[71%] sm:left-[81%]",
    jumpPct: 78,
    range: [68, 101],
  },
];

const LOOP_DURATION_MS = 16000;

function PixelCloud({
  dark,
  className = "",
  variant = "wide",
}: {
  dark: boolean;
  className?: string;
  variant?: "wide" | "puff";
}) {
  const modeKey = dark ? "dark" : "light";
  const gradId = variant === "puff" ? `cntCloudPuff-${modeKey}` : `cntCloudWide-${modeKey}`;
  const topColor = dark ? "#7DD3FC" : "#FFFFFF";
  const midColor = dark ? "#33486E" : "#F8FAFC";
  const bottomColor = dark ? "#17223B" : "#DCEBF7";

  if (variant === "puff") {
    return (
      <svg
        viewBox="0 0 180 86"
        className={`h-auto w-36 sm:w-44 ${
          dark
            ? "opacity-65 drop-shadow-[0_10px_22px_rgba(56,189,248,0.15)]"
            : "opacity-95 drop-shadow-[0_10px_18px_rgba(148,163,184,0.28)]"
        } ${className}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={topColor} stopOpacity={dark ? 0.65 : 1} />
            <stop offset="52%" stopColor={midColor} stopOpacity={dark ? 0.85 : 1} />
            <stop offset="100%" stopColor={bottomColor} stopOpacity={dark ? 0.95 : 1} />
          </linearGradient>
        </defs>
        <path
          d="M36 70 C20 70 10 60 10 47 C10 35 20 26 32 26 C37 14 50 6 66 6 C84 6 98 16 103 30 C108 26 115 24 122 24 C138 24 150 35 151 49 C162 50 170 58 170 66 C170 72 162 74 150 74 L40 74 C38 74 37 72 36 70 Z"
          fill={`url(#${gradId})`}
        />
        <ellipse
          cx="68"
          cy="24"
          rx="22"
          ry="11"
          fill={dark ? "rgba(186,230,253,0.24)" : "rgba(255,255,255,0.85)"}
        />
        <ellipse
          cx="122"
          cy="37"
          rx="16"
          ry="8"
          fill={dark ? "rgba(165,180,252,0.18)" : "rgba(255,255,255,0.75)"}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 100"
      className={`h-auto w-48 sm:w-60 ${
        dark
          ? "opacity-70 drop-shadow-[0_12px_24px_rgba(56,189,248,0.16)]"
          : "opacity-95 drop-shadow-[0_12px_20px_rgba(148,163,184,0.3)]"
      } ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={topColor} stopOpacity={dark ? 0.65 : 1} />
          <stop offset="52%" stopColor={midColor} stopOpacity={dark ? 0.85 : 1} />
          <stop offset="100%" stopColor={bottomColor} stopOpacity={dark ? 0.95 : 1} />
        </linearGradient>
      </defs>
      <path
        d="M34 82 C17 82 6 71 6 57 C6 45 15 35 27 33 C31 19 44 10 60 10 C70 10 79 14 86 20 C95 9 110 3 127 3 C151 3 171 18 176 38 C181 35 188 33 195 33 C214 33 228 46 228 63 C234 65 236 70 236 74 C236 80 228 84 214 84 L42 84 C38 84 36 83 34 82 Z"
        fill={`url(#${gradId})`}
      />
      <ellipse
        cx="126"
        cy="22"
        rx="34"
        ry="14"
        fill={dark ? "rgba(186,230,253,0.26)" : "rgba(255,255,255,0.9)"}
      />
      <ellipse
        cx="62"
        cy="26"
        rx="20"
        ry="10"
        fill={dark ? "rgba(165,180,252,0.18)" : "rgba(255,255,255,0.8)"}
      />
      <ellipse
        cx="192"
        cy="48"
        rx="18"
        ry="9"
        fill={dark ? "rgba(148,163,184,0.16)" : "rgba(255,255,255,0.75)"}
      />
    </svg>
  );
}

function PixelCoderCat({ stepFrame }: { stepFrame: number }) {
  return (
    <svg
      viewBox="0 0 22 24"
      className="h-[78px] w-[70px] drop-shadow-[0_4px_6px_rgba(0,0,0,0.32)] sm:h-[92px] sm:w-[82px]"
      shapeRendering="crispEdges"
      aria-label="Cute pixel coder cat walking across the build journey"
    >
      <rect x="5" y="22" width="11" height="2" fill="rgba(0,0,0,0.26)" />
      <rect x="2" y={stepFrame === 0 ? 15 : 14} width="2" height="2" fill="#D97706" />
      <rect x="1" y={stepFrame === 0 ? 13 : 11} width="2" height="3" fill="#F59E0B" />
      <rect x="1" y={stepFrame === 0 ? 12 : 10} width="1" height="1" fill="#FEF3C7" />
      <rect x="9" y="0" width="4" height="1" fill="#4C1D95" />
      <rect x="8" y="1" width="6" height="2" fill="#6D28D9" />
      <rect x="10" y="2" width="2" height="1" fill="#FBBF24" />
      <rect x="5" y="3" width="12" height="2" fill="#5B21B6" />
      <rect x="6" y="4" width="10" height="1" fill="#00D4FF" />
      <rect x="5" y="4" width="2" height="2" fill="#F59E0B" />
      <rect x="6" y="5" width="1" height="1" fill="#FDE68A" />
      <rect x="14" y="4" width="2" height="2" fill="#F59E0B" />
      <rect x="14" y="5" width="1" height="1" fill="#FDE68A" />
      <rect x="5" y="5" width="11" height="6" fill="#FBBF24" />
      <rect x="6" y="6" width="9" height="4" fill="#FDE68A" />
      <rect x="9" y="5" width="1" height="1" fill="#B45309" />
      <rect x="11" y="5" width="1" height="1" fill="#B45309" />
      <rect x="7" y="7" width="2" height="2" fill="#0F172A" />
      <rect x="7" y="7" width="1" height="1" fill="#FFFFFF" />
      <rect x="12" y="7" width="2" height="2" fill="#0F172A" />
      <rect x="12" y="7" width="1" height="1" fill="#FFFFFF" />
      <rect x="6" y="9" width="2" height="1" fill="#FB7185" />
      <rect x="13" y="9" width="2" height="1" fill="#FB7185" />
      <rect x="10" y="8" width="1" height="1" fill="#F43F5E" />
      <rect x="9" y="9" width="3" height="1" fill="#92400E" />
      <rect x="5" y="11" width="11" height="1" fill="#00D4FF" />
      <rect x="5" y="12" width="11" height="6" fill="#6D28D9" />
      <rect x="6" y="12" width="9" height="5" fill="#7C3AED" />
      <rect x="10" y="13" width="1" height="1" fill="#FDE047" />
      <rect x="10" y="15" width="1" height="1" fill="#FDE047" />
      <rect x={stepFrame === 0 ? 15 : 14} y="13" width="2" height="2" fill="#FDE68A" />
      <rect x="17" y="11" width="4" height="4" fill="#0EA5E9" />
      <rect x="18" y="12" width="2" height="2" fill="#67E8F9" />
      <rect x="18" y="12" width="1" height="1" fill="#FFFFFF" />
      {stepFrame === 0 ? (
        <>
          <rect x="6" y="18" width="3" height="3" fill="#F59E0B" />
          <rect x="6" y="21" width="4" height="1" fill="#FEF3C7" />
          <rect x="12" y="18" width="3" height="2" fill="#D97706" />
          <rect x="12" y="20" width="3" height="1" fill="#FEF3C7" />
        </>
      ) : (
        <>
          <rect x="7" y="18" width="3" height="2" fill="#D97706" />
          <rect x="7" y="20" width="3" height="1" fill="#FEF3C7" />
          <rect x="11" y="18" width="3" height="3" fill="#F59E0B" />
          <rect x="11" y="21" width="4" height="1" fill="#FEF3C7" />
        </>
      )}
    </svg>
  );
}

function PixelTree({ dark, tall = false }: { dark: boolean; tall?: boolean }) {
  return (
    <svg
      viewBox={tall ? "0 0 16 28" : "0 0 16 20"}
      className={tall ? "h-20 w-12 sm:h-28 sm:w-16" : "h-14 w-11 sm:h-[72px] sm:w-14"}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect
        x="6"
        y={tall ? 18 : 12}
        width="4"
        height={tall ? 9 : 7}
        fill={dark ? "#563928" : "#8B6F47"}
      />
      <rect
        x="7"
        y={tall ? 19 : 13}
        width="1"
        height={tall ? 7 : 5}
        fill={dark ? "#744F38" : "#A6895B"}
      />
      <rect x="3" y="4" width="10" height={tall ? 15 : 9} fill={dark ? "#1F2E14" : "#557A46"} />
      <rect x="2" y="6" width="12" height={tall ? 11 : 6} fill={dark ? "#314720" : "#6A9356"} />
      <rect x="4" y="2" width="8" height={tall ? 13 : 8} fill={dark ? "#44632D" : "#85AD6D"} />
      <rect x="5" y="3" width="4" height={tall ? 8 : 5} fill={dark ? "#597E3D" : "#A4C88B"} />
    </svg>
  );
}

function PixelChest({ dark, active }: { dark: boolean; active: boolean }) {
  return (
    <div className="relative flex flex-col items-center">
      <motion.span
        animate={{ y: active ? [-2, -7, -2] : [0, -4, 0], scale: active ? 1.1 : 1 }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className={`mb-1 rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold transition-colors ${
          active
            ? dark
              ? "border-emerald-400 bg-emerald-500/25 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.65)]"
              : "border-emerald-600 bg-emerald-100 text-emerald-800 shadow-md"
            : dark
              ? "border-cyan-400/50 bg-[#0B1221]/90 text-cyan-300 shadow-[0_0_12px_rgba(0,212,255,0.45)]"
              : "border-amber-400 bg-amber-100 text-amber-800 shadow-sm"
        }`}
      >
        {active ? "SHIPPED!" : "LIVE"}
      </motion.span>
      <svg
        viewBox="0 0 16 14"
        className="h-10 w-11 drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)] sm:h-12 sm:w-14"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="1" y="2" width="14" height="11" fill="#451A03" />
        <rect x="2" y={active ? 1 : 3} width="12" height="4" fill="#B45309" />
        <rect x="2" y="7" width="12" height="5" fill="#92400E" />
        {active && <rect x="4" y="5" width="8" height="2" fill="#38BDF8" />}
        <rect x="1" y="6" width="14" height="2" fill="#F59E0B" />
        <rect x="3" y="3" width="2" height="9" fill="#FBBF24" />
        <rect x="11" y="3" width="2" height="9" fill="#FBBF24" />
        <rect x="7" y="5" width="2" height="4" fill="#FDE68A" />
        <rect x="7" y="7" width="2" height="1" fill="#78350F" />
      </svg>
    </div>
  );
}

function GreenCodeJourney({ dark }: { dark: boolean }) {
  const uid = dark ? "dark" : "light";
  return (
    <div className="pointer-events-none flex select-none items-center justify-center" aria-hidden="true">
      <svg
        viewBox="0 0 260 150"
        className="h-[70px] w-[122px] overflow-visible sm:h-[112px] sm:w-[196px] lg:h-[130px] lg:w-[228px]"
      >
        <defs>
          <radialGradient id={`cntMeadow-${uid}`} cx="50%" cy="56%" r="50%">
            <stop offset="0%" stopColor={dark ? "#4ADE80" : "#DCFCE7"} stopOpacity={dark ? "0.26" : "0.48"} />
            <stop offset="65%" stopColor={dark ? "#16A34A" : "#86EFAC"} stopOpacity={dark ? "0.1" : "0.18"} />
            <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`cntPad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="55%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>
          <linearGradient id={`cntRoad-${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#16A34A" />
            <stop offset="50%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#86EFAC" />
          </linearGradient>
          <linearGradient id={`cntPeakLit-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BBF7D0" />
            <stop offset="45%" stopColor="#4ADE80" />
            <stop offset="100%" stopColor="#16A34A" />
          </linearGradient>
          <linearGradient id={`cntPeakShade-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#14532D" />
          </linearGradient>
        </defs>

        <ellipse cx="132" cy="84" rx="116" ry="56" fill={`url(#cntMeadow-${uid})`} />

        <path
          d="M 48 104 C 14 70, 32 34, 92 26"
          fill="none"
          stroke={dark ? "#86EFAC" : "#166534"}
          strokeOpacity="0.35"
          strokeWidth="1.4"
          strokeDasharray="3 4"
        />
        <path
          d="M 116 66 C 174 52, 226 84, 212 118 C 194 140, 118 140, 74 126"
          fill="none"
          stroke={dark ? "#86EFAC" : "#166534"}
          strokeOpacity="0.35"
          strokeWidth="1.4"
          strokeDasharray="3 4"
        />

        <g transform="translate(0, 2)">
          <ellipse cx="198" cy="64" rx="34" ry="8" fill={dark ? "rgba(0,0,0,0.35)" : "rgba(20,83,45,0.22)"} />
          <path d="M 164 62 Q 186 52 198 20 L 201 66 Q 182 67 164 62 Z" fill={`url(#cntPeakLit-${uid})`} />
          <path d="M 198 20 Q 212 52 234 62 Q 216 68 201 66 Z" fill={`url(#cntPeakShade-${uid})`} />
          <rect x="197" y="4" width="2.2" height="17" rx="1" fill={dark ? "#DCFCE7" : "#14532D"} />
          <circle cx="198.1" cy="20" r="2.6" fill="#4ADE80" stroke={dark ? "#052E16" : "#14532D"} strokeWidth="1" />
          <motion.path
            d="M 199 4.5 Q 210 2.5 220 5.5 L 214 9.5 L 220 13.5 Q 210 11 199 13 Z"
            fill="#22C55E"
            stroke={dark ? "#ECFDF5" : "#14532D"}
            strokeWidth="0.9"
            animate={{ skewY: [0, -4, 2, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "199px 9px" }}
          />
        </g>

        <path
          d="M 68 119 C 122 126, 178 116, 166 93 C 154 71, 68 74, 82 54 C 95 36, 152 38, 180 56"
          fill="none"
          stroke={dark ? "#052E16" : "#14532D"}
          strokeWidth="13"
          strokeLinecap="round"
          transform="translate(0, 3.5)"
        />
        <path
          d="M 68 119 C 122 126, 178 116, 166 93 C 154 71, 68 74, 82 54 C 95 36, 152 38, 180 56"
          fill="none"
          stroke={`url(#cntRoad-${uid})`}
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <motion.path
          d="M 68 119 C 122 126, 178 116, 166 93 C 154 71, 68 74, 82 54 C 95 36, 152 38, 180 56"
          fill="none"
          stroke="#ECFDF5"
          strokeOpacity="0.82"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="6 14"
          animate={{ strokeDashoffset: [40, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
        />

        {[
          { cx: 165, cy: 96, tag: "{}" },
          { cx: 83, cy: 55, tag: "<>" },
          { cx: 42, cy: 56, tag: "AI" },
          { cx: 212, cy: 112, tag: "⚡" },
        ].map((node, idx) => (
          <g key={idx}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r="7.5"
              fill={dark ? "#064E3B" : "#DCFCE7"}
              stroke="#22C55E"
              strokeWidth="1.6"
            />
            <text
              x={node.cx}
              y={node.cy + 2.4}
              textAnchor="middle"
              fontSize="6.4"
              fontWeight="800"
              fontFamily="monospace"
              fill={dark ? "#86EFAC" : "#14532D"}
            >
              {node.tag}
            </text>
          </g>
        ))}

        <g transform="translate(48, 114)">
          <ellipse cx="0" cy="6" rx="30" ry="13.5" fill={dark ? "rgba(0,0,0,0.4)" : "rgba(20,83,45,0.25)"} />
          <ellipse cx="0" cy="4" rx="28" ry="12.5" fill="#14532D" />
          <ellipse cx="0" cy="0" rx="28" ry="12.5" fill={`url(#cntPad-${uid})`} stroke="#BBF7D0" strokeWidth="1.1" />
          <ellipse cx="0" cy="0" rx="19" ry="8" fill="#052E16" fillOpacity="0.35" />
          <motion.g animate={{ y: [-1, -4, -1] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}>
            <rect x="-11" y="-9" width="22" height="13" rx="3.5" fill="#ECFDF5" stroke="#16A34A" strokeWidth="1.5" />
            <text
              x="0"
              y="0.5"
              textAnchor="middle"
              fontSize="7.8"
              fontWeight="900"
              fontFamily="monospace"
              fill="#15803D"
            >
              &lt;/&gt;
            </text>
          </motion.g>
        </g>
      </svg>
    </div>
  );
}

function PixelSignpost({
  stage,
  isActive,
  dark,
  onSelect,
}: {
  stage: Stage;
  isActive: boolean;
  dark: boolean;
  onSelect: (pct: number) => void;
}) {
  const palette = isActive
    ? dark
      ? {
          board: "#8B6242",
          highlight: "#B0825B",
          shadow: "#5C3D26",
          border: "#FCD34D",
          grain: "#6E4B30",
          post: "#5F412B",
          postHighlight: "#7E593D",
          postBorder: "#26180F",
          text: "text-[#FEF3C7]",
        }
      : {
          board: "#A87C56",
          highlight: "#C79B74",
          shadow: "#755236",
          border: "#24140B",
          grain: "#855E3E",
          post: "#76563D",
          postHighlight: "#967152",
          postBorder: "#3B2516",
          text: "text-[#1E1008]",
        }
    : dark
      ? {
          board: "#6F4E35",
          highlight: "#896346",
          shadow: "#4C3320",
          border: "#26180F",
          grain: "#573B26",
          post: "#543A26",
          postHighlight: "#6D4D34",
          postBorder: "#26180F",
          text: "text-[#FDE68A]/90",
        }
      : {
          board: "#8F6B4D",
          highlight: "#AF8868",
          shadow: "#664830",
          border: "#3B2516",
          grain: "#725137",
          post: "#6F523B",
          postHighlight: "#8D6B4F",
          postBorder: "#3B2516",
          text: "text-[#24140B]",
        };

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(stage.jumpPct)}
      animate={{ y: isActive ? -3 : 0, scale: isActive ? 1.06 : 1 }}
      whileHover={{ y: -4, scale: 1.07 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      title={`${stage.title}: ${stage.detail}`}
      className={`group absolute top-[62px] z-20 flex -translate-x-1/2 cursor-pointer flex-col items-center focus:outline-none sm:top-[44px] ${stage.positionClass}`}
    >
      <div
        className="h-1.5 w-2 border-2 border-b-0 sm:h-2.5 sm:w-3.5"
        style={{ backgroundColor: palette.post, borderColor: palette.postBorder }}
        aria-hidden="true"
      />
      <div
        className={`relative flex h-[24px] w-[78px] items-center justify-center transition-all duration-300 sm:h-[44px] sm:w-[138px] md:h-[48px] md:w-[156px] ${
          isActive && dark
            ? "drop-shadow-[0_0_12px_rgba(251,191,36,0.32)]"
            : "drop-shadow-[0_4px_4px_rgba(0,0,0,0.28)]"
        }`}
      >
        <svg
          viewBox="0 0 156 50"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="3,3 122,3 152,25 122,47 3,47" fill={palette.board} />
          <polygon points="6,6 121,6 146,24 140,24 120,10 6,10" fill={palette.highlight} />
          <polygon points="6,44 121,44 146,26 140,26 120,40 6,40" fill={palette.shadow} />
          <rect x="14" y="13" width="16" height="2" fill={palette.grain} opacity="0.55" />
          <rect x="86" y="34" width="22" height="2" fill={palette.grain} opacity="0.55" />
          <rect x="11" y="14" width="3" height="3" fill={palette.postBorder} opacity="0.65" />
          <rect x="11" y="33" width="3" height="3" fill={palette.postBorder} opacity="0.65" />
          <polygon
            points="3,3 122,3 152,25 122,47 3,47"
            fill="none"
            stroke={palette.border}
            strokeWidth="3.2"
            strokeLinejoin="miter"
          />
        </svg>

        <span
          className={`relative z-10 pr-2 font-mono text-[7px] font-extrabold uppercase leading-none tracking-[0.5px] transition-colors duration-300 sm:pr-4 sm:text-[11px] sm:tracking-[1.3px] md:pr-5 md:text-[12.5px] ${palette.text}`}
        >
          {stage.label}
        </span>
      </div>

      <div
        className="relative h-8 w-2 border-x-2 sm:h-12 sm:w-3.5 md:h-14"
        style={{ backgroundColor: palette.post, borderColor: palette.postBorder }}
        aria-hidden="true"
      >
        <div
          className="absolute inset-y-0 left-0 w-1 opacity-75"
          style={{ backgroundColor: palette.postHighlight }}
        />
      </div>
    </motion.button>
  );
}

const emptySubscribe = () => () => {};

export function ProductAdventureBanner() {
  const { resolvedTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const dark = mounted && resolvedTheme === "dark";

  const [stepFrame, setStepFrame] = React.useState(0);
  const [walkPct, setWalkPct] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  const bannerRef = React.useRef<HTMLElement | null>(null);
  const inViewRef = React.useRef(false);
  const progressRef = React.useRef(0);
  const lastFrameTimeRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    const el = bannerRef.current;
    if (!el) return undefined;

    let rafId: number | null = null;
    let walkTimer: number | null = null;

    const tick = (now: number) => {
      if (lastFrameTimeRef.current !== null && !paused && inViewRef.current) {
        const dt = now - lastFrameTimeRef.current;
        progressRef.current = (progressRef.current + (dt / LOOP_DURATION_MS) * 100) % 100;
        setWalkPct(progressRef.current);
      }
      lastFrameTimeRef.current = now;
      if (inViewRef.current && !paused) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoops = () => {
      if (paused || !inViewRef.current) return;
      if (rafId === null) {
        lastFrameTimeRef.current = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
      if (walkTimer === null) {
        walkTimer = window.setInterval(() => {
          if (!paused && inViewRef.current) {
            setStepFrame((prev) => (prev === 0 ? 1 : 0));
          }
        }, 220);
      }
    };

    const stopLoops = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (walkTimer !== null) {
        window.clearInterval(walkTimer);
        walkTimer = null;
      }
      lastFrameTimeRef.current = null;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (inViewRef.current) startLoops();
        else stopLoops();
      },
      { threshold: 0.05 }
    );
    observer.observe(el);

    return () => {
      stopLoops();
      observer.disconnect();
    };
  }, [paused]);

  const jumpToPct = (pct: number) => {
    progressRef.current = pct;
    setWalkPct(pct);
  };

  const activeStage = STAGES.find((s) => walkPct >= s.range[0] && walkPct < s.range[1]) || STAGES[0];
  const catLeftPercent = -6 + (walkPct / 100) * 112;

  return (
    <section
      ref={bannerRef}
      aria-label="CodeNestTech End-to-End Product Delivery Journey"
      className={`relative w-full overflow-hidden border-b border-border/60 transition-colors duration-300 ${
        dark ? "bg-[#0B1221]" : "bg-[#DDEAF2]"
      }`}
    >
      {/* Fireworks Celebration scoped inside the banner when reaching Launch */}
      <FireworksCelebration active={walkPct >= 81} loop className="absolute inset-0 z-40" />

      {/* SKY BACKDROP LAYER */}
      <div
        className={`relative pb-6 pt-8 sm:pb-7 md:pt-10 ${
          dark
            ? "bg-gradient-to-b from-[#070B16] via-[#131C2E] to-[#233227]"
            : "bg-gradient-to-b from-[#F8FAFC] via-[#E5F0F7] to-[#D8EAF4]"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[680px] -translate-x-1/2 rounded-full"
          style={{
            background: dark
              ? "radial-gradient(ellipse, rgba(76,141,255,0.16) 0%, transparent 70%)"
              : "radial-gradient(ellipse, rgba(125,211,252,0.28) 0%, transparent 70%)",
          }}
        />

        {dark && (
          <div className="pointer-events-none absolute inset-0 opacity-80" aria-hidden="true">
            {[
              { top: "16%", left: "12%", delay: 0 },
              { top: "28%", left: "30%", delay: 0.7 },
              { top: "15%", left: "68%", delay: 1.3 },
              { top: "34%", left: "84%", delay: 0.4 },
              { top: "20%", left: "92%", delay: 1.1 },
            ].map((star, idx) => (
              <motion.span
                key={idx}
                animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.3, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: star.delay }}
                style={{ top: star.top, left: star.left }}
                className="absolute h-1.5 w-1.5 bg-sky-300"
              />
            ))}
          </div>
        )}

        {/* Drifting Clouds */}
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
          {[
            { dur: "26s", delay: "-2s", pos: "top-2 sm:top-3", variant: "wide" as const, bobY: -5, bobDur: 5 },
            { dur: "34s", delay: "-7s", pos: "top-14 sm:top-16 opacity-85 scale-90", variant: "puff" as const, bobY: 4, bobDur: 6 },
            { dur: "22s", delay: "-12s", pos: "bottom-2 sm:bottom-3 opacity-80 scale-75", variant: "wide" as const, bobY: -4, bobDur: 4.5 },
            { dur: "30s", delay: "-17s", pos: "top-4 sm:top-5 opacity-90 scale-95", variant: "puff" as const, bobY: 5, bobDur: 5.5 },
            { dur: "28s", delay: "-23s", pos: "top-20 sm:top-24 opacity-80 scale-75", variant: "wide" as const, bobY: -4, bobDur: 5.2 },
            { dur: "36s", delay: "-29s", pos: "top-8 opacity-85 scale-90", variant: "puff" as const, bobY: 4, bobDur: 6.2 },
            { dur: "24s", delay: "-5s", pos: "hidden sm:block bottom-5 opacity-75 scale-[0.7]", variant: "puff" as const, bobY: -3, bobDur: 4.8 },
            { dur: "32s", delay: "-14s", pos: "hidden sm:block top-1 opacity-85 scale-[0.85]", variant: "wide" as const, bobY: 4, bobDur: 5.8 },
            { dur: "25s", delay: "-20s", pos: "hidden md:block bottom-1 opacity-75 scale-90", variant: "puff" as const, bobY: -4, bobDur: 5.0 },
            { dur: "38s", delay: "-33s", pos: "hidden md:block top-16 opacity-75 scale-105", variant: "wide" as const, bobY: 5, bobDur: 6.4 },
          ].map((cloud, idx) => (
            <div
              key={idx}
              style={{ animationDuration: cloud.dur, animationDelay: cloud.delay }}
              className={`animate-cloud-drift absolute left-0 ${cloud.pos}`}
            >
              <motion.div
                animate={{ y: [0, cloud.bobY, 0] }}
                transition={{ duration: cloud.bobDur, repeat: Infinity, ease: "easeInOut" }}
              >
                <PixelCloud dark={dark} variant={cloud.variant} />
              </motion.div>
            </div>
          ))}
        </div>

        {/* Centered CodeNestTech Copy & Rotating Wisdom Strip */}
        <div className="relative z-20 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-heading text-2xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[42px]">
              <span className={dark ? "text-white" : "text-[#0B1220]"}>Ship Your Product </span>
              <span className="bg-gradient-to-r from-[#1E3A8A] via-blue-600 to-violet-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-sky-300 dark:to-violet-400">
                From Idea to Live Launch
              </span>
            </h2>

            <p
              className={`mx-auto mt-3 max-w-2xl text-sm font-medium leading-relaxed sm:text-base ${
                dark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              One dedicated engineering team for UI/UX, full-stack web, mobile apps, AI automation,
              QA testing, and cloud deployment — built cleanly, shipped every sprint.
            </p>

            <EngineeringWisdomStrip dark={dark} />
          </div>
        </div>
      </div>

      {/* PIXEL MEADOW + 3 SIGNPOST STAGES (PLAN & UX -> BUILD -> LAUNCH) + WALKING CODER CAT */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className={`relative h-[220px] w-full select-none sm:h-[246px] ${
          dark
            ? "bg-gradient-to-b from-[#334623] via-[#3A5026] to-[#2B3D1C]"
            : "bg-gradient-to-b from-[#91B568] via-[#84AA5B] to-[#749B4B]"
        }`}
      >
        <div
          className={`absolute inset-x-0 top-0 ${
            dark ? "h-6 bg-gradient-to-b from-[#233227] to-transparent" : "h-2 bg-[#739B49]"
          }`}
          aria-hidden="true"
        />

        {/* Continuous Horizontal Stone Road */}
        <div
          className={`absolute inset-x-0 top-[128px] z-10 h-12 overflow-hidden border-y-2 sm:top-[142px] sm:h-14 ${
            dark ? "border-[#26282E] bg-[#63666D]" : "border-[#888E96] bg-[#B2B7BE]"
          }`}
          style={{
            boxShadow: dark
              ? "inset 0 3px 0 rgba(0,0,0,0.28), inset 0 -3px 0 rgba(0,0,0,0.35)"
              : undefined,
            backgroundImage: dark
              ? "repeating-linear-gradient(90deg, rgba(0,0,0,0.14) 0px, rgba(0,0,0,0.14) 2px, transparent 2px, transparent 28px), repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 2px, transparent 2px, transparent 20px)"
              : "repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 2px, transparent 2px, transparent 28px), repeating-linear-gradient(0deg, rgba(255,255,255,0.25) 0px, rgba(255,255,255,0.25) 2px, transparent 2px, transparent 20px)",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto h-full w-full max-w-7xl">
          {/* Green Code Journey Peak */}
          <div className="pointer-events-none absolute left-[64%] top-[12px] z-[4] origin-top -translate-x-1/2 scale-[0.65] sm:left-[64.5%] sm:top-[6px] sm:scale-90 md:scale-100">
            <GreenCodeJourney dark={dark} />
          </div>

          {/* Right-side Trees */}
          <div className="pointer-events-none absolute -top-5 right-2 z-[5] flex origin-bottom-right scale-90 items-end gap-1 opacity-95 sm:-top-8 sm:right-10 sm:scale-100 sm:gap-2">
            <PixelTree dark={dark} />
            <PixelTree dark={dark} tall />
            <span className="hidden sm:inline-flex">
              <PixelTree dark={dark} />
            </span>
            <span className="hidden sm:inline-flex">
              <PixelTree dark={dark} tall />
            </span>
          </div>

          {/* 3 Clickable Wooden Signposts */}
          {STAGES.map((stage) => (
            <PixelSignpost
              key={stage.id}
              stage={stage}
              isActive={activeStage.id === stage.id}
              dark={dark}
              onSelect={jumpToPct}
            />
          ))}

          {/* Far-Right Live Chest */}
          <div className="pointer-events-none absolute right-1.5 top-[96px] z-20 origin-bottom-right scale-[0.78] sm:right-8 sm:top-[94px] sm:scale-100">
            <PixelChest dark={dark} active={activeStage.id === "launch"} />
          </div>

          {/* Walking Pixel Coder Cat with Speech Bubble */}
          <div
            style={{ left: `${catLeftPercent}%` }}
            className="absolute top-[84px] z-30 flex origin-bottom-left scale-[0.84] items-end will-change-[left] sm:top-[78px] sm:scale-100"
          >
            <motion.div
              animate={{ y: paused ? 0 : [0, -3.5, 0] }}
              transition={{ duration: 0.4, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex items-end"
            >
              <PixelCoderCat stepFrame={stepFrame} />

              <div
                className={`absolute bottom-[46px] whitespace-nowrap border-2 px-2 py-1 text-center font-mono text-[8.5px] font-bold leading-snug sm:bottom-11 sm:border-[3px] sm:px-5 sm:py-3 sm:text-xs md:px-6 md:text-sm ${
                  walkPct > 55 ? "right-full mr-2 sm:mr-3" : "left-full ml-2 sm:ml-3"
                } ${
                  dark
                    ? "border-[#1F1814] bg-white text-[#1E140F] shadow-[3px_3px_0px_rgba(0,0,0,0.42)] sm:shadow-[6px_6px_0px_rgba(0,0,0,0.42)]"
                    : "border-[#291C16] bg-white text-[#291C16] shadow-[3px_3px_0px_rgba(41,28,22,0.22)] sm:shadow-[6px_6px_0px_rgba(41,28,22,0.22)]"
                }`}
              >
                <span
                  className={`absolute bottom-3 h-2.5 w-2.5 rotate-45 sm:bottom-4 sm:h-3.5 sm:w-3.5 ${
                    walkPct > 55
                      ? "-right-[7px] border-r-2 border-t-2 sm:-right-[9px] sm:border-r-[3px] sm:border-t-[3px]"
                      : "-left-[7px] border-b-2 border-l-2 sm:-left-[9px] sm:border-b-[3px] sm:border-l-[3px]"
                  } ${dark ? "border-[#1F1814] bg-white" : "border-[#291C16] bg-white"}`}
                  aria-hidden="true"
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="relative z-10"
                  >
                    <span className="block">{activeStage.bubbleLine1}</span>
                    <span className="block">{activeStage.bubbleLine2}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
