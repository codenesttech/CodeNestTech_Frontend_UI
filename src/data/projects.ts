export type ProjectCategory =
  | "All"
  | "SaaS"
  | "Web App"
  | "Mobile"
  | "E-Commerce"
  | "AI & Automation";

export interface ProjectItem {
  slug: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  featured: boolean;
  isPlaceholder: boolean;
  summary: string;
  problem: string;
  solution: string;
  architecture: string[];
  stack: string[];
  results: Array<{ label: string; value: string }>;
  deliverables: string[];
  duration: string;
  accentGradient: string;
  liveUrl?: string;
}

export const projectCategories: ProjectCategory[] = [
  "All",
  "SaaS",
  "Web App",
  "Mobile",
  "E-Commerce",
  "AI & Automation",
];

// Placeholder case studies stored in typed data — replace with real client projects before launch.
export const projects: ProjectItem[] = [
  {
    slug: "workflow-saas-platform",
    title: "Multi-Tenant Team & Shift Scheduling SaaS",
    client: "[Placeholder Client — Operations Startup]",
    category: "SaaS",
    year: "[2026]",
    featured: true,
    isPlaceholder: true,
    summary:
      "A sample blueprint case study showing how we structure multi-tenant SaaS products with role-based access, scheduling calendars, and automated billing.",
    problem:
      "[Describe the client's manual scheduling problem — e.g., managing staff shifts, leave requests, and payroll exports across dozens of spreadsheets.]",
    solution:
      "[Describe the built platform — e.g., a multi-tenant Next.js + PostgreSQL web app with drag-and-drop shift calendars, role-based dashboards, automated notifications, and CSV/PDF reporting.]",
    architecture: [
      "Next.js App Router frontend with accessible role-based dashboards",
      "PostgreSQL + Prisma multi-tenant schema with strict workspace isolation",
      "Background job queue for shift reminders and monthly invoice exports",
      "Automated CI/CD previews and error monitoring",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Prisma", "Stripe"],
    results: [
      { label: "Metric 1", value: "[Replace w/ real metric]" },
      { label: "Metric 2", value: "[Replace w/ real metric]" },
      { label: "Metric 3", value: "[Replace w/ real metric]" },
    ],
    deliverables: [
      "UX wireframes & component library",
      "Multi-tenant web application",
      "Billing & role management",
      "API documentation & handover",
    ],
    duration: "[8 – 12 weeks sample]",
    accentGradient: "from-[#1E3A8A] via-blue-700 to-sky-600",
  },
  {
    slug: "ai-support-knowledge-assistant",
    title: "AI Document Search & Support Assistant",
    client: "[Placeholder Client — B2B Service Company]",
    category: "AI & Automation",
    year: "[2026]",
    featured: true,
    isPlaceholder: true,
    summary:
      "A sample case study illustrating a retrieval-augmented AI assistant connected to internal documentation, support tickets, and human escalation.",
    problem:
      "[Describe the support bottleneck — e.g., repetitive customer questions spread across PDFs, FAQs, and email threads leading to slow first-response times.]",
    solution:
      "[Describe the AI workflow — e.g., an indexed knowledge base with semantic search, citation-backed responses, confidence thresholds, and one-click escalation to a human agent.]",
    architecture: [
      "Document ingestion pipeline parsing PDFs, Markdown, and helpdesk pages",
      "Vector similarity search stored in PostgreSQL (pgvector)",
      "Guardrailed LLM orchestration with citations and token-budget tracking",
      "Embeddable chat widget plus internal agent dashboard",
    ],
    stack: ["Python", "FastAPI", "Next.js", "pgvector", "OpenAI / Gemini API", "Docker"],
    results: [
      { label: "Metric 1", value: "[Replace w/ real metric]" },
      { label: "Metric 2", value: "[Replace w/ real metric]" },
      { label: "Metric 3", value: "[Replace w/ real metric]" },
    ],
    deliverables: [
      "Ingestion & indexing pipeline",
      "Embeddable web chat widget",
      "Admin feedback & evaluation console",
      "Cost monitoring guide",
    ],
    duration: "[4 – 6 weeks sample]",
    accentGradient: "from-slate-900 via-[#1E3A8A] to-[#F97316]",
  },
  {
    slug: "d2c-headless-commerce-store",
    title: "Fast D2C Storefront & Checkout Redesign",
    client: "[Placeholder Client — Retail Brand]",
    category: "E-Commerce",
    year: "[2026]",
    featured: true,
    isPlaceholder: true,
    summary:
      "A sample e-commerce case study showcasing a mobile-first storefront with streamlined checkout, payment gateway integration, and Core Web Vitals optimization.",
    problem:
      "[Describe the commerce challenge — e.g., slow mobile page loads, cluttered product filters, and drop-offs during checkout.]",
    solution:
      "[Describe the new storefront — e.g., a fast responsive storefront wired to Shopify/WooCommerce APIs, local & international payment gateways, smart search, and automated order alerts.]",
    architecture: [
      "Server-rendered product pages with edge caching and optimized media",
      "Clean cart & checkout flow with Razorpay / Stripe integration",
      "Order webhook syncing inventory and shipping notifications",
      "Structured Product JSON-LD schema for search visibility",
    ],
    stack: ["Next.js", "Shopify / WooCommerce", "Tailwind CSS", "Razorpay", "Stripe", "Cloudflare"],
    results: [
      { label: "Metric 1", value: "[Replace w/ real metric]" },
      { label: "Metric 2", value: "[Replace w/ real metric]" },
      { label: "Metric 3", value: "[Replace w/ real metric]" },
    ],
    deliverables: [
      "Responsive storefront UI",
      "Payment & shipping integrations",
      "Technical SEO & schema setup",
      "Store editor walkthrough",
    ],
    duration: "[4 – 7 weeks sample]",
    accentGradient: "from-[#F97316] via-orange-600 to-amber-600",
  },
  {
    slug: "field-service-mobile-app",
    title: "Cross-Platform Field Booking & Tracking App",
    client: "[Placeholder Client — Service Business]",
    category: "Mobile",
    year: "[2026]",
    featured: false,
    isPlaceholder: true,
    summary:
      "A sample mobile case study showing an iOS & Android app for job assignments, offline checklists, photo uploads, and live customer status updates.",
    problem:
      "[Describe the field-ops issue — e.g., technicians relying on phone calls and paper checklists with poor visibility for dispatchers.]",
    solution:
      "[Describe the mobile app — e.g., a Flutter/React Native app with offline-first job lists, status updates, push notifications, and a synced web admin panel.]",
    architecture: [
      "Cross-platform Flutter / React Native app with local offline cache",
      "REST API syncing photos, signatures, and job timelines",
      "Firebase Cloud Messaging for real-time assignment alerts",
    ],
    stack: ["Flutter", "React Native", "Node.js", "Firebase", "PostgreSQL", "AWS S3"],
    results: [
      { label: "Metric 1", value: "[Replace w/ real metric]" },
      { label: "Metric 2", value: "[Replace w/ real metric]" },
      { label: "Metric 3", value: "[Replace w/ real metric]" },
    ],
    deliverables: [
      "iOS & Android release builds",
      "Web dispatch console",
      "Push notification setup",
    ],
    duration: "[8 – 12 weeks sample]",
    accentGradient: "from-emerald-700 via-teal-700 to-[#1E3A8A]",
  },
  {
    slug: "client-portal-web-application",
    title: "Custom Client Portal & Reporting Dashboard",
    client: "[Placeholder Client — Advisory Firm]",
    category: "Web App",
    year: "[2026]",
    featured: false,
    isPlaceholder: true,
    summary:
      "A sample web application case study detailing a secure portal for document sharing, milestone tracking, invoices, and real-time analytics.",
    problem:
      "[Describe the client-experience problem — e.g., scattered email attachments and manual weekly status PDFs creating extra admin work.]",
    solution:
      "[Describe the portal — e.g., a clean web portal with magic-link auth, structured project milestones, secure file vaults, and automated summary emails.]",
    architecture: [
      "Next.js Server Components with fine-grained access control",
      "Encrypted cloud file storage with signed download URLs",
      "Automated email notifications via Resend",
    ],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Resend", "Vercel"],
    results: [
      { label: "Metric 1", value: "[Replace w/ real metric]" },
      { label: "Metric 2", value: "[Replace w/ real metric]" },
      { label: "Metric 3", value: "[Replace w/ real metric]" },
    ],
    deliverables: [
      "Client & admin web dashboards",
      "File vault & audit logging",
      "Email notification workflows",
    ],
    duration: "[5 – 8 weeks sample]",
    accentGradient: "from-indigo-800 via-[#1E3A8A] to-slate-800",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
