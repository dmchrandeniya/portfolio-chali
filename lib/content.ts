export const site = {
  name: "Chalindu",
  fullName: "Chalindu Hiran",
  role: "Fullstack Developer",
  tagline:
    "Fullstack developer focused on building production-grade web applications with React, TypeScript, and Next.js.",
  location: "Polgahawela, Sri Lanka",
  email: "dmchrandeniya@gmail.com",
  social: {
    github: "https://github.com/dmchrandeniya",
    linkedin: "https://linkedin.com/in/oshan",
    twitter: "https://twitter.com/oshan",
  },
};

export const about = {
  paragraphs: [
    "I'm a full-stack developer focused on building production-grade web applications across both frontend and backend. I work with modern technologies to deliver scalable, maintainable systems with a strong emphasis on performance, clean architecture, and developer experience.",

    "I'm currently building LMSLK, a learning management system for Wayamba President College in Sri Lanka. It's a full-stack platform where I’ve designed backend services with NestJS and PostgreSQL, alongside a responsive frontend using Next.js. The system includes reusable patterns for APIs, authentication, data tables, forms, advanced filtering, and state management.",

    "Beyond shipping features, I care about engineering craft — writing code that remains understandable, extensible, and reliable over time. I enjoy working across the stack, from database design and API architecture to polished UI interactions.",
  ],

  highlights: [
    { label: "Years building", value: "3+" },
    { label: "Production apps", value: "5" },
    { label: "Stack", value: "Any (FE + BE)" },
    { label: "Based in", value: "Sri Lanka" },
  ],
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  stack: string[];
  highlights: string[];
  problem: string;
  approach: string[];
  outcome: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    slug: "lmslk",
    index: "001",
    title: "LMSLK",
    summary:
      "Full-stack learning management system for a Sri Lankan educational institution.",
    year: "2025",
    role: "Full-stack Lead",
    stack: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Tailwind",
      "shadcn/ui",
      "Zustand",
      "TanStack Query",
    ],
    highlights: [
      "Designed end-to-end architecture across NestJS APIs and Next.js frontend",
      "Built a reusable DataTable system with server-driven pagination, filtering, and caching",
      "Implemented a shared recursive filtering engine across frontend and backend",
    ],
    problem:
      "Wayamba President College needed a centralized system to manage students, staff, courses, and academic workflows — replacing fragmented spreadsheets and manual processes.",
    approach: [
      "Designed a modular full-stack architecture where each domain (students, staff, courses) follows consistent patterns across database schema, API layer, validation, and UI.",
      "Implemented a scalable NestJS backend with DTO validation, query abstraction, and reusable service layers.",
      "Built a responsive Next.js frontend with reusable components, global UI state, and API integration via TanStack Query.",
    ],
    outcome: [
      "Onboarded 1,200+ student records with zero data-entry errors in the first cohort.",
      "Reduced feature development time significantly through reusable full-stack patterns.",
      "Established a scalable foundation for future academic and administrative modules.",
    ],
  },
  {
    slug: "erp-dashboard",
    index: "002",
    title: "ERP Dashboard System",
    summary:
      "Scalable frontend architecture for an enterprise resource planning platform.",
    year: "2024",
    role: "Frontend Engineer",
    stack: [
      "React",
      "TypeScript",
      "Tailwind",
      "shadcn/ui",
      "Formik",
      "Recharts",
    ],
    highlights: [
      "Standardized UI architecture across 30+ forms and data modules",
      "Introduced semantic design tokens enabling global theming and dark mode",
      "Reduced duplication through reusable component patterns",
    ],
    problem:
      "An internal ERP system lacked consistency — duplicated UI patterns, inconsistent styling, and high maintenance overhead.",
    approach: [
      "Extracted reusable UI primitives and established a consistent component architecture.",
      "Migrated styling to semantic tokens, decoupling UI from hardcoded values.",
      "Standardized form handling patterns to ensure predictable behavior across modules.",
    ],
    outcome: [
      "Reduced implementation complexity and improved maintainability.",
      "Enabled system-wide UI changes with minimal code modifications.",
      "Improved developer onboarding and productivity.",
    ],
  },
  {
    slug: "advanced-filter-engine",
    index: "003",
    title: "Advanced Filter Engine",
    summary:
      "Reusable full-stack query system for complex filtering and search.",
    year: "2024",
    role: "Full-stack Engineer",
    stack: [
      "NestJS",
      "TypeScript",
      "Next.js",
      "PostgreSQL",
      "TanStack Table",
      "Class Validator",
    ],
    highlights: [
      "Designed a recursive filtering system supporting unlimited nesting",
      "Built a shared contract between frontend UI and backend query engine",
      "Centralized filtering logic into a reusable backend service",
    ],
    problem:
      "Multiple systems required advanced filtering capabilities, but implementations were inconsistent, duplicated, and error-prone.",
    approach: [
      "Defined a shared FilterGroup / FilterCondition structure used across frontend and backend.",
      "Implemented a NestJS service that translates filter trees into optimized database queries.",
      "Built a composable frontend query builder integrated with table components.",
    ],
    outcome: [
      "Unified filtering across 15+ data modules.",
      "Eliminated redundant implementations and reduced backend errors.",
      "Enabled rapid development of new data-driven features.",
    ],
  },
  {
    slug: "json-viewer",
    index: "004",
    title: "JSON Viewer",
    summary:
      "High-performance JSON inspection tool for large and complex datasets.",
    year: "2024",
    role: "Engineer",
    stack: ["React", "TypeScript", "Tailwind"],
    highlights: [
      "Optimized traversal for large nested datasets",
      "Handled circular references safely without memory leaks",
      "Integrated seamlessly with application-wide theming",
    ],
    problem:
      "Developers needed a reliable way to inspect large and complex API responses, including deeply nested and circular data structures.",
    approach: [
      "Built an efficient traversal and indexing system for fast search across nested JSON.",
      "Implemented circular reference detection using WeakSet to prevent runtime crashes.",
      "Aligned styling with global theme tokens for consistency.",
    ],
    outcome: [
      "Maintained performance even with large payloads (>10MB).",
      "Prevented crashes caused by circular data structures.",
      "Reusable across multiple internal tools without configuration.",
    ],
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string;
};

