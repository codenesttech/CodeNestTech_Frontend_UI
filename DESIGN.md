# CodeNestTech — Design System (`DESIGN.md`)

A calm, precise, engineering-studio aesthetic designed **dark-mode first** with a polished **light mode** and **system preference** toggle (`next-themes`).

---

## 1. Theme Strategy
- **Default:** `dark` (`#0A0F1E` near-black navy), with `Light` and `System` options inside the navbar `ThemeToggle` dropdown.
- **No flash on load:** `suppressHydrationWarning` on `<html>`, CSS-swapped dual-theme `<BrandLogo />`, and theme-matched `color-scheme` + `<meta name="theme-color">`.
- **Single source of truth:** All tokens live as CSS variables in `src/app/globals.css` and are mapped into Tailwind v4 via `@theme inline`.

---

## 2. Color Tokens & Verified WCAG 2.2 AA Contrast

| Role | Dark Theme | Light Theme | Verified Ratio |
| --- | --- | --- | --- |
| Background | `#0A0F1E` | `#FFFFFF` | — |
| Surface 1 / 2 / 3 | `#0F1629` / `#151D35` / `#1C2645` | `#F8FAFC` / `#F1F5F9` / `#E2E8F0` | — |
| Foreground on BG | `#E6EAF5` | `#0F172A` | **15.87:1** / **17.85:1** (PASS AA) |
| Muted Foreground on S1 | `#94A3B8` | `#475569` | **7.02:1** / **7.24:1** (PASS AA) |
| Subtle Text on S1 | `#8292AB` *(upgraded from `#64748B`)* | `#64748B` | **5.20:1+** (PASS AA) |
| Solid Primary Button | `#2563EB` w/ `#FFFFFF` *(upgraded from `#3B82F6`)* | `#1E3A8A` w/ `#FFFFFF` | **5.17:1** / **10.36:1** (PASS AA) |
| Brand Link / Icon Blue | `#60A5FA` on `#0F1629` | `#1E3A8A` on `#FFFFFF` | **7.08:1** / **10.36:1** (PASS AA) |
| Accent CTA Button | `#FB923C` w/ **`#0B1020`** | `#C2410C` w/ `#FFFFFF` *(upgraded from `#EA580C`)* | **8.37:1** / **5.18:1** (PASS AA) |

> **Why we adjusted three shades:** Raw `#3B82F6` w/ white (`3.68:1`), raw `#EA580C` w/ white (`3.56:1`), and `#64748B` on `#0A0F1E` (`4.01:1`) failed 4.5:1 body-text AA. Adjusting them keeps the exact visual personality while guaranteeing WCAG 2.2 AA readability everywhere.

---

## 3. When to Use Blue vs. Orange
- **Blue carries the brand (~95% of UI):** navigation active states, icon containers, links, gradients, subtle card hover borders, architecture accents, and structural hierarchy.
- **Orange is reserved for ~5% of UI:** primary conversion CTAs (*Book a free call*, form submit), key highlight dots, active step badges, and sparing emphasis inside hero copy.

---

## 4. Typography & Scale
- **Display / Headings:** `Plus Jakarta Sans` (`--font-plus-jakarta`), tight tracking (`-0.025em`), `line-height: 1.07–1.15`.
- **Body:** `Inter` (`--font-inter`), `line-height: 1.6`.
- **Code / Artifacts:** `JetBrains Mono` (`--font-jetbrains-mono`).
- **Fluid utilities:** `.text-fluid-hero` (`clamp(2.6rem, 5.2vw, 4.75rem)`), `.text-fluid-h2` (`clamp(1.9rem, 3.6vw, 3.1rem)`), `.text-fluid-h3` (`clamp(1.25rem, 2vw, 1.7rem)`).

---

## 5. Depth, Surfaces & Motion
- **Dark mode depth:** Crisp `1px` borders (`rgba(255,255,255,0.08–0.16)`), layered navy surfaces (`surface-1/2/3`), subtle radial glows, and optional cursor spotlight (`SpotlightCard`).
- **Light mode depth:** Soft layered drop shadows + subtle borders.
- **Atmosphere:** `.hero-glow`, masked `.bg-grid-pattern`, ultra-subtle `.bg-noise`, and `.section-hairline` dividers.
- **Motion rules (`src/components/motion/variants.ts`):** Animate `transform` and `opacity` only (`cubic-bezier(0.22, 1, 0.36, 1)`, durations `0.24–0.55s`, reveal once on scroll). All float, shine sweep, marquee, and spotlight animations respect `prefers-reduced-motion`.

---

## 6. Review All Components Live
Visit **`/design-system`** (`noindex`) while running `npm run dev` to inspect tokens, logos, typography, buttons, forms, spotlight cards, dual-theme Shiki code blocks, toasts, tabs, and accordions across Dark, Light, and System modes.
