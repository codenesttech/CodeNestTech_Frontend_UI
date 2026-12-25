export const siteConfig = {
  // Core brand identity (update [confirm] / placeholder values before launch)
  name: "CodeNestTech",
  legalName: "CodeNest Technologies",
  tagline: "Where ideas grow into software.",
  shortDescription:
    "Founder-led software development company in India. You talk directly to the people building your product — from idea and design to launch and ongoing support.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://codenesttech.in",
  ogImage: "/logo.png",
  logoPath: "/logo.png",
  copyrightYear: 2026,
  founder: {
    name: "Abhishek Namdev", // [confirm name]
    role: "Founder & Full-Stack Developer",
    experience: "2 years of hands-on development experience",
  },

  // Contact details (PLACEHOLDERS — replace before going live)
  contact: {
    email: "hello@codenesttech.in",
    careersEmail: "careers@codenesttech.in",
    phone: "+91 [00000 00000]",
    phoneHref: "tel:+910000000000",
    whatsappNumber: "910000000000", // Digits only with country code
    whatsappDisplay: "+91 [00000 00000]",
    whatsappMessage: "Hi CodeNestTech team, I'd like to discuss a software idea.",
    address: {
      street: "[Office / Studio Address]",
      city: "[City]",
      state: "[State]",
      postalCode: "[000000]",
      country: "India",
      countryCode: "IN",
      full: "[City], [State], India",
    },
    workingHours: "Mon – Sat, 9:30 AM – 7:00 PM IST",
    timezoneOverlap: "Daily overlap available for clients in India and abroad.",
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

  // Honest stats / facts only — no invented numbers or years in business
  stats: [
    { value: "2 yrs", label: "Founder Experience", note: "Hands-on full-stack delivery" },
    { value: "9", label: "Core Services", note: "Design, build, launch & support" },
    { value: "Direct", label: "Developer Access", note: "No account-manager layers" },
    { value: "100%", label: "Code Ownership", note: "Yours after final payment" },
  ],

  // Main navbar: Home, Company (dropdown), Services (dropdown), Products, Portfolio, Contact
  nav: [
    { label: "Home", href: "/" },
    { label: "Company", href: "/about", hasCompanyMenu: true },
    { label: "Services", href: "/services", hasMegaMenu: true },
    { label: "Products", href: "/products" },
    { label: "Portfolio", href: "/work" },
    { label: "Contact", href: "/contact" },
  ],

  // Footer-only links (Team, Careers, Pricing live here — never in the navbar)
  footerLinks: {
    company: [
      { label: "About", href: "/about" },
      { label: "Pricing", href: "/pricing" },
      { label: "Team", href: "/team" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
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
