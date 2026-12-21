export interface CareerRole {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  postedAt: string;
  compensationPlaceholder: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  perks: string[];
}

export const careerRoles: CareerRole[] = [
  {
    slug: "full-stack-developer-fresher",
    title: "Full-Stack Developer (Fresher)",
    department: "Engineering",
    location: "India (Remote / Hybrid)",
    type: "Full-time",
    experience: "0 – 1 year",
    postedAt: "2026-12-01",
    compensationPlaceholder: "[Competitive fresher CTC — disclosed during screening]",
    summary:
      "Learn fast by building real web apps, APIs, and SaaS features alongside experienced developers with hands-on code reviews.",
    responsibilities: [
      "Build responsive UI components using React, Next.js, and TypeScript.",
      "Develop and test REST API endpoints with Node.js and PostgreSQL.",
      "Fix bugs, write clear pull-request descriptions, and incorporate review feedback.",
      "Collaborate directly with leads and teammates on sprint tasks.",
    ],
    requirements: [
      "Solid fundamentals in HTML, CSS, JavaScript, and Git.",
      "Basic hands-on projects using React or Node.js (college or personal repos welcome).",
      "Curiosity, willingness to ask questions early, and clear written English.",
      "Consistent internet connection and ability to work independently online.",
    ],
    niceToHave: [
      "Exposure to TypeScript, Tailwind CSS, or Next.js.",
      "Understanding of SQL databases and REST APIs.",
      "Active GitHub profile with clean READMEs.",
    ],
    perks: [
      "Direct mentorship & structured code reviews",
      "Remote-first flexibility",
      "Real-world SaaS, web & AI project exposure",
      "Growth path based on impact, not just tenure",
    ],
  },
  {
    slug: "frontend-developer",
    title: "Frontend Developer",
    department: "Engineering",
    location: "India (Remote)",
    type: "Full-time",
    experience: "1 – 3 years",
    postedAt: "2026-12-01",
    compensationPlaceholder: "[Based on experience — discussed transparently]",
    summary:
      "Own clean, fast, accessible interfaces across client web applications, SaaS dashboards, and marketing sites.",
    responsibilities: [
      "Translate Figma designs into responsive, pixel-accurate React/Next.js components.",
      "Maintain reusable UI libraries with Tailwind CSS and TypeScript.",
      "Optimize Core Web Vitals, accessibility (WCAG AA), and cross-browser consistency.",
      "Partner with backend engineers to wire APIs cleanly with proper loading/error states.",
    ],
    requirements: [
      "Proven experience with React, Next.js (App Router), TypeScript, and Tailwind CSS.",
      "Strong eye for spacing, typography, responsive layouts, and micro-interactions.",
      "Experience integrating REST APIs and form validation libraries (e.g., Zod / RHF).",
      "Comfortable debugging layout, state, and performance issues independently.",
    ],
    niceToHave: [
      "Experience with Framer Motion and accessible Radix/shadcn primitives.",
      "Basic familiarity with Playwright or unit testing.",
      "Understanding of technical SEO and structured data.",
    ],
    perks: [
      "Flexible remote culture",
      "Modern stack (Next.js, TypeScript, Tailwind CSS)",
      "Direct influence on product UI & design systems",
      "Zero needless meetings — focus time protected",
    ],
  },
  {
    slug: "software-engineering-intern",
    title: "Software Engineering Intern",
    department: "Engineering",
    location: "India (Remote)",
    type: "Internship (3 – 6 months)",
    experience: "Final-year student / Recent graduate",
    postedAt: "2026-12-01",
    compensationPlaceholder: "[Monthly stipend — shared on shortlisting]",
    summary:
      "A practical internship focused on shipping real features, learning professional Git workflows, and building portfolio-grade work.",
    responsibilities: [
      "Assist engineers with frontend pages, API testing, documentation, and bug fixes.",
      "Participate in sprint check-ins and learn code review standards.",
      "Build and demo assigned mini-modules end to end.",
    ],
    requirements: [
      "Pursuing or recently completed a CS/IT degree or equivalent self-taught track.",
      "Basic knowledge of JavaScript/TypeScript, React, or Python.",
      "Reliable availability for agreed weekly hours and eager attitude to learn.",
    ],
    niceToHave: [
      "At least 1–2 deployed personal or hackathon projects.",
      "Familiarity with Tailwind CSS or GitHub.",
    ],
    perks: [
      "Hands-on guidance from senior engineers",
      "Certificate & letter of recommendation upon strong completion",
      "Pre-placement offer opportunity for top performers",
    ],
  },
  {
    slug: "content-seo-executive",
    title: "Content & SEO Executive",
    department: "Growth & Marketing",
    location: "India (Remote)",
    type: "Full-time / Part-time",
    experience: "1 – 2 years",
    postedAt: "2026-12-01",
    compensationPlaceholder: "[Competitive package — discussed on call]",
    summary:
      "Write clear, honest technical and business content that helps founders understand software decisions and discover CodeNestTech organically.",
    responsibilities: [
      "Research keywords and plan editorial calendars for software, SaaS, AI, and web services.",
      "Write and optimize blog posts, service pages, case-study drafts, and meta tags.",
      "Monitor Google Search Console, GA4 trends, and internal linking hygiene.",
      "Collaborate with engineers to ensure technical accuracy in every published guide.",
    ],
    requirements: [
      "Clear, concise English writing — free of fluff and exaggerated claims.",
      "Hands-on understanding of on-page SEO, search intent, and content structure.",
      "Basic familiarity with Google Search Console and Analytics.",
    ],
    niceToHave: [
      "Experience writing for B2B SaaS, IT services, or developer audiences.",
      "Familiarity with Markdown/MDX or WordPress publishing.",
    ],
    perks: [
      "Flexible remote hours",
      "Direct access to engineers for authentic topic insights",
      "Creative ownership of the CodeNestTech editorial voice",
    ],
  },
];

export const hiringProcessSteps = [
  {
    step: "01",
    title: "Apply",
    description: "Send your basic details, resume or GitHub/portfolio link, and a short note on why this role fits.",
  },
  {
    step: "02",
    title: "Short Task",
    description: "A concise, practical exercise relevant to the actual work — never unpaid production work.",
  },
  {
    step: "03",
    title: "Interview",
    description: "A direct conversation with the founder/lead developer covering skills, goals, and how we work.",
  },
  {
    step: "04",
    title: "Offer",
    description: "Transparent written offer covering role scope, compensation, schedule, and onboarding date.",
  },
];

export function getCareerBySlug(slug: string): CareerRole | undefined {
  return careerRoles.find((role) => role.slug === slug);
}
