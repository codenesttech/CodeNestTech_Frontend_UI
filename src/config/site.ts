export const siteConfig = {
  // Core brand identity (update with final legal details before launch)
  name: "CodeNestTech",
  legalName: "CodeNest Technologies",
  tagline: "Where ideas grow into software.",
  shortDescription:
    "Developer-led IT and software development company in India building custom software, SaaS, web & mobile apps, AI automations, and dedicated engineering teams.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://codenesttech.in",
  ogImage: "/logo.png",
  logoPath: "/logo.png",
  copyrightYear: 2026,
  foundedYear: "[Year]", // Placeholder — replace with real founding year

  // Contact details (PLACEHOLDERS — replace before going live)
  contact: {
    email: "hello@codenesttech.in",
    careersEmail: "careers@codenesttech.in",
    partnersEmail: "partners@codenesttech.in",
    phone: "+91 [00000 00000]",
    phoneHref: "tel:+910000000000",
    whatsappNumber: "910000000000", // Digits only with country code
    whatsappDisplay: "+91 [00000 00000]",
    whatsappMessage: "Hi CodeNestTech team, I'd like to discuss a software project.",
    address: {
      street: "[Street / Office Address]",
      city: "[City]",
      state: "[State]",
      postalCode: "[000000]",
      country: "India",
      countryCode: "IN",
      full: "[Office Address], [City], [State], India",
    },
    workingHours: "Mon – Sat, 9:30 AM – 7:00 PM IST",
    timezoneOverlap: "Daily overlap with UK, Europe, UAE, and US East Coast mornings.",
    bookingUrl:
      process.env.NEXT_PUBLIC_BOOKING_URL || "https://calendly.com/codenesttech/30min",
  },

  // Social links (PLACEHOLDERS — replace with real profiles)
  socials: {
    github: "https://github.com/codenesttech",
    linkedin: "https://linkedin.com/company/codenesttech",
    twitter: "https://x.com/codenesttech",
    instagram: "https://instagram.com/codenesttech",
  },

  // Placeholder stats shown on the Home page — replace with real verified numbers
  stats: [
    { value: "4", label: "Markets Served", note: "India, UK, USA & UAE" },
    { value: "10+", label: "Core Services", note: "Design to Cloud & AI" },
    { value: "24h", label: "Response Target", note: "Direct reply from engineers" },
    { value: "100%", label: "Code Ownership", note: "Full repo & IP handover" },
  ],

  // Main navigation links
  nav: [
    { label: "Services", href: "/services", hasMegaMenu: true },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Hire Developers", href: "/hire" },
    { label: "Freelancers", href: "/freelancers" },
    { label: "Team", href: "/team" },
  ],

  footerLinks: {
    company: [
      { label: "About Us", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Case Studies", href: "/work" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
    engagement: [
      { label: "Hire Developers", href: "/hire" },
      { label: "Freelancer Network", href: "/freelancers" },
      { label: "Fixed-Price Projects", href: "/hire#models" },
      { label: "Book a Free Call", href: "/contact#book" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
} as const;

export function getWhatsAppUrl(customMessage?: string) {
  const message = encodeURIComponent(customMessage ?? siteConfig.contact.whatsappMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${message}`;
}
