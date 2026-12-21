# CodeNestTech — Company Website

> **"Where ideas grow into software."**

Production-ready multi-page website for **CodeNestTech** (legal name: **CodeNest Technologies**), an IT and software development company based in India. Built with Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, React Hook Form + Zod, and MDX blog content.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, React Server Components, TypeScript strict)
- **Styling:** Tailwind CSS v4 with light & dark mode (`next-themes`)
- **Typography:** Plus Jakarta Sans, Inter, JetBrains Mono via `next/font/google`
- **Icons & Motion:** `lucide-react`, `framer-motion` (respects `prefers-reduced-motion`)
- **Forms & Validation:** React Hook Form + Zod (shared client/server schemas)
- **Email Delivery:** Resend or Nodemailer SMTP via Next.js Route Handlers (with console fallback in local dev)
- **Blog Content:** Local `.mdx` files parsed with `gray-matter`, `reading-time`, and `react-markdown`
- **SEO & Metadata:** Per-page Metadata API, dynamic Open Graph image (`opengraph-image.tsx`), JSON-LD structured data, `/sitemap.xml`, `/robots.txt`, `/rss.xml`

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your credentials:
   ```bash
   cp .env.example .env.local
   ```
   Leave `EMAIL_PROVIDER=console` for local testing — form submissions will log cleanly in the server terminal without requiring SMTP/Resend keys.

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:8080](http://localhost:8080).

4. **Verify lint, types, and production build:**
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   ```

---

## Environment Variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL (e.g., `https://codenesttech.in`) |
| `EMAIL_PROVIDER` | `resend`, `smtp`, or `console` |
| `CONTACT_TO_EMAIL` | Destination email for enquiries & applications |
| `CONTACT_FROM_EMAIL` | Sender address (`CodeNestTech <noreply@yourdomain.com>`) |
| `RESEND_API_KEY` | API key for Resend email delivery |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Optional Nodemailer SMTP credentials |
| `NEXT_PUBLIC_BOOKING_URL` | Calendly or Cal.com booking URL |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional GA4 ID (loads only after cookie consent) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Optional Plausible domain (loads only after cookie consent) |

---

## Editing Content (No Component Changes Required)

- **Brand, contact info, WhatsApp, socials, stats, nav:** `src/config/site.ts`
- **Services (10 full detail pages):** `src/data/services.ts`
- **Why us, process, hiring models, roles, team, FAQs, placeholder testimonials & clients:** `src/data/company.ts`
- **Portfolio / Case studies:** `src/data/projects.ts`
- **Careers / Open roles:** `src/data/careers.ts`
- **Blog posts:** Add new `.mdx` files under `content/blog/` with `title`, `excerpt`, `category`, `publishedAt`, `author`, and `tags` frontmatter.

---

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add all environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Deploy. Update `NEXT_PUBLIC_SITE_URL` to your custom domain once connected.

---

## Before Going Live Checklist

Replace these clearly marked placeholders before publishing:
- [ ] Brand logo & favicon (`public/logo.png`, `public/logo.svg`, `src/app/icon.svg`)
- [ ] Real contact phone, WhatsApp number, office address, and social URLs in `src/config/site.ts`
- [ ] Real client logos in `placeholderClients` (`src/data/company.ts`)
- [ ] Real founder photo, name, and bio in `teamStructure` (`src/data/company.ts`)
- [ ] Verified case studies, screenshots, and metrics in `src/data/projects.ts`
- [ ] Verified client testimonials in `placeholderTestimonials` (`src/data/company.ts`)
- [ ] Final service starting price ranges & developer rates
- [ ] Calendly / Cal.com booking link & Google Maps embed on `/contact`
- [ ] Legal review of `/privacy-policy`, `/terms`, and `/cookie-policy`
- [ ] Real `RESEND_API_KEY` or `SMTP_*` email credentials in production
