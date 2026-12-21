export const trustMarkets = "Clients across India, UK, USA & UAE";

// Clearly marked placeholder logos — replace with real client names once approved
export const placeholderClients = [
  { name: "[Client Name 01]", sector: "SaaS · UK" },
  { name: "[Client Name 02]", sector: "Fintech · India" },
  { name: "[Client Name 03]", sector: "E-Commerce · UAE" },
  { name: "[Client Name 04]", sector: "Healthcare · USA" },
  { name: "[Client Name 05]", sector: "Logistics · India" },
  { name: "[Client Name 06]", sector: "EdTech · Europe" },
];

export const whyChooseUs = [
  {
    icon: "message-square",
    title: "Talk directly to developers",
    description:
      "Skip layers of account managers. Discuss scope, architecture, and trade-offs straight with the engineers building your software.",
  },
  {
    icon: "zap",
    title: "Fast, clear replies",
    description:
      "Expect honest status updates, working staging links, and thoughtful responses within one business day across time zones.",
  },
  {
    icon: "file-code",
    title: "Clean, documented code",
    description:
      "Type-safe codebases, readable structure, code reviews, and written setup documentation so your product stays easy to extend.",
  },
  {
    icon: "key-round",
    title: "Clean handover & ownership",
    description:
      "Your Git repositories, cloud accounts, and designs stay yours from day one — zero lock-in and full IP transfer.",
  },
  {
    icon: "badge-indian-rupee",
    title: "Fair, transparent pricing",
    description:
      "Clear milestone estimates or predictable monthly rates agreed upfront, with no hidden fees or surprise invoices.",
  },
  {
    icon: "life-buoy",
    title: "Ongoing support",
    description:
      "We do not disappear after launch. Stay with us for updates, monitoring, optimizations, and your next product milestones.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "We start with a focused 30-minute call to understand your goals, users, constraints, and what success looks like.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "You receive a clear scope, recommended tech stack, realistic timeline, milestone breakdown, and honest cost estimate.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "We map flows and build clean UI prototypes in Figma so you can see and refine the experience before coding begins.",
  },
  {
    step: "04",
    title: "Build",
    description:
      "Engineers ship in short, transparent sprints with regular demos, staging URLs, code reviews, and automated checks.",
  },
  {
    step: "05",
    title: "Launch & Support",
    description:
      "We handle deployment, monitoring, documentation, and handover — and stay on hand for ongoing care and growth.",
  },
];

export const engagementModels = [
  {
    id: "fixed-project",
    name: "Fixed-Price Project",
    bestFor: "Well-scoped websites, MVPs, and defined product releases",
    billing: "Milestone-based",
    commitment: "Scoped per deliverable",
    highlights: [
      "Clear specification, timeline, and budget upfront",
      "Payments tied to verified demo milestones",
      "Dedicated project lead & developer pod",
      "Full source code handover & post-launch bug window",
    ],
    ratePlaceholder: "[Custom quote after scoping]",
    ctaLabel: "Discuss a fixed project",
    featured: false,
  },
  {
    id: "dedicated-monthly",
    name: "Dedicated Developer",
    bestFor: "Startups & agencies needing continuous engineering velocity",
    billing: "Monthly retainer",
    commitment: "Flexible monthly renewal",
    highlights: [
      "Full-time developer embedded in your Slack, Jira & Git",
      "Daily async updates & overlapping stand-up hours",
      "Direct senior oversight on code quality & architecture",
      "Easy scale-up or replacement policy [placeholder terms]",
    ],
    ratePlaceholder: "[e.g., $1,800 – $3,800 / month]",
    ctaLabel: "Request a dedicated dev",
    featured: true,
  },
  {
    id: "hourly",
    name: "Hourly Engineering",
    bestFor: "Audits, bug fixes, integrations, advisory & smaller tasks",
    billing: "Tracked hours",
    commitment: "No long-term lock-in",
    highlights: [
      "Pay only for approved engineering hours used",
      "Transparent weekly timesheet & commit summary",
      "Great for legacy fixes, speed tuning & feature bursts",
      "Switch smoothly to monthly or fixed-scope anytime",
    ],
    ratePlaceholder: "[e.g., $20 – $45 / hour]",
    ctaLabel: "Book hourly help",
    featured: false,
  },
];

