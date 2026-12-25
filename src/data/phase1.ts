// Editable Phase 1 data for CodeNestTech.
// Strict rule: never invent clients, testimonials, results, experience or certificates.
// Replace [ADD] placeholders with verified real details before launch.

export interface CoreService {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlights: string[];
  href: string;
  icon:
    | "globe"
    | "smartphone"
    | "layout"
    | "server"
    | "palette"
    | "sparkles"
    | "cloud"
    | "shield"
    | "wrench";
}

export const CORE_SERVICES: CoreService[] = [
  {
    id: "web-apps",
    number: "01",
    title: "Web Apps",
    summary:
      "Business websites, SaaS platforms, admin panels, enterprise dashboards, customer portals, and custom web apps.",
    highlights: ["Business Websites & SaaS", "Admin Panels & Portals", "Custom Enterprise Apps"],
    href: "/services/web-development",
    icon: "globe",
  },
  {
    id: "mobile-apps",
    number: "02",
    title: "Mobile Apps",
    summary:
      "Android, iOS, and React Native cross-platform apps engineered for smooth performance and long-term maintenance.",
    highlights: ["Android & iOS", "React Native", "App Maintenance"],
    href: "/services/mobile-app-development",
    icon: "smartphone",
  },
  {
    id: "frontend",
    number: "03",
    title: "Frontend",
    summary:
      "Responsive, interactive, accessible, and scalable interfaces built with modern React, Next.js, and TypeScript.",
    highlights: ["Responsive UI", "Interactive States", "Design Systems"],
    href: "/services/web-development",
    icon: "layout",
  },
  {
    id: "backend",
    number: "04",
    title: "Backend",
    summary:
      "REST and GraphQL APIs, database architecture, authentication, microservices, and third-party integrations.",
    highlights: ["REST & GraphQL APIs", "Auth & Databases", "Microservices"],
    href: "/services/api-integrations",
    icon: "server",
  },
  {
    id: "ui-ux",
    number: "05",
    title: "UI/UX Design",
    summary:
      "User research, wireframes, interactive prototypes, web and mobile design, and scalable Figma design systems.",
    highlights: ["Research & Wireframes", "Figma Prototypes", "Design Systems"],
    href: "/services/ui-ux-design",
    icon: "palette",
  },
  {
    id: "ai-automation",
    number: "06",
    title: "AI & Automation",
    summary:
      "Chatbots, AI agents, AI-powered apps, LLM integration, and workflow and business process automation.",
    highlights: ["Chatbots & AI Agents", "LLM Integration", "Workflow Automation"],
    href: "/services/ai-automation",
    icon: "sparkles",
  },
  {
    id: "cloud-devops",
    number: "07",
    title: "Cloud & DevOps",
    summary:
      "AWS, Azure, Google Cloud, Docker, CI/CD, Jenkins, reliable deployments, and proactive monitoring.",
    highlights: ["AWS · Azure · GCP", "Docker & CI/CD", "Jenkins & Monitoring"],
    href: "/services/cloud-devops",
    icon: "cloud",
  },
  {
    id: "testing-qa",
    number: "08",
    title: "Testing & QA",
    summary:
      "Manual, automation, API, performance, and cross-browser testing with structured bug fixing before release.",
    highlights: ["Manual & Automation", "API & Performance", "Cross-Browser QA"],
    href: "/services/website-maintenance",
    icon: "shield",
  },
  {
    id: "support",
    number: "09",
    title: "Support & Growth",
    summary:
      "Continuous improvements, legacy modernization, speed optimization, security updates, and new feature delivery.",
    highlights: ["Legacy Modernization", "Security & Speed", "New Features"],
    href: "/services/website-maintenance",
    icon: "wrench",
  },
];

export const SOLUTIONS_LIST = [
  "SaaS Platforms",
  "ERP Systems",
  "CRM Platforms",
  "HRMS Suites",
  "E-Commerce",
  "Marketplaces",
  "LMS Platforms",
  "Student Portals",
  "AI Products",
  "Healthcare",
  "Fintech",
  "Logistics",
  "Real Estate",
  "Booking Systems",
  "Custom Enterprise",
] as const;