export const experience: Experience[] = [
  {
    company: "LMSLK / Wayamba President College",
    role: "Full-stack Developer",
    period: "2025 — Present",
    description:
      "Leading the design and development of a full-stack learning management system used by students, staff, and administrators. Built scalable NestJS APIs, PostgreSQL data models, and a Next.js frontend with reusable UI and data-layer patterns. Introduced shared query systems, validation pipelines, and global UI state management.",
  },
  {
    company: "Independent / ERP Project",
    role: "Full-stack Engineer",
    period: "2023 — 2024",
    description:
      "Developed a modular ERP system spanning frontend and backend. Designed API structures, reusable form systems, and a generic DataTable architecture with advanced filtering. Standardized UI through semantic design tokens and improved maintainability across multiple modules.",
  },
  {
    company: "Freelance & Personal Projects",
    role: "Full-stack Developer",
    period: "2023 — Present",
    description:
      "Worked on multiple web applications across different domains, handling everything from database design and API development to frontend implementation. Focused on clean architecture, reusable patterns, and performance optimization.",
  },
  {
    company: "Open Source / Self-initiated Work",
    role: "Contributor & Builder",
    period: "2022 — Present",
    description:
      "Built and refined reusable utilities such as query builders, JSON viewers, and UI component systems. Explored patterns in state management, API abstraction, and scalable frontend-backend contracts.",
  },
  {
    company: "Earlier Work",
    role: "Frontend Developer",
    period: "2022 — 2023",
    description:
      "Developed React and TypeScript applications with a focus on component architecture, accessibility, and design systems. Built the foundation for later full-stack work by emphasizing clean, maintainable UI patterns.",
  },
];

export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: "Frontend Engineering",
    description:
      "Building production-grade interfaces with strong focus on performance, accessibility, and scalable component architecture.",
    items: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
    ],
  },
  {
    title: "Backend & APIs",
    description:
      "Designing scalable APIs, modular services, and clean backend architectures.",
    items: [
      "NestJS",
      "Node.js",
      "PostgreSQL",
      "TypeORM",
      "REST APIs",
      "JWT Auth",
      "Validation (class-validator / Yup)",
    ],
  },
  {
    title: "State, Data & Architecture",
    description:
      "Managing server state, client state, and data flow across complex applications.",
    items: [
      "TanStack Query",
      "TanStack Table",
      "Zustand",
      "Formik",
      "Yup",
      "API abstraction patterns",
      "Advanced filtering systems",
    ],
  },
  {
    title: "Tooling, DevOps & Workflow",
    description:
      "Modern development workflows with emphasis on consistency, automation, and maintainability.",
    items: [
      "Git",
      "ESLint",
      "Prettier",
      "Vite",
      "Turborepo",
      "Vercel",
      "Environment management",
      "Build optimization",
    ],
  },
  {
    title: "Core Engineering",
    description:
      "Fundamentals that translate across stacks and systems.",
    items: [
      "Data structures & algorithms",
      "System design basics",
      "Database design",
      "Performance optimization",
      "Clean architecture",
      "Reusable patterns & abstractions",
    ],
  },
];