export const hireRoles = [
  {
    title: "Full-Stack Developers",
    stack: "Next.js, React, Node.js, TypeScript, PostgreSQL",
    description: "End-to-end product builders comfortable across UI, APIs, and database design.",
  },
  {
    title: "Frontend Developers",
    stack: "React, Next.js, Tailwind CSS, TypeScript, Accessibility",
    description: "Pixel-accurate interfaces, design systems, and crisp performance engineering.",
  },
  {
    title: "Backend Developers",
    stack: "Node.js, Python, Django/FastAPI, PHP/Laravel, SQL",
    description: "Scalable APIs, integrations, background jobs, and secure data architecture.",
  },
  {
    title: "Mobile Developers",
    stack: "Flutter, React Native, Expo, Firebase",
    description: "Cross-platform iOS & Android engineers focused on smooth native-like UX.",
  },
  {
    title: "UI/UX Designers",
    stack: "Figma, Design Systems, Prototyping, UX Research",
    description: "Product designers turning messy workflows into simple, accessible screens.",
  },
  {
    title: "DevOps & Cloud Engineers",
    stack: "AWS, Docker, Linux, GitHub Actions, Cloudflare",
    description: "Automated CI/CD pipelines, hardened infrastructure, backups, and monitoring.",
  },
  {
    title: "QA & Test Engineers",
    stack: "Playwright, Cypress, API Testing, Manual QA",
    description: "Catching edge cases early with structured test plans and automated smoke suites.",
  },
  {
    title: "AI / Automation Engineers",
    stack: "OpenAI / Gemini APIs, Python, RAG, n8n, Webhooks",
    description: "Building practical assistants, document pipelines, and workflow automations.",
  },
];

export const hireSteps = [
  {
    step: "01",
    title: "Share your requirement",
    description: "Tell us the role, stack, expected duration, and time-zone overlap you need.",
  },
  {
    step: "02",
    title: "Review shortlisted profiles",
    description: "We share carefully vetted engineers from our core team or partner network within 48 hours.",
  },
  {
    step: "03",
    title: "Interview directly",
    description: "Run a technical or culture-fit chat directly with the developers you will work with.",
  },
  {
    step: "04",
    title: "Start & collaborate",
    description: "Kick off with clear goals, direct Slack/Git access, and a structured trial window [placeholder].",
  },
];

export const freelancerBenefits = [
  {
    title: "Quality projects, zero bidding wars",
    description:
      "Focus on engineering and design while we handle client discovery, scoping, contracts, and payments.",
  },
  {
    title: "Clear specs & direct collaboration",
    description:
      "Every engagement comes with written scope notes, sensible timelines, and a supportive technical lead.",
  },
  {
    title: "Transparent, on-time payouts",
    description:
      "Agreed rates and predictable payout schedules with clear milestone tracking — no chasing invoices.",
  },
  {
    title: "Flexible remote engagement",
    description:
      "Collaborate asynchronously on project-based, part-time, or dedicated contracts from anywhere.",
  },
  {
    title: "Long-term partner growth",
    description:
      "Strong collaborators get first access to recurring retainers, SaaS builds, and agency overflow work.",
  },
  {
    title: "Respect for your craft",
    description:
      "We value clean code, honest estimates, and sustainable pace over late-night crunch culture.",
  },
];

export const vettingSteps = [
  {
    step: "01",
    title: "Application & Portfolio Review",
    description: "We review your GitHub, live apps, case studies, or design portfolio for real-world craft.",
  },
  {
    step: "02",
    title: "Short Practical Exercise",
    description: "A focused, realistic task (or walkthrough of past code) to see how you think and communicate.",
  },
  {
    step: "03",
    title: "Technical & Culture Call",
    description: "A friendly 30-minute conversation covering availability, communication style, and preferred stack.",
  },
  {
    step: "04",
    title: "Join the Partner Bench",
    description: "Once onboarded, we match you with relevant projects as soon as client needs fit your strengths.",
  },
];

