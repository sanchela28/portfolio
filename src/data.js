// All portfolio content, sourced from Shubham Sanchela's résumé.

export const PROFILE = {
  name: 'Shubham Sanchela',
  roles: ['MERN Stack Developer', 'Full Stack Developer', 'React.js Engineer', 'Node.js Developer'],
  tagline: 'MongoDB · Express.js · React.js · Node.js',
  location: 'Pune, India',
  phone: '+91 84211 96353',
  email: 'shubhamsanchela28@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sanchela',
  github: 'https://github.com/sanchela28',
  resume: '/Shubham_Sanchela_Resume.pdf',
  summary:
    'MERN stack developer with 6 years of experience building end-to-end web applications with React.js, Node.js/Express, MongoDB and TypeScript — a job-marketplace platform, an email management system, a geolocation-based ticketing system, and a 90+ screen React 18 console. Strong in REST API design, microservices, MongoDB tuning, Docker and CI/CD.',
};

export const STATS = [
  { value: '6+', label: 'Years experience' },
  { value: '100+', label: 'Routers managed by my console' },
  { value: '90+', label: 'Screens shipped in one console' },
  { value: '~200', label: 'Tickets/day handled by my system' },
];

export const ABOUT_POINTS = [
  'I architect React applications end to end — from component design and state management (Redux Toolkit, TanStack Query, Zustand) to the REST APIs and MongoDB schemas behind them.',
  'I care about the hard parts: diagnosing silent production failures, refactoring monoliths into microservices, and tuning MongoDB indexes and aggregation pipelines.',
  'I ship with tests and CI/CD (Jest, Vitest, GitHub Actions, Docker) and enjoy taking a feature from requirement to production.',
];

export const SKILLS = [
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'Redux Toolkit', 'TanStack Query', 'Zustand', 'React Router', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Vue.js', 'Angular', 'Vite'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Microservices', 'Firebase'],
  },
  {
    group: 'Databases',
    items: ['MongoDB', 'Mongoose', 'MySQL', 'SQL'],
  },
  {
    group: 'Testing & DevOps',
    items: ['Jest', 'Vitest', 'React Testing Library', 'Docker', 'CI/CD', 'GitHub Actions', 'Git', 'GitHub', 'Netlify', 'Postman'],
  },
  {
    group: 'Cloud & AI',
    items: ['Azure', 'AWS', 'LLM', 'RAG', 'Claude', 'ChatGPT', 'Cursor'],
  },
];

export const EXPERIENCE = [
  {
    role: 'MERN Stack Developer',
    company: 'Nexapp Technologies',
    place: 'Pune',
    period: '08/2024 – Present',
    points: [
      'Architected a React 18 controller console (90+ screens) with Redux Toolkit, React Router and Vite, delivering device configuration to 100+ remote OpenWrt/NexappOS routers via custom NetJSON→UCI converters.',
      'Integrated the console end to end with RESTful backend APIs — asynchronous requests, loading and error states, and token-based authentication across the app.',
      'Diagnosed a silent config-delivery failure (a stale checksum cache that left devices un-synced with no error surfaced) and fixed converter defects that risked configuration loss.',
      'Designed a ticketing system (~200 tickets/day, 50 km geo-matching) and refactored a monolithic Express backend into 3 microservices (auth, ticketing, notification) with CI/CD and Jest tests.',
    ],
    skills: ['React 18', 'Redux Toolkit', 'React Router', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Microservices', 'Docker', 'CI/CD', 'Jest'],
  },
  {
    role: 'MERN Stack Developer',
    company: 'GVM Technologies',
    place: 'Surat',
    period: '06/2022 – 06/2024',
    points: [
      'Work Wave Hub — Job Marketplace: built a React.js platform connecting service providers with employers, with full registration, login and profile flows for 2 user types, backed by Node.js/Express REST APIs.',
      'Added project postings (create/update/delete), browse-and-bid listings, and a milestone feature for phased payments and progress tracking.',
      'Localized the app for 2 locales (English US and Persian) with full RTL support.',
      'MaxBox Mail Service — Email Management System: built a MERN mailbox UI with CRUD APIs, request-validation middleware, authenticated routes, and folder-to-folder mail movement keeping per-folder counts accurate.',
    ],
    skills: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB', 'REST APIs', 'i18n / RTL'],
  },
  {
    role: 'React JS Developer',
    company: 'Nucleus Lab',
    place: 'Surat',
    period: '10/2021 – 05/2022',
    points: [
      'Built a TimeClock dashboard from scratch for employee attendance — clock-in/out tracking and reporting in React.js, backed by Node.js/Express REST APIs.',
      'Developed interactive React.js forms, event handling and multi-page navigation (React Router) for client-facing features.',
    ],
    skills: ['React', 'Node.js', 'Express', 'React Router'],
  },
  {
    role: 'Software Engineer',
    company: 'Artoon Solutions',
    place: 'Surat',
    period: '09/2020 – 08/2021',
    points: [
      'Developed features in Angular for Good Gamer (a skill-based gaming framework) — components, services and modules in a large existing codebase.',
      'Engineered a reusable Angular data-table module (server-side pagination, multi-column sorting, filtering) used across 10+ admin screens.',
    ],
    skills: ['Angular', 'TypeScript', 'REST APIs', 'JavaScript'],
  },
];

export const PROJECTS = [
  {
    name: 'JobHub',
    blurb:
      'A full-stack job aggregator: pulls listings from multiple free job APIs into one searchable board, with accounts, cross-device sync, résumé match scoring and AI interview prep.',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    live: 'https://jobhub-mq5r.onrender.com',
    source: 'https://github.com/sanchela28/jobhub',
    featured: true,
  },
  {
    name: 'Nexapp Controller Console',
    blurb:
      'A 90+ screen React 18 console that pushes configuration to 100+ remote OpenWrt/NexappOS routers through custom NetJSON→UCI converters, with token auth and full error handling.',
    tech: ['React 18', 'Redux Toolkit', 'React Router', 'Vite', 'REST APIs'],
    live: '',
    source: '',
  },
  {
    name: 'Work Wave Hub',
    blurb:
      'A job-marketplace platform connecting service providers with employers — postings, browse-and-bid, phased-payment milestones, and full RTL localization (English & Persian).',
    tech: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB'],
    live: '',
    source: '',
  },
  {
    name: 'MaxBox Mail Service',
    blurb:
      'A full-featured email management system on the MERN stack — mailbox UI, CRUD mail APIs with validation middleware, authenticated routes, and accurate per-folder mail counts.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Mongoose'],
    live: '',
    source: '',
  },
  {
    name: 'TimeClock Dashboard',
    blurb:
      'An employee-attendance dashboard built from scratch — clock-in/out tracking and reporting in React, backed by Node.js/Express REST APIs.',
    tech: ['React', 'Node.js', 'Express', 'React Router'],
    live: '',
    source: '',
  },
];

export const EDUCATION = [
  { title: 'B.E., Information Technology', org: 'SGBAU', detail: 'CGPA 7.1 / 10', period: '2015 – 2019' },
  { title: 'Diploma in Computer Engineering', org: 'MSBTE', detail: '64.50%', period: '2012 – 2015' },
  { title: 'SSC (Class X)', org: '', detail: '82.73%', period: '2012' },
];
