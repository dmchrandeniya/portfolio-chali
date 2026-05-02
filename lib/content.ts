export const site = {
  name: 'Chalindu Hiran',
  fullName: 'D.M.Chalindu Hiran Randeniya',
  role: 'Fullstack Developer',
  tagline:
    'Fullstack developer focused on building production-grade web applications with React, TypeScript, and Next.js.',
  location: 'Polgahawela, Sri Lanka',
  email: 'dmchrandeniya@gmail.com',
  social: {
    github: 'https://github.com/dmchrandeniya',
    linkedin: 'https://www.linkedin.com/in/chalindu-hiran-201769241',
  },
};

export const about = {
  paragraphs: [
    "I'm a full-stack developer who started with Java Swing desktop applications and gradually moved into web and backend systems. Over time, I’ve worked with PHP, Python, and JavaScript, eventually focusing on building structured, scalable applications using modern full-stack technologies.",

    "I'm currently building LMSLK, a learning management system for Wayamba President College in Sri Lanka. It’s a real-world system where I designed the backend using NestJS and PostgreSQL, and built a responsive frontend with Next.js. The focus is on clean architecture, reusable patterns, and handling real academic workflows end-to-end.",

    'I’m especially interested in how systems are designed — from database structure and API layers to frontend architecture. I enjoy turning real-world problems into working software, and writing code that stays maintainable, predictable, and easy to extend over time.',
  ],

  highlights: [
    { label: 'Years building', value: '7+' },
    { label: 'Projects built', value: '35+' },
    { label: 'Focus', value: 'Full-stack systems' },
    { label: 'Based in', value: 'Sri Lanka' },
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
    slug: 'lmslk',
    index: '001',
    title: 'LMSLK',
    summary:
      'Full-stack learning management system built for a Sri Lankan school, evolving from traditional system design into a modern web platform.',
    year: '2025',
    role: 'Full-stack Developer',
    stack: [
      'Next.js',
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'Tailwind',
      'TanStack Query',
      'Zustand',
    ],
    highlights: [
      'Designed and implemented a complete full-stack system from database to UI',
      'Applied strong backend structure using NestJS modules and reusable services',
      'Built a consistent data handling pattern across frontend and backend',
    ],
    problem:
      'The school relied on manual records and disconnected tools, making student and academic management inefficient and error-prone.',
    approach: [
      'Started by modeling real-world entities like students, staff, and courses into a structured PostgreSQL schema.',
      'Built a modular NestJS backend with validation, authentication, and reusable query logic.',
      'Developed a responsive Next.js frontend with reusable components and clean data flow using React Query.',
    ],
    outcome: [
      'Digitized core academic workflows into a single system.',
      'Reduced manual data handling and improved consistency.',
      'Created a scalable base for future modules like exams and analytics.',
    ],
  },
  {
    slug: 'wpc-api',
    index: '002',
    title: 'WPC API System',
    summary:
      'Structured backend API system with authentication, user management, and modular architecture.',
    year: '2025',
    role: 'Backend Developer',
    stack: ['NestJS', 'TypeScript', 'PostgreSQL', 'JWT', 'REST API'],
    highlights: [
      'Implemented authentication with JWT and session handling',
      'Designed modular architecture (Users, Auth, etc.)',
      'Built password reset and secure user flows',
    ],
    problem:
      'Needed a scalable backend foundation to support multiple applications with proper authentication and user management.',
    approach: [
      'Structured the project using NestJS modules to separate concerns clearly.',
      'Implemented authentication flows including login, logout, and password reset.',
      'Designed database relations and validation layers for consistency.',
    ],
    outcome: [
      'Established a reusable backend foundation for future systems.',
      'Improved understanding of scalable API architecture.',
      'Enabled secure and structured data handling across applications.',
    ],
  },
  {
    slug: 'mill-api',
    index: '006',
    title: 'Sawmill Management API (MILL_API)',
    summary:
      'Backend system designed for a real-world Sri Lankan sawmill, focusing on structured data handling and operational workflows.',
    year: '2026',
    role: 'Backend Developer',
    stack: ['NestJS', 'PostgreSQL', 'TypeScript'],
    highlights: [
      'Designed database structure based on real business workflows',
      'Implemented modular backend architecture using NestJS',
      'Handled domain logic like inventory, orders, and process tracking',
    ],
    problem:
      'The sawmill operations were managed manually, making it difficult to track inventory, orders, and daily processes accurately.',
    approach: [
      'Analyzed real-world workflows and translated them into structured database models.',
      'Built a modular NestJS backend separating concerns like inventory, orders, and users.',
      'Focused on clean service layers and reusable logic for long-term scalability.',
    ],
    outcome: [
      'Digitized core operational workflows into a structured backend system.',
      'Improved traceability of inventory and processes.',
      'Strengthened real-world problem-solving and system design skills.',
    ],
  },
  {
    slug: 'erp-dashboard',
    index: '003',
    title: 'ERP Dashboard UI',
    summary:
      'Frontend system focused on building structured, reusable UI for data-heavy business applications.',
    year: '2024',
    role: 'Frontend Developer',
    stack: ['React', 'TypeScript', 'Tailwind', 'Formik', 'Recharts'],
    highlights: [
      'Built reusable form and data table patterns for multiple modules',
      'Improved UI consistency by standardizing component structure',
      'Focused on maintainable and scalable frontend architecture',
    ],
    problem:
      'Frontend development became repetitive and inconsistent across modules, increasing maintenance effort and slowing down feature development.',
    approach: [
      'Identified repeating UI patterns and extracted them into reusable components.',
      'Standardized form handling using Formik to ensure predictable behavior.',
      'Structured components and layouts to maintain consistency across the application.',
    ],
    outcome: [
      'Reduced duplication across the frontend codebase.',
      'Improved development speed when building new features.',
      'Established a more maintainable and consistent UI system.',
    ],
  },
  {
    slug: 'advanced-filter-engine',
    index: '004',
    title: 'Advanced Filter Engine',
    summary:
      'Custom-built filtering system inspired by real-world data querying needs across multiple projects.',
    year: '2024',
    role: 'Full-stack Developer',
    stack: ['TypeScript', 'NestJS', 'Next.js', 'PostgreSQL'],
    highlights: [
      'Built recursive filtering logic for nested conditions',
      'Connected frontend filter UI with backend query system',
      'Reused across multiple data-driven features',
    ],
    problem:
      'Filtering logic was repeatedly rewritten across projects, leading to inconsistency and bugs.',
    approach: [
      'Designed a generic filter structure (groups and conditions).',
      'Implemented backend logic to convert filters into SQL queries.',
      'Built a frontend interface to dynamically construct filters.',
    ],
    outcome: [
      'Unified filtering logic across different modules.',
      'Reduced bugs caused by inconsistent implementations.',
      'Improved flexibility in building data-driven features.',
    ],
  },
  {
    slug: 'java-swing-apps',
    index: '005',
    title: 'Java Swing Applications',
    summary:
      'A collection of desktop applications built during early development, focusing on UI logic and system thinking.',
    year: '2022',
    role: 'Java Developer',
    stack: ['Java', 'Swing', 'OOP'],
    highlights: [
      'Built multiple desktop apps with custom UI logic',
      'Learned core programming concepts through real implementations',
      'Focused on event-driven design and state handling',
    ],
    problem:
      'Needed a way to learn programming beyond theory by building real applications.',
    approach: [
      'Used Java Swing to build desktop applications like management systems and utilities.',
      'Applied object-oriented principles to structure code.',
      'Experimented with UI interactions and user workflows.',
    ],
    outcome: [
      'Built a strong foundation in programming fundamentals.',
      'Developed problem-solving skills through hands-on projects.',
      'Sparked long-term interest in building real-world software systems.',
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
    company: 'Wayamba President College (Project)',
    role: 'Full-stack Developer',
    period: '2025 — Present',
    description:
      'Designed and developed a full-stack learning management system to digitize student, staff, and academic workflows. Built a NestJS + PostgreSQL backend with structured modules and validation, and a Next.js frontend with reusable UI patterns and clean data flow. Focused on real-world system design, scalability, and maintainability.',
  },
  {
    company: 'Personal Backend Systems (WPC_API, MILL_API)',
    role: 'Backend Developer',
    period: '2025 — Present',
    description:
      'Built modular backend systems using NestJS and PostgreSQL, including authentication, user management, and real-world domain logic. Implemented JWT-based auth, password reset flows, and structured service layers. Focused on writing clean, reusable backend architecture and understanding how systems scale.',
  },
  {
    company: 'ERP Projects (including TukTukRental domain)',
    role: 'Frontend Developer',
    period: '2024 — 2025',
    description:
      'Developed frontend systems inspired by real-world business domains such as vehicle rental platforms. Built reusable form components, data tables, and consistent UI patterns using React and TypeScript. Focused on maintainability and scalable component architecture.',
  },
  {
    company: 'Full-stack Experiments & Systems',
    role: 'Independent Developer',
    period: '2023 — 2024',
    description:
      'Explored full-stack development by building small-to-medium scale systems combining PHP, JavaScript, and early Node.js. Worked on CRUD systems, data handling, and basic API design. This phase marked the transition from simple applications to structured system thinking.',
  },
  {
    company: 'Desktop Application Development (Java Swing)',
    role: 'Java Developer',
    period: '2022 — 2023',
    description:
      'Built multiple desktop applications using Java Swing, focusing on event-driven programming, UI design, and object-oriented principles. This phase developed core programming fundamentals and problem-solving skills that later translated into web and backend development.',
  },
];

export type SkillGroup = {
  title: string;
  description: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    title: 'Frontend Engineering',
    description:
      'Building production-grade interfaces with strong focus on performance, accessibility, and scalable component architecture.',
    items: [
      'React',
      'TypeScript',
      'Next.js',
      'Tailwind CSS',
      'shadcn/ui',
      'Framer Motion',
    ],
  },
  {
    title: 'Backend & APIs',
    description:
      'Designing scalable APIs, modular services, and clean backend architectures.',
    items: [
      'NestJS',
      'Node.js',
      'PostgreSQL',
      'TypeORM',
      'REST APIs',
      'JWT Auth',
      'Validation (class-validator / Yup)',
    ],
  },
  {
    title: 'State, Data & Architecture',
    description:
      'Managing server state, client state, and data flow across complex applications.',
    items: [
      'TanStack Query',
      'TanStack Table',
      'Zustand',
      'Formik',
      'Yup',
      'API abstraction patterns',
      'Advanced filtering systems',
    ],
  },
  {
    title: 'Tooling, DevOps & Workflow',
    description:
      'Modern development workflows with emphasis on consistency, automation, and maintainability.',
    items: [
      'Git',
      'ESLint',
      'Prettier',
      'Vite',
      'Turborepo',
      'Vercel',
      'Environment management',
      'Build optimization',
    ],
  },
  {
    title: 'Core Engineering',
    description: 'Fundamentals that translate across stacks and systems.',
    items: [
      'Data structures & algorithms',
      'System design basics',
      'Database design',
      'Performance optimization',
      'Clean architecture',
      'Reusable patterns & abstractions',
    ],
  },
  {
    title: 'Programming Foundations',
    description:
      'Strong multi-language foundation built through desktop, scripting, and web development — shaping problem-solving and system thinking.',
    items: [
      'Java (Swing, OOP, desktop applications)',
      'PHP (server-side development)',
      'Python (scripting & problem solving)',
      'JavaScript (ES6+)',
      'jQuery',
      'React Native',
      'Android (Java)',
    ],
  },
];