export const techStackCategories = [
  {
    id: "frontend",
    label: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5 / CSS3", "Framer Motion"],
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Node.js", "Express", "Python", "FastAPI / Django", "PHP / Laravel", "GraphQL / REST"],
  },
  {
    id: "mobile",
    label: "Mobile",
    items: ["Flutter", "Dart", "React Native", "Expo", "Firebase", "App Store / Play"],
  },
  {
    id: "database",
    label: "Data & Cloud",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma", "Supabase"],
  },
  {
    id: "devops",
    label: "DevOps",
    items: ["AWS", "Docker", "Linux", "Nginx", "GitHub Actions", "Cloudflare / Vercel"],
  },
  {
    id: "ai-cms",
    label: "AI & Commerce",
    items: ["OpenAI API", "Gemini API", "LangChain / RAG", "Shopify", "WordPress / Woo", "Stripe / Razorpay"],
  },
];

// Clearly marked placeholder testimonials — NEVER replace with invented people or fake reviews
export const placeholderTestimonials = [
  {
    id: "t1",
    quote:
      "[Placeholder testimonial: Replace with a real client quote describing the problem you solved, how communication felt, and the outcome achieved.]",
    author: "[Client Name]",
    role: "[Role, Company Name]",
    location: "[City / Country]",
    engagement: "Custom Software & SaaS",
    isPlaceholder: true,
  },
  {
    id: "t2",
    quote:
      "[Placeholder testimonial: Replace with verified feedback from a dedicated developer client or startup founder who worked directly with your engineers.]",
    author: "[Client Name]",
    role: "[Founder / CTO, Company Name]",
    location: "[UK / USA / UAE]",
    engagement: "Dedicated Developer",
    isPlaceholder: true,
  },
  {
    id: "t3",
    quote:
      "[Placeholder testimonial: Replace with a genuine review about code quality, delivery speed, or ongoing support after launch.]",
    author: "[Client Name]",
    role: "[Operations Lead, Company Name]",
    location: "[India]",
    engagement: "Web App & Automation",
    isPlaceholder: true,
  },
];

export const homeFaqs = [
  {
    question: "How much does a custom website or software project cost?",
    answer:
      "Pricing depends on scope, integrations, and timeline. Small business websites and landing pages take less than multi-tenant SaaS products or mobile apps. After a free 30-minute discovery call, we share a transparent itemized estimate before any commitment.",
  },
  {
    question: "How do I start working with CodeNestTech?",
    answer:
      "Book a free 30-minute call or submit the enquiry form with a brief overview of your idea. You will hear directly from our team within one business day with initial thoughts and next steps.",
  },
  {
    question: "Will we own the source code and intellectual property?",
    answer:
      "Yes, 100%. Once project milestones are settled, full repository ownership, design files, cloud accounts, and IP rights belong entirely to you.",
  },
  {
    question: "Do you sign an NDA before discussing our idea?",
    answer:
      "Yes. If your project involves confidential business logic or unannounced products, we are happy to sign a mutual NDA before detailed discovery.",
  },
  {
    question: "How do you handle time zones for UK, USA, Europe, and UAE clients?",
    answer:
      "We operate on IST with dedicated daily overlap hours for UAE, Europe, UK, and US East Coast mornings. Combined with clear async updates, Loom walkthroughs, and staging links, projects keep moving smoothly.",
  },
  {
    question: "Can we hire just one developer instead of a full project team?",
    answer:
      "Yes. You can hire a single dedicated developer monthly, book flexible hourly support, or combine a lead engineer with specialists through our vetted partner network.",
  },
  {
    question: "What happens after our product launches?",
    answer:
      "Every build includes a documented handover and a bug-fix window. After that, you can run it independently with your internal team or stay on a flexible monthly maintenance retainer.",
  },
  {
    question: "How are payments structured?",
    answer:
      "Fixed-price projects are split across clear milestones tied to demoable progress. Dedicated developer retainers are billed monthly in advance. We support domestic bank/UPI transfers in India and international wire or card/Wise payments.",
  },
  {
    question: "Do you work with freelancers and remote developers?",
    answer:
      "Yes. Alongside our core team, we collaborate with vetted freelance engineers and designers across India and remotely. You can apply directly through our Freelancers & Partners page.",
  },
  {
    question: "Can you rescue or improve an existing codebase?",
    answer:
      "Yes. We regularly start with a short technical audit to identify security, speed, or architecture issues, then propose a practical plan to stabilize and extend the software.",
  },
];