export const PRODUCT_FEATURES = [
  "Login & User Roles",
  "Dashboards",
  "Payments",
  "Invoicing",
  "Live Chat",
  "Notifications",
  "Search & Filters",
  "Analytics",
  "File Sharing",
  "Workflow Builders",
  "Third-Party Integrations",
] as const;

export interface DemoProject {
  slug: string;
  title: string;
  label: "Concept" | "In-house";
  category: "SaaS" | "Web App" | "Mobile" | "AI & Automation" | "E-Commerce";
  summary: string;
  problem: string;
  solution: string;
  stack: string[];
  features: string[];
  contribution: string;
  resultNote: string;
  href: string;
  gradient: string;
}

export const FEATURED_DEMO_PROJECTS: DemoProject[] = [
  {
    slug: "workflow-saas-platform",
    title: "Multi-Tenant Operations & SaaS Suite",
    label: "Concept",
    category: "SaaS",
    summary:
      "Concept architecture demonstrating team workspaces, role-based access, scheduling dashboards, and automated invoicing.",
    problem: "[ADD real client problem once published — concept models manual multi-team coordination.]",
    solution:
      "Structured Next.js + PostgreSQL workspace with isolated tenants, granular user roles, and clean reporting flows.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    features: ["Login & Roles", "Dashboards", "Invoicing", "Notifications"],
    contribution: "Architecture, UI/UX, Frontend, Backend API",
    resultNote: "[ADD verified results once live]",
    href: "/work/workflow-saas-platform",
    gradient: "from-[#1E3A8A] via-blue-700 to-indigo-700",
  },
  {
    slug: "ai-support-knowledge-assistant",
    title: "AI Knowledge Search & Support Agent",
    label: "In-house",
    category: "AI & Automation",
    summary:
      "In-house reference build for document indexing, citation-backed LLM answers, and human escalation workflows.",
    problem: "[ADD real client problem — models scattered internal docs slowing down support replies.]",
    solution:
      "Python FastAPI ingestion service paired with a clean React chat interface and source citation panel.",
    stack: ["React", "Python", "MongoDB", "Docker"],
    features: ["Live Chat", "Search", "AI Agents", "Analytics"],
    contribution: "AI Pipeline, Backend API, Frontend UI, QA",
    resultNote: "[ADD verified results once live]",
    href: "/work/ai-support-knowledge-assistant",
    gradient: "from-violet-700 via-indigo-700 to-blue-700",
  },
  {
    slug: "modern-commerce-portal",
    title: "Marketplace & Order Management App",
    label: "Concept",
    category: "E-Commerce",
    summary:
      "Concept storefront and vendor dashboard supporting catalog search, checkout payments, order tracking, and mobile UX.",
    problem: "[ADD real client problem — models fragmented vendor catalogs and manual order updates.]",
    solution:
      "Fast responsive web app with vendor portals, payment gateway hooks, and real-time order notifications.",
    stack: ["Next.js", "React Native", "Node.js", "AWS"],
    features: ["Payments", "Vendor Portal", "Search", "File Sharing"],
    contribution: "UI/UX Design, Web & Mobile, Cloud Setup",
    resultNote: "[ADD verified results once live]",
    href: "/work/modern-commerce-portal",
    gradient: "from-[#0F172A] via-[#1E3A8A] to-sky-700",
  },
  {
    slug: "lms-student-portal-concept",
    title: "LMS & Student Learning Portal",
    label: "Concept",
    category: "Web App",
    summary:
      "Concept education platform with course modules, progress dashboards, assignments, role logins, and announcements.",
    problem: "[ADD real client problem — models scattered course material and manual attendance tracking.]",
    solution:
      "Clean role-separated dashboards for students, instructors, and admins built for clarity on mobile and desktop.",
    stack: ["React", "TypeScript", "PostgreSQL", "Docker"],
    features: ["Login & Roles", "Analytics", "File Sharing", "Notifications"],
    contribution: "UI/UX, Frontend, Backend, Testing & QA",
    resultNote: "[ADD verified results once live]",
    href: "/work",
    gradient: "from-blue-900 via-indigo-800 to-violet-700",
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  clientGets: string[];
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Discovery & Requirements",
    summary: "We align on your business goals, target users, core features, and technical constraints.",
    clientGets: ["Requirement summary doc", "Feature priority list", "Risk & dependency notes"],
  },
  {
    step: "02",
    title: "Planning & Strategy",
    summary: "We turn requirements into a realistic roadmap, architecture plan, and clear sprint milestones.",
    clientGets: ["System architecture outline", "Sprint roadmap & timeline", "Clear milestone estimate"],
  },
  {
    step: "03",
    title: "UI/UX Design",
    summary: "User flows, wireframes, and polished Figma prototypes you review and approve before coding.",
    clientGets: ["Clickable Figma prototype", "Web & mobile screens", "Reusable design system"],
  },
  {
    step: "04",
    title: "Frontend Development",
    summary: "Responsive, accessible, and fast interfaces engineered with clean reusable components.",
    clientGets: ["Live staging preview URL", "Mobile-first UI screens", "Clean TypeScript codebase"],
  },
  {
    step: "05",
    title: "Backend & APIs",
    summary: "Secure databases, auth roles, REST/GraphQL APIs, payments, and third-party integrations.",
    clientGets: ["Documented API endpoints", "Role-based auth & database", "Integration test suite"],
  },
  {
    step: "06",
    title: "Testing & QA",
    summary: "Manual, automated, API, performance, and cross-browser testing to catch bugs before launch.",
    clientGets: ["QA test checklist & report", "Bug fixes across devices", "Performance audit notes"],
  },
  {
    step: "07",
    title: "Deployment & Launch",
    summary: "Cloud provisioning, Docker/CI/CD pipelines, monitoring, and smooth production release.",
    clientGets: ["Production deployment", "CI/CD pipeline & backups", "Full repo & IP handover"],
  },
  {
    step: "08",
    title: "Maintenance & Growth",
    summary: "Ongoing feature sprints, security patches, speed tuning, and reliable post-launch support.",
    clientGets: ["Monitoring & updates", "Priority bug resolution", "Roadmap feature releases"],
  },
];

