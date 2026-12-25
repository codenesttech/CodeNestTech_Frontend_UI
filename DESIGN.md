# CodeNestTech — Design System (`DESIGN.md`)

**Phase 0 Design Specification — "From Nest to Code"**
Dark-mode first engineering studio palette (`#070B16` near-black navy), polished light mode, and system theme option via `next-themes`.

---

## 1. Theme Strategy
- **Default:** `dark` (`#070B16`), with `Light`, `Dark`, and `System` options inside the navbar `ThemeToggle`.
- **Zero flash:** `suppressHydrationWarning` on `<html>`, CSS-swapped dual-theme `<BrandLogo />`, matching `color-scheme` and `<meta name="theme-color">`.
- **Navigation rule (strict):** Navbar contains `Services` (mega-menu), `Work`, `About`, `Blog`, `Contact`, Search (`Ctrl/Cmd+K` via `cmdk`), ThemeToggle, and `Book a free call`. Footer houses `Team`, `Careers`, `Pricing`, and legal pages.

---

## 2. Design Tokens & Verified WCAG 2.2 AA Contrast

| Role | Dark Theme | Light Theme | Measured Ratio |
| --- | --- | --- | --- |
| Background | `#070B16` | `#FFFFFF` | — |
| Surface 1 / 2 / 3 | `#0D1426` / `#131C35` / `#1A2547` | `#F7F9FC` / `#EEF2F8` / `#E2E8F2` | — |
| Foreground on BG / S1 | `#E8ECF7` | `#0B1220` | **16.63:1 / 15.52:1** (D) · **18.72:1 / 17.75:1** (L) |
| Muted Foreground on S1 | `#9AA7BD` | `#475569` | **7.54:1** (D) · **7.18:1** (L) |
| Brand Primary (icons/glows/links) | `#4C8DFF` / `#6EA2FF` | `#1E3A8A` | **6.14:1** / **7.23:1** (D) · **10.36:1** (L) |
| Solid Primary Button (`--primary-solid`) | `#2563EB` + `#FFFFFF` *(AA fix vs `#4C8DFF`)* | `#1E3A8A` + `#FFFFFF` | **5.17:1** (D) · **10.36:1** (L) |
| Accent CTA Button (`--accent`) | `#FF8A3D` + **`#0B1020`** | `#C2410C` + `#FFFFFF` *(AA fix vs `#EA580C`)* | **8.07:1** (D) · **5.18:1** (L) |

> **WCAG fixes applied:**
> - Raw `#4C8DFF` with white text was **3.20:1** (`LARGE ONLY`) → kept `#4C8DFF` for brand icons/glows/rings and introduced `--primary-solid: #2563EB` (**5.17:1 AA**) for solid blue buttons with white text.
> - Raw `#EA580C` with white text was **3.56:1** (`LARGE ONLY`) → kept `#EA580C` for decorative accents/gradients and set `--accent: #C2410C` (**5.18:1 AA**) on light-mode CTA buttons.

---

## 3. Blue vs. Orange Usage
- **Blue (~95% of interface):** brand structure, icons, nav states, active tabs, glows, focus rings, card hover borders.
- **Orange (~5% of interface):** primary conversion CTA (`Book a free call`, form submit), glowing node inside the "From Nest to Code" motif, tiny status dots, and sparing hero highlight accents.

---

## 4. Signature Motif: "From Nest to Code"
- Soft rounded **nest curve** framing clean **code brackets** and a glowing orange **idea node** (`<BrandLogo />`).
- Reusable `<NestDivider />` hairline with subtle nest curves between page sections.

---

## 5. Typography & Fluid Scale
- **Display:** `Plus Jakarta Sans` (`--font-plus-jakarta`) · **Body:** `Inter` (`--font-inter`) · **Code:** `JetBrains Mono` (`--font-jetbrains-mono`).
- `.text-fluid-hero`: `clamp(2.85rem, 5.4vw, 5.15rem)`, line-height `1.05`, tracking `-0.028em`.
- `.text-fluid-h2`: `clamp(1.95rem, 3.8vw, 3.3rem)`, line-height `1.1`.
- `.text-fluid-h3`: `clamp(1.35rem, 2.2vw, 1.85rem)`, line-height `1.22`.

---

## 6. Motion & Review
- Shared variants in `src/components/motion/variants.ts` (ease `[0.22, 1, 0.36, 1]`, transform + opacity only).
- Global `prefers-reduced-motion` support disables floating, marquee, shine sweep, and spotlight effects.
- Review every token and interactive component live at **`/design-system`** (`noindex`).