export const companyValues = [
  {
    title: "Honest engineering over hype",
    description:
      "We recommend the simplest reliable tool for the job — and tell you honestly when a feature is not worth building yet.",
  },
  {
    title: "Direct, respectful communication",
    description:
      "No jargon walls, no ghosting, no hiding delays. If a risk appears, you hear about it early along with a concrete fix.",
  },
  {
    title: "Craft and maintainability",
    description:
      "Working software is the baseline. Clean naming, type safety, tests, and written docs make it pleasant to live with.",
  },
  {
    title: "Ownership mentality",
    description:
      "We treat client products, cloud budgets, and user trust as if they were our own.",
  },
  {
    title: "Continuous learning",
    description:
      "From Next.js and Flutter to practical AI tooling, we keep sharp so clients get modern, battle-tested solutions.",
  },
  {
    title: "Long-term partnerships",
    description:
      "We measure success not by launching a site once, but by clients who come back for version two and refer their peers.",
  },
];

export const engineeringPrinciples = [
  {
    title: "Code review on every change",
    description: "Every pull request is reviewed for clarity, edge cases, and security before merging.",
  },
  {
    title: "Automated checks & CI",
    description: "Type checking, linting, and critical-path smoke tests run before code reaches staging.",
  },
  {
    title: "Documentation as part of done",
    description: "READMEs, environment templates, API contracts, and handover notes ship alongside the code.",
  },
  {
    title: "Security & privacy by default",
    description: "Least-privilege access, input validation, parameterized queries, and secure secret handling.",
  },
];

export const teamStructure = {
  founder: {
    name: "[Founder Name]",
    role: "Founder & Lead Software Engineer",
    location: "[City], India",
    photoPlaceholder: "FN",
    bio: "[Placeholder bio: Write 2–3 honest sentences about your engineering background, the kinds of products you build, and why you started CodeNestTech. Do not invent credentials or past employers.]",
    focus: ["System Architecture", "Full-Stack Web & SaaS", "Client Discovery", "Code Review"],
  },
  projectRoles: [
    {
      role: "Lead Developer",
      badge: "Architecture & Quality",
      description:
        "Owns system design, technical trade-offs, code reviews, and direct engineering conversations with clients from day one.",
    },
    {
      role: "Full-Stack / Specialist Developers",
      badge: "Execution",
      description:
        "Core engineers and vetted partner specialists building web apps, mobile apps, APIs, e-commerce stores, and AI automations.",
    },
    {
      role: "Client Desk",
      badge: "Communication",
      description:
        "Keeps timelines clear, shares weekly progress summaries, schedules demo calls, and ensures nothing slips between messages.",
    },
    {
      role: "Operations & Delivery",
      badge: "Reliability",
      description:
        "Handles contracts, onboarding, billing clarity, QA checklists, deployment readiness, and post-launch handover documentation.",
    },
  ],
  openSeats: [
    {
      role: "Full-Stack Developer (Fresher)",
      href: "/careers/full-stack-developer-fresher",
      mode: "Remote / Hybrid",
    },
    {
      role: "Frontend Developer",
      href: "/careers/frontend-developer",
      mode: "Remote",
    },
    {
      role: "Software Engineering Intern",
      href: "/careers/software-engineering-intern",
      mode: "Remote / Internship",
    },
    {
      role: "Content & SEO Executive",
      href: "/careers/content-seo-executive",
      mode: "Remote",
    },
  ],
};

export const companyTimeline = [
  {
    period: "[Year / Milestone 1]",
    title: "CodeNestTech founded",
    description:
      "[Placeholder: Briefly note how CodeNestTech began as a developer-led studio focused on clean, honest software delivery.]",
  },
  {
    period: "[Year / Milestone 2]",
    title: "Expanding service capabilities",
    description:
      "[Placeholder: Describe adding full-stack SaaS, mobile apps, cloud DevOps, and AI workflow automation.]",
  },
  {
    period: "[Year / Milestone 3]",
    title: "Vetted freelancer & partner network",
    description:
      "[Placeholder: Highlight opening collaboration with vetted remote engineers and designers across India and globally.]",
  },
  {
    period: "Today",
    title: "Building for India, UK, USA & UAE",
    description:
      "Helping founders, SMEs, and agencies turn ideas into well-engineered software with direct developer access.",
  },
];