export const PHASE1_TECH_STACK = [
  { name: "React", layer: "Frontend" },
  { name: "Next.js", layer: "Full-Stack" },
  { name: "TypeScript", layer: "Language" },
  { name: "Node.js", layer: "Backend" },
  { name: "Python", layer: "Backend & AI" },
  { name: "React Native", layer: "Mobile" },
  { name: "PostgreSQL", layer: "SQL Database" },
  { name: "MongoDB", layer: "NoSQL DB" },
  { name: "AWS", layer: "Cloud" },
  { name: "Docker", layer: "Containers" },
  { name: "Jenkins", layer: "CI/CD" },
  { name: "Figma", layer: "UI/UX Design" },
] as const;

export const WHY_CHOOSE_PILLARS = [
  {
    title: "Experienced Team",
    description:
      "Multi-disciplinary developers across frontend, backend, mobile, UI/UX, AI, QA, DevOps, and project delivery.",
  },
  {
    title: "End-to-End Delivery",
    description:
      "From discovery and Figma prototypes to APIs, testing, cloud launch, and ongoing growth — under one roof.",
  },
  {
    title: "Quality & Security",
    description:
      "Code reviews, role-based access, clean testing practices, and security-first defaults baked into every sprint.",
  },
  {
    title: "Scalable Solutions",
    description:
      "Modular architecture and proven cloud foundations designed to grow smoothly with your users and data.",
  },
  {
    title: "Transparent Communication",
    description:
      "Direct access to the team building your product, honest timelines, and weekly live staging demos.",
  },
  {
    title: "Ongoing Support",
    description:
      "We stay beside you after launch for enhancements, monitoring, security updates, and new roadmap phases.",
  },
] as const;

