export type ServiceIconName =
  | "layers"
  | "code"
  | "smartphone"
  | "shopping-bag"
  | "palette"
  | "sparkles"
  | "plug"
  | "cloud"
  | "shield-check"
  | "gauge";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  icon: ServiceIconName;
  tagline: string;
  summary: string;
  problem: string;
  solution: string;
  featuredOnHome: boolean;
  included: string[];
  deliverables: string[];
  technologies: string[];
  useCases: string[];
  timelineRange: string;
  pricingPlaceholder: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const services: ServiceItem[] = [
  {
    slug: "custom-software-saas",
    title: "Custom Software & SaaS Development",
    shortTitle: "Custom Software & SaaS",
    category: "Product Engineering",
    icon: "layers",
    tagline: "Turn complex workflows into reliable, scalable software products.",
    summary:
      "Tailored internal tools, CRMs, booking systems, billing platforms, and multi-tenant SaaS products built from architecture to launch.",
    problem:
      "Spreadsheets and disconnected SaaS tools slow down operations, introduce manual errors, and hit limits the moment your business scales.",
    solution:
      "We design and engineer custom software around your exact business rules, roles, and growth roadmap — with clean documentation and full code ownership.",
    featuredOnHome: true,
    included: [
      "Product discovery, scope mapping & architecture blueprint",
      "Multi-tenant SaaS foundations (auth, roles, billing, audit logs)",
      "Admin dashboards, reporting & analytics modules",
      "Database schema design, migrations & automated backups",
      "Automated testing, staging environment & production launch",
    ],
    deliverables: [
      "Technical architecture specification",
      "Clean, documented Git repository with full IP ownership",
      "CI/CD deployment pipeline & runbook",
      "Post-launch handover & training walkthrough",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Stripe", "Redis"],
    useCases: [
      "B2B SaaS MVPs for funded and bootstrapped founders",
      "Custom CRMs, shift/staff scheduling & booking portals",
      "Invoicing, inventory & ERP workflow platforms",
      "Client portals with role-based access control",
    ],
    timelineRange: "6 – 16 weeks (MVP to v1)",
    pricingPlaceholder: "[Starting range — e.g., $4,000+ / ₹3L+]",
    faqs: [
      {
        question: "Do we own the source code and IP?",
        answer:
          "Yes. On final milestone settlement, 100% of the source code, design assets, and cloud infrastructure belong to you.",
      },
      {
        question: "Can you build an MVP first and expand later?",
        answer:
          "Yes. We recommend scoping a lean v1 focused on your core workflow so you can test with real users before investing in secondary modules.",
      },
    ],
  },
  {
    slug: "web-development",
    title: "Full-Stack Web Development",
    shortTitle: "Full-Stack Web Apps",
    category: "Web Engineering",
    icon: "code",
    tagline: "Fast, accessible, maintainable web applications built to scale.",
    summary:
      "Modern frontends and reliable backend APIs using React, Next.js, Node.js, Python, and PHP for startups and established businesses.",
    problem:
      "Slow, fragile websites lose visitors, frustrate teams, and become expensive to update every time you need a new feature.",
    solution:
      "Our engineers deliver type-safe frontends paired with clean REST or GraphQL backends, strong SEO fundamentals, and predictable performance.",
    featuredOnHome: true,
    included: [
      "Responsive React / Next.js frontend engineering",
      "Backend API development (Node.js, Python, PHP / Laravel)",
      "Authentication, permissions & secure session handling",
      "Database modeling, caching & query optimization",
      "Accessibility (WCAG AA) and Core Web Vitals tuning",
    ],
    deliverables: [
      "Production web application & source repository",
      "API documentation (OpenAPI / Swagger)",
      "Automated linting, typecheck & smoke tests",
      "Environment setup guide & handover notes",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Express", "Python", "Django", "PHP", "Laravel", "PostgreSQL"],
    useCases: [
      "High-converting SaaS marketing sites & web apps",
      "Customer dashboards and self-service portals",
      "Legacy PHP or jQuery migrations to Next.js",
      "API-first web platforms for partner ecosystems",
    ],
    timelineRange: "3 – 10 weeks",
    pricingPlaceholder: "[Starting range — e.g., $2,000+ / ₹1.5L+]",
    faqs: [
      {
        question: "Which stack do you recommend for new projects?",
        answer:
          "For most modern web products we recommend Next.js, TypeScript, Tailwind CSS, and PostgreSQL — and we happily work with Python or PHP when it better fits your team.",
      },
      {
        question: "Will the site work smoothly on mobile devices?",
        answer:
          "Every screen is built mobile-first and tested across phone, tablet, laptop, and wide desktop viewports.",
      },
    ],
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    category: "Mobile Engineering",
    icon: "smartphone",
    tagline: "Smooth iOS and Android apps from a single well-crafted codebase.",
    summary:
      "Cross-platform mobile apps built with Flutter and React Native — complete with push notifications, offline support, and store submission.",
    problem:
      "Building and maintaining separate native iOS and Android codebases doubles engineering time and delays product updates.",
    solution:
      "We ship crisp, responsive cross-platform apps using Flutter or React Native wired to secure cloud APIs, analytics, and automated release pipelines.",
    featuredOnHome: true,
    included: [
      "Cross-platform iOS & Android engineering (Flutter / React Native)",
      "API integration, offline caching & push notifications",
      "Payments, maps, camera & native device integrations",
      "App Store & Google Play release preparation",
      "Crash reporting, analytics & post-launch bug fixes",
    ],
    deliverables: [
      "Signed iOS & Android builds",
      "Shared codebase & documentation",
      "Store listing assets checklist",
      "Update & release workflow guide",
    ],
    technologies: ["Flutter", "Dart", "React Native", "Expo", "Firebase", "TypeScript", "REST APIs", "GraphQL"],
    useCases: [
      "On-demand booking & delivery applications",
      "Field-service and staff operations apps",
      "Customer loyalty, fitness & community apps",
      "Companion mobile apps for existing SaaS platforms",
    ],
    timelineRange: "6 – 14 weeks",
    pricingPlaceholder: "[Starting range — e.g., $4,500+ / ₹3.5L+]",
    faqs: [
      {
        question: "Should we choose Flutter or React Native?",
        answer:
          "If your team already writes React and TypeScript, React Native keeps everything unified. For rich custom UI and consistent rendering across devices, Flutter is often ideal.",
      },
      {
        question: "Do you handle App Store and Play Store publishing?",
        answer:
          "Yes. We guide you through developer accounts, build signing, review checklists, and submission on both stores.",
      },
    ],
  },
  {
    slug: "ecommerce-websites",
    title: "Websites & E-Commerce Stores",
    shortTitle: "Websites & E-Commerce",
    category: "Commerce & CMS",
    icon: "shopping-bag",
    tagline: "High-trust business websites and fast online stores that convert.",
    summary:
      "Custom WordPress, WooCommerce, Shopify, and headless Next.js storefronts built for easy content editing, speed, and reliable checkouts.",
    problem:
      "Bloated themes and clunky checkout flows hurt mobile conversions, search rankings, and day-to-day store management.",
    solution:
      "We build clean, SEO-ready websites and online stores with payment gateways, shipping rules, tax setup, and simple admin workflows your team can update.",
    featuredOnHome: true,
    included: [
      "Custom business websites & landing pages",
      "Shopify theme customization & WooCommerce stores",
      "Payment gateway setup (Razorpay, Stripe, PayPal)",
      "Inventory, shipping, coupons & GST/tax configuration",
      "On-page SEO, analytics & conversion tracking",
    ],
    deliverables: [
      "Live responsive website or e-commerce store",
      "CMS editor training video / guide",
      "Backup, security & speed optimization checklist",
      "Post-launch support window",
    ],
    technologies: ["Shopify", "WordPress", "WooCommerce", "Next.js", "Stripe", "Razorpay", "Tailwind CSS"],
    useCases: [
      "D2C brand storefronts and multi-currency stores",
      "B2B catalogs and quote-request portals",
      "Corporate websites for agencies, clinics & consultants",
      "Headless commerce migrations for faster load times",
    ],
    timelineRange: "2 – 6 weeks",
    pricingPlaceholder: "[Starting range — e.g., $1,200+ / ₹85,000+]",
    faqs: [
      {
        question: "Can we edit pages and add products ourselves?",
        answer:
          "Yes. Whether we build on Shopify, WordPress, or a headless CMS, your team gets an intuitive dashboard and a quick handover walkthrough.",
      },
      {
        question: "Which payment gateways do you integrate?",
        answer:
          "We regularly integrate Razorpay, Stripe, PayPal, Cashfree, and PhonePe depending on your target countries and currency needs.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design & Product Systems",
    shortTitle: "UI/UX Design",
    category: "Design",
    icon: "palette",
    tagline: "Clear, intuitive interfaces designed before a single line of code.",
    summary:
      "Wireframes, interactive Figma prototypes, responsive design systems, and UX audits built for clarity, accessibility, and developer handover.",
    problem:
      "Jumping straight into development without clear user flows causes costly rework, confusing navigation, and low user adoption.",
    solution:
      "We map user journeys first, validate layouts through interactive prototypes, and hand off clean component-based Figma files with design tokens.",
    featuredOnHome: true,
    included: [
      "User flow mapping & information architecture",
      "Low-fidelity wireframes & interactive Figma prototypes",
      "High-fidelity UI design for web and mobile",
      "Reusable design system (tokens, typography, components)",
      "Developer-ready specs & accessibility contrast review",
    ],
    deliverables: [
      "Organized Figma project with component library",
      "Clickable prototype for stakeholder testing",
      "Responsive breakpoints (mobile, tablet, desktop)",
      "Design-to-code QA review",
    ],
    technologies: ["Figma", "Prototyping", "Design Tokens", "WCAG 2.2", "Tailwind CSS"],
    useCases: [
      "Redesigning dated SaaS dashboards for better usability",
      "Validating a startup concept with an investor-ready prototype",
      "Creating a unified design system across web and mobile",
      "Conversion-focused landing page design",
    ],
    timelineRange: "2 – 5 weeks",
    pricingPlaceholder: "[Starting range — e.g., $1,000+ / ₹75,000+]",
    faqs: [
      {
        question: "Can we hire you for UI/UX design only?",
        answer:
          "Yes. You can engage us purely for discovery, wireframing, and Figma design — or continue seamlessly into engineering with our developers.",
      },
      {
        question: "How many revision rounds are included?",
        answer:
          "We share progress early and often at the wireframe and visual stages so feedback stays fast and structured, with agreed revision rounds per milestone.",
      },
    ],
  },
  {
    slug: "ai-automation",
    title: "AI Solutions, Chatbots & Automation",
    shortTitle: "AI & Automation",
    category: "AI Engineering",
    icon: "sparkles",
    tagline: "Practical AI features and automations that save real hours.",
    summary:
      "Custom chatbots, document processing pipelines, LLM workflow integrations, and business process automation built responsibly and securely.",
    problem:
      "Teams waste hours every week on repetitive support replies, data entry, document extraction, and manual follow-ups.",
    solution:
      "We integrate practical AI assistants and automated workflows directly into your tools and databases — with human oversight, clear guardrails, and predictable API costs.",
    featuredOnHome: true,
    included: [
      "AI readiness review & high-ROI automation scoping",
      "Knowledge-base chatbots & RAG support assistants",
      "Document parsing, summarization & classification pipelines",
      "Workflow automation across CRM, email, Slack & WhatsApp",
      "Prompt engineering, evaluation checks & cost monitoring",
    ],
    deliverables: [
      "Working AI feature or automation pipeline",
      "Guardrails, fallback logic & logging dashboard",
      "Prompt & API cost documentation",
      "Team guide for updating knowledge sources",
    ],
    technologies: ["OpenAI API", "Gemini API", "LangChain", "Python", "Next.js", "n8n", "pgvector", "Webhooks"],
    useCases: [
      "24/7 customer support chatbots trained on your docs",
      "Automated invoice, resume, or PDF data extraction",
      "Lead qualification and CRM follow-up automations",
      "Internal Q&A assistants over company SOPs",
    ],
    timelineRange: "2 – 8 weeks",
    pricingPlaceholder: "[Starting range — e.g., $1,800+ / ₹1.2L+]",
    faqs: [
      {
        question: "Will customer data be used to train public AI models?",
        answer:
          "No. We configure business-tier APIs with data-privacy settings and limit the context sent to models strictly to what each workflow needs.",
      },
      {
        question: "Can AI plug into our existing software?",
        answer:
          "Yes. Most engagements embed AI capabilities directly into your existing web app, CRM, helpdesk, or WhatsApp workflows via APIs.",
      },
    ],
  },
  {
    slug: "api-integrations",
    title: "API & Third-Party Integrations",
    shortTitle: "API Integrations",
    category: "Systems Engineering",
    icon: "plug",
    tagline: "Connect the tools your business already depends on.",
    summary:
      "Custom REST/GraphQL APIs, webhook handlers, payment systems, CRM syncs, WhatsApp Business integrations, and ERP connectors.",
    problem:
      "When your software platforms do not talk to each other, teams end up copying data manually and making decisions on stale numbers.",
    solution:
      "We build resilient, retry-safe integrations with clear monitoring, error alerts, and clean documentation so data flows reliably behind the scenes.",
    featuredOnHome: false,
    included: [
      "Custom REST, GraphQL & webhook API design",
      "Payment gateways, shipping & accounting integrations",
      "CRM, ERP, email & WhatsApp Business API syncs",
      "Rate-limiting, idempotency & retry queues",
      "Integration logging, alerting & API docs",
    ],
    deliverables: [
      "Production-ready integration service",
      "OpenAPI specification & webhook contract docs",
      "Monitoring & failure-alert configuration",
    ],
    technologies: ["Node.js", "Python", "TypeScript", "REST", "GraphQL", "Webhooks", "Redis", "Stripe", "Razorpay"],
    useCases: [
      "Syncing e-commerce orders with accounting & logistics tools",
      "Building public partner APIs for SaaS products",
      "Connecting lead forms to CRMs and automated messaging",
      "Consolidating multiple vendor feeds into one dashboard",
    ],
    timelineRange: "1 – 5 weeks",
    pricingPlaceholder: "[Starting range — e.g., $900+ / ₹65,000+]",
    faqs: [
      {
        question: "What happens if a third-party API goes down temporarily?",
        answer:
          "We design integrations with retries, dead-letter logging, and idempotency keys so transient failures never lose orders or duplicate records.",
      },
    ],
  },
  {
    slug: "cloud-devops",
    title: "Cloud, DevOps & Server Management",
    shortTitle: "Cloud & DevOps",
    category: "Infrastructure",
    icon: "cloud",
    tagline: "Predictable deployments, secure servers, and calm releases.",
    summary:
      "AWS setup, Linux server hardening, Docker containerization, CI/CD pipelines, monitoring, backups, and smooth cloud migrations.",
    problem:
      "Manual FTP uploads, unmonitored servers, and missing backups turn small bugs into stressful outages.",
    solution:
      "We automate builds and deployments, harden your infrastructure, configure observability and backups, and keep cloud bills sensible.",
    featuredOnHome: false,
    included: [
      "AWS, Vercel, DigitalOcean & Linux VPS provisioning",
      "Docker setup & automated CI/CD (GitHub Actions)",
      "SSL, firewall hardening, secrets & backup automation",
      "Uptime monitoring, log aggregation & error alerts",
      "Zero-downtime migrations & cost review",
    ],
    deliverables: [
      "Infrastructure configuration & deployment scripts",
      "CI/CD pipeline repository setup",
      "Monitoring dashboard & incident runbook",
    ],
    technologies: ["AWS", "Docker", "Linux", "Nginx", "GitHub Actions", "Vercel", "Cloudflare", "PostgreSQL"],
    useCases: [
      "Setting up staging and production pipelines for a new SaaS",
      "Migrating legacy shared hosting to resilient cloud servers",
      "Hardening Linux servers with automated daily backups",
      "Auditing and reducing monthly cloud infrastructure costs",
    ],
    timelineRange: "1 – 4 weeks",
    pricingPlaceholder: "[Starting range — e.g., $800+ / ₹55,000+]",
    faqs: [
      {
        question: "Will we keep direct admin access to our cloud accounts?",
        answer:
          "Always. We work inside your own AWS, Vercel, or VPS accounts with least-privilege IAM roles so you retain full ownership.",
      },
    ],
  },
  {
    slug: "maintenance-support",
    title: "Maintenance & Ongoing Support",
    shortTitle: "Maintenance & Support",
    category: "Care & Reliability",
    icon: "shield-check",
    tagline: "Dependable engineers watching over your product after launch.",
    summary:
      "Proactive updates, security patches, bug fixes, minor enhancements, backups, and uptime checks under flexible monthly retainers.",
    problem:
      "Software is never truly finished — dependencies age, browsers change, and new bugs surface as traffic grows.",
    solution:
      "Our support plans keep your apps secure, fast, and evolving without the overhead of hiring a full-time maintenance team.",
    featuredOnHome: false,
    included: [
      "Regular dependency, framework & security patching",
      "Bug fixes, hotfixes & uptime monitoring",
      "Scheduled database & asset backup verification",
      "Monthly enhancement hours for small new features",
      "Direct communication channel & monthly summary",
    ],
    deliverables: [
      "Monthly health & updates report",
      "Documented change log on every release",
      "Agreed response-time window",
    ],
    technologies: ["Git", "Sentry", "GitHub Actions", "WordPress", "Next.js", "Node.js", "AWS", "Linux"],
    useCases: [
      "Post-launch care for newly delivered web and mobile apps",
      "Rescuing and stabilizing an existing codebase",
      "Ongoing updates for business websites and stores",
      "Seasonal readiness checks before major campaigns",
    ],
    timelineRange: "Monthly flexible retainer",
    pricingPlaceholder: "[Starting range — e.g., $400/mo / ₹25,000/mo]",
    faqs: [
      {
        question: "Can you maintain a project originally built by another team?",
        answer:
          "Yes. We begin with a short codebase and infrastructure audit to document risks and priorities before taking over ongoing care.",
      },
    ],
  },
  {
    slug: "seo-performance",
    title: "Technical SEO & Site Speed",
    shortTitle: "SEO & Performance",
    category: "Growth Engineering",
    icon: "gauge",
    tagline: "Better rankings and faster load times engineered from the code up.",
    summary:
      "Core Web Vitals optimization, structured data (JSON-LD), technical SEO audits, sitemap architecture, and conversion-focused improvements.",
    problem:
      "Even great websites struggle to grow if pages take too long to load, lack structured metadata, or confuse search crawlers.",
    solution:
      "We fix bottlenecks at the code level — optimizing images, scripts, caching, semantic markup, and schema — so both users and search engines love your site.",
    featuredOnHome: false,
    included: [
      "Core Web Vitals audit & bottleneck fixes (LCP, CLS, INP)",
      "Technical SEO (canonicals, sitemaps, robots, redirects)",
      "Structured data / JSON-LD schema implementation",
      "Image, font & JavaScript bundle optimization",
      "Analytics, Search Console & conversion event setup",
    ],
    deliverables: [
      "Before/after performance & technical SEO report",
      "Implemented code & metadata improvements",
      "90-day prioritized content & technical roadmap",
    ],
    technologies: ["Lighthouse", "Next.js", "GA4", "Search Console", "Cloudflare", "JSON-LD", "Schema.org"],
    useCases: [
      "Fixing slow WordPress, Shopify, or React sites",
      "Preparing a redesigned website launch without losing rankings",
      "Improving mobile checkout speed for e-commerce brands",
      "Adding rich structured data for services, FAQs & articles",
    ],
    timelineRange: "1 – 3 weeks (or monthly)",
    pricingPlaceholder: "[Starting range — e.g., $600+ / ₹40,000+]",
    faqs: [
      {
        question: "Do you guarantee #1 Google rankings?",
        answer:
          "No honest agency can guarantee rankings. We focus on controllable engineering fundamentals — speed, crawlability, structure, and clear content — that steadily improve visibility.",
      },
    ],
  },
];

export const featuredServices = services.filter((s) => s.featuredOnHome);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}