// Enterprise-style multi-practice divisions (inspired by how global IT consultancies organize capabilities)
export const practiceDivisions = [
  {
    id: "engineering",
    code: "01",
    name: "Software & Product Engineering",
    tagline: "Build, modernize, and scale core digital products.",
    description:
      "End-to-end delivery of multi-tenant SaaS platforms, enterprise web applications, cross-platform mobile apps, and resilient API architectures.",
    capabilities: [
      "Custom Software & SaaS",
      "Full-Stack Web (React / Next.js / Node / Python / PHP)",
      "Mobile Apps (Flutter & React Native)",
      "API & System Integrations",
    ],
    href: "/services/custom-software-saas",
  },
  {
    id: "ai-data",
    code: "02",
    name: "AI, Data & Intelligent Automation",
    tagline: "Practical AI woven cleanly into real operations.",
    description:
      "Production-ready chatbots, knowledge-base RAG assistants, document intelligence pipelines, and workflow automations with strict guardrails.",
    capabilities: [
      "Custom AI Assistants & Chatbots",
      "RAG & Internal Knowledge Search",
      "Document & Invoice Automation",
      "CRM, Email & WhatsApp Workflows",
    ],
    href: "/services/ai-automation",
  },
  {
    id: "cloud",
    code: "03",
    name: "Cloud, DevOps & Reliability",
    tagline: "Secure infrastructure engineered for calm releases.",
    description:
      "Multi-cloud architecture, containerized deployments, automated CI/CD pipelines, monitoring, and long-term application stability.",
    capabilities: [
      "AWS, Vercel & Cloud Infrastructure",
      "Docker & GitHub Actions CI/CD",
      "Linux Hardening, Backups & Monitoring",
      "Ongoing Maintenance & Support",
    ],
    href: "/services/cloud-devops",
  },
  {
    id: "digital-experience",
    code: "04",
    name: "Experience Design & Digital Commerce",
    tagline: "High-trust interfaces and fast revenue storefronts.",
    description:
      "Research-backed UI/UX systems, high-converting corporate sites, Shopify/WooCommerce stores, and technical SEO engineered from the code up.",
    capabilities: [
      "UI/UX Design & Figma Design Systems",
      "Corporate Sites & Landing Pages",
      "Shopify, WooCommerce & Headless Stores",
      "Core Web Vitals & Technical SEO",
    ],
    href: "/services/ui-ux-design",
  },
];

export const industriesServed = [
  {
    name: "Technology & SaaS",
    description: "B2B platforms, developer tools, multi-tenant dashboards, and startup MVPs.",
  },
  {
    name: "Financial Services & FinTech",
    description: "Payment workflows, billing engines, reporting portals, and compliance-ready UIs.",
  },
  {
    name: "Retail & E-Commerce",
    description: "D2C storefronts, B2B catalogs, checkout optimization, and ERP/inventory syncs.",
  },
  {
    name: "Healthcare & Wellness",
    description: "Booking systems, patient/client portals, scheduling tools, and internal dashboards.",
  },
  {
    name: "Logistics & Operations",
    description: "Field-service mobile apps, shift scheduling, route tracking, and status consoles.",
  },
  {
    name: "Education & Professional Services",
    description: "LMS portals, client workspaces, document automation, and high-trust web platforms.",
  },
];

export const clientSegments = [
  {
    title: "Early-Stage Startups",
    description:
      "Move cleanly from idea to working MVP with lean scoping, direct founder-to-engineer calls, and scalable foundations.",
  },
  {
    title: "Growing SMEs & Mid-Market",
    description:
      "Replace fragile spreadsheets and disconnected tools with custom software, automation, and dependable maintenance.",
  },
  {
    title: "Digital Agencies & IT Teams",
    description:
      "Extend delivery capacity through embedded dedicated developers, white-label pods, or our vetted specialist network.",
  },
];

export const globalDeliveryHubs = [
  {
    region: "India (Engineering HQ)",
    role: "Core architecture, full-stack engineering, AI & operations",
    overlap: "IST base · flexible overlap windows",
  },
  {
    region: "United Kingdom & Europe",
    role: "Product builds, SaaS engineering & dedicated developer teams",
    overlap: "4 – 6 hrs daily live overlap",
  },
  {
    region: "United States & Canada",
    role: "Startup MVPs, staff augmentation & async sprint delivery",
    overlap: "US East Coast morning overlap",
  },
  {
    region: "UAE & Middle East",
    role: "Enterprise portals, mobile apps, commerce & automation",
    overlap: "Near-identical working hours",
  },
];