export const SERVICE_PLANS = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Website or MVP",
    description: "Ideal for startups and small businesses validating an idea or launching a sharp web presence.",
    team: "Frontend / Full-Stack Dev + UI/UX",
    timeline: "2 – 4 weeks (milestone-based)",
    support: "Post-launch care & handover",
    price: "Get a Quote",
    deliverables: [
      "Discovery & clear scope blueprint",
      "Responsive UI/UX design in Figma",
      "Production website or core MVP build",
      "Basic QA, deployment & repo handover",
    ],
    featured: false,
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Complete web or mobile product",
    description: "End-to-end delivery for full SaaS platforms, business systems, or cross-platform mobile apps.",
    team: "Frontend, Backend, UI/UX, QA & PM",
    timeline: "5 – 10 weeks (weekly sprints)",
    support: "Priority launch & sprint support",
    price: "Get a Quote",
    deliverables: [
      "Full architecture, design system & prototypes",
      "Web / mobile app + APIs & database",
      "Payments, roles, dashboards & integrations",
      "Automated QA, CI/CD launch & handover docs",
    ],
    featured: true,
  },
  {
    id: "dedicated",
    name: "Dedicated Team",
    tagline: "Monthly developers",
    description: "Scale engineering capacity with developers embedded directly in your Slack, Jira, and Git workflow.",
    team: "Flexible pod of senior & specialist devs",
    timeline: "Flexible monthly retainer",
    support: "Continuous sprint & QA coverage",
    price: "Get a Quote",
    deliverables: [
      "Dedicated frontend, backend, mobile or AI devs",
      "Daily async updates & overlapping stand-ups",
      "Code reviews, QA & DevOps oversight",
      "Easy scale-up or shift as priorities evolve",
    ],
    featured: false,
  },
] as const;

export const TEAM_ROLES_PREVIEW = [
  { role: "Frontend Engineers", focus: "React, Next.js, TypeScript & UI Systems" },
  { role: "Backend & API Engineers", focus: "Node.js, Python, Databases & Auth" },
  { role: "Mobile App Developers", focus: "React Native, Android & iOS" },
  { role: "UI/UX Designers", focus: "Research, Wireframes & Figma Prototypes" },
  { role: "AI & Automation Specialists", focus: "LLM Apps, Agents & Workflow Automation" },
  { role: "QA, DevOps & PM", focus: "Testing, AWS/Docker/Jenkins & Delivery" },
] as const;

export const EXPERIENCE_TIMELINE_PLACEHOLDERS = [
  {
    period: "[ADD Year / Period]",
    title: "[ADD Milestone or Project Experience]",
    detail: "[ADD concise verified summary of the team, product or delivery milestone.]",
  },
  {
    period: "[ADD Year / Period]",
    title: "[ADD Milestone or Expansion]",
    detail: "[ADD concise verified summary — never invent dates, clients or metrics.]",
  },
  {
    period: "[ADD Year / Period]",
    title: "[ADD Current Studio Focus]",
    detail: "[ADD verified details about CodeNestTech's active product engineering capabilities.]",
  },
] as const;

export const CERTIFICATE_PLACEHOLDERS = [
  {
    name: "[ADD Certificate Name]",
    holder: "[ADD Holder Name]",
    issuer: "[ADD Issuer Organization]",
    date: "[ADD Date]",
    verifyHref: "",
  },
  {
    name: "[ADD Certificate Name]",
    holder: "[ADD Holder Name]",
    issuer: "[ADD Issuer Organization]",
    date: "[ADD Date]",
    verifyHref: "",
  },
  {
    name: "[ADD Certificate Name]",
    holder: "[ADD Holder Name]",
    issuer: "[ADD Issuer Organization]",
    date: "[ADD Date]",
    verifyHref: "",
  },
] as const;

// Testimonials stay hidden on the homepage until real, verified client quotes are added.
export interface RealTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const REAL_TESTIMONIALS: RealTestimonial[] = [];
