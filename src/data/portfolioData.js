export const siteInfo = {
  brandLeft: 'imran',
  brandAccent: 'dev',
  fullName: 'Imran Ali',
  handle: '@Rana-Imran-ali',
  role: 'Backend-focused full-stack developer',
  location: 'Lahore, Pakistan',
  educationShort: 'PUCIT Graduate',
  educationFull: 'Punjab University College of Information Technology (PUCIT)',
  email: 'ranaimranali2210@gmail.com',
  phoneDisplay: '+92 303 9033596',
  phoneHref: 'tel:+923039033596',
  whatsappHref: 'https://wa.me/923039033596',
  timezone: 'Pakistan time (PKT, UTC+5)',
  githubUsername: 'Rana-Imran-ali',
  github: 'https://github.com/Rana-Imran-ali',
  githubRepos: 'https://github.com/Rana-Imran-ali?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/imran-ali-2a35422b4/',
  profileImage: `${import.meta.env.BASE_URL}images/profile.jpg`,
  profileFallbackImage: `${import.meta.env.BASE_URL}images/img.jpeg`,
};

export const aboutFacts = [
  {
    title: 'Backend engineering',
    text: 'Laravel, PHP, and Node.js systems architected around clean MVC layers, auth, queues, and maintainability.',
  },
  {
    title: 'APIs & databases',
    text: 'Decoupled RESTful APIs and normalized MySQL schemas tuned for speed, validation, and reliable real-world traffic.',
  },
  {
    title: 'Full-stack delivery',
    text: 'Responsive React and TypeScript interfaces wired cleanly to backend services, shipped ready for production.',
  },
];

export const spotlightProject = {
  id: 1,
  title: 'StayFinder',
  headline: 'A property booking platform built end to end',
  category: 'Full-Stack',
  description:
    'A modern property discovery and booking app built with Laravel, React, TypeScript, and MySQL. Guests search, filter, and book listings while hosts manage properties from a dedicated dashboard.',
  image: `${import.meta.env.BASE_URL}images/projects/stayfinder.jpg`,
  repoUrl: 'https://github.com/Rana-Imran-ali/StayFinder',
  liveUrl: '',
  tech_stack: 'Laravel, React, TypeScript, MySQL',
  figs: [
    { val: '4', label: 'core tech layers integrated cleanly' },
    { val: '2', label: 'role flows: guests and property hosts' },
    { val: '100%', label: 'custom REST API & MySQL backend' },
  ],
  note: 'Open-source repository on GitHub — explore full source code, API structure, and UI components.',
  highlights: [
    'Decoupled Laravel REST API backend powering property search, filtering, and booking workflows.',
    'Dedicated host dashboard to create, edit, and manage property listings cleanly.',
    'Normalized MySQL relational schema built for availability, users, and reservations.',
  ],
};

export const moreProjects = [
  {
    id: 2,
    title: 'School Management System',
    category: 'Full-Stack',
    summary:
      'Manages students, teachers, classes, attendance, and school administration in one unified system.',
    meta: 'Laravel · React · TypeScript · MySQL',
    image: `${import.meta.env.BASE_URL}images/projects/school-management.jpg`,
    repoUrl: 'https://github.com/Rana-Imran-ali/School_Managment_System',
    liveUrl: '',
    tech_stack: 'Laravel, React, TypeScript, MySQL',
    highlights: [
      'Dedicated role-based workflows for students, teachers, classes, and daily attendance.',
      'Backend-driven permissions with normalized relational MySQL tables.',
      'Fast React + TypeScript administration UI designed for everyday school staff.',
    ],
  },
  {
    id: 3,
    title: 'DevCollab Platform',
    category: 'Backend & API',
    summary:
      'Decoupled collaboration platform pairing a scalable Laravel REST API backend with a dynamic React client.',
    meta: 'Laravel · REST API · PHP · React',
    image: `${import.meta.env.BASE_URL}images/projects/devcollab.jpg`,
    repoUrl: 'https://github.com/Rana-Imran-ali/DevCollab_Platform',
    liveUrl: '',
    tech_stack: 'Laravel, REST API, PHP, React',
    highlights: [
      'Cleanly decoupled Laravel RESTful API architecture consumed by React.',
      'Team workspaces, task assignment endpoints, and project progress tracking.',
      'Structured with validation, scalability, and clean API contracts in mind.',
    ],
  },
  {
    id: 4,
    title: 'E-Commerce Platform',
    category: 'Laravel',
    summary:
      'Scalable Laravel storefront with product management, auth, shopping cart, orders, and MySQL integration.',
    meta: 'Laravel · PHP · Blade · MySQL',
    image: `${import.meta.env.BASE_URL}images/projects/ecommerce-store.jpg`,
    repoUrl: 'https://github.com/Rana-Imran-ali/Ecommerece',
    liveUrl: '',
    tech_stack: 'Laravel, PHP, Blade, MySQL',
    highlights: [
      'Complete shopping workflow: authentication, catalog, cart, and order tracking.',
      'Admin CRUD dashboard for product inventory and catalog management.',
      'Responsive storefront engineered for smooth desktop and mobile browsing.',
    ],
  },
  {
    id: 5,
    title: 'BusinessHub',
    category: 'Full-Stack',
    summary:
      'Production-ready multi-tenant business management system built on the MERN stack.',
    meta: 'MongoDB · Express.js · React · Node.js',
    image: `${import.meta.env.BASE_URL}images/projects/businesshub.jpg`,
    repoUrl: 'https://github.com/Rana-Imran-ali/BusinessHub',
    liveUrl: '',
    tech_stack: 'MongoDB, Express.js, React, Node.js',
    highlights: [
      'Multi-tenant architecture cleanly separating business workspaces and data.',
      'Node.js + Express REST backend connected to MongoDB schemas.',
      'Interactive analytics dashboard built with React.',
    ],
  },
  {
    id: 6,
    title: 'Tumor Detection AI',
    category: 'AI & Python',
    summary:
      'Brain MRI tumor classifier using a custom MobileNetV2 model with a Flask upload & prediction interface.',
    meta: 'Python · Flask · MobileNetV2 · Deep Learning',
    image: `${import.meta.env.BASE_URL}images/projects/tumor-detection.jpg`,
    repoUrl: 'https://github.com/Rana-Imran-ali/Tumor-Detection',
    liveUrl: '',
    tech_stack: 'Python, Flask, MobileNetV2, ML',
    highlights: [
      'Custom-trained MobileNetV2 deep learning classifier for axial MRI scans.',
      'Flask web backend serving image uploads and real-time inference predictions.',
      'Displays diagnostic confidence scores and model performance evaluation.',
    ],
  },
];

export const allProjects = [spotlightProject, ...moreProjects];

export const roles = [
  {
    id: 'backend-dev',
    title: 'Backend-Focused Full-Stack Developer',
    org: 'Freelance & Independent Builds · Lahore',
    when: '2024 – Present',
    desc: 'Designing and shipping Laravel REST APIs, multi-role admin dashboards, and decoupled React + Laravel applications including StayFinder, DevCollab, and School Management systems.',
    badgeTag: 'BACKEND',
    badgeMeta: '2+ YEARS · LAHORE',
  },
  {
    id: 'web-dev',
    title: 'Web Developer (PHP / Laravel)',
    org: 'Client & Production Web Applications',
    when: '2023 – 2024',
    desc: 'Built scalable PHP/Laravel backends, normalized MySQL schemas, auth flows, shopping carts, and responsive Blade/Bootstrap interfaces with a focus on speed and clean code.',
    badgeTag: 'LARAVEL',
    badgeMeta: 'PHP · MYSQL · API',
  },
  {
    id: 'pucit',
    title: 'IT & Software Graduate',
    org: 'Punjab University College of Information Technology (PUCIT)',
    when: 'Lahore, Pakistan',
    desc: 'Built strong engineering foundations in data structures, algorithms, relational databases, software engineering principles, and full-stack web system design.',
    badgeTag: 'ALUMNI',
    badgeMeta: 'PUCIT · LAHORE',
  },
];

export const skillKeys = [
  {
    id: 'laravel',
    name: 'Laravel',
    keyCap: 'LV',
    color: '#facc15',
    where: 'Primary backend framework across StayFinder, School Management System, DevCollab Platform, and E-Commerce Platform — powering MVC apps, auth, queues, validation, and REST APIs.',
  },
  {
    id: 'php',
    name: 'PHP',
    keyCap: 'PH',
    color: '#facc15',
    where: '2+ years writing clean modern PHP 8+ for server-side business logic, middleware, authentication flows, form validation, and maintainable service layers.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    keyCap: 'SQ',
    color: '#facc15',
    where: 'Schema design, foreign keys, indexing, and optimized relational queries behind StayFinder, School Management System, and E-Commerce orders & catalogs.',
  },
  {
    id: 'rest',
    name: 'REST APIs',
    keyCap: 'AP',
    color: '#facc15',
    where: 'Architected decoupled JSON APIs in DevCollab Platform, StayFinder, and School Management System connecting Laravel backends with React & TypeScript clients.',
  },
  {
    id: 'react',
    name: 'React',
    keyCap: 'RE',
    color: '#facc15',
    where: 'Built dynamic SPAs, dashboards, modals, and reusable UI systems across StayFinder, DevCollab Platform, BusinessHub, and this portfolio.',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    keyCap: 'TS',
    color: '#facc15',
    where: 'Used for type-safe React frontends in StayFinder and School Management System to keep complex forms, tables, and API responses reliable.',
  },
  {
    id: 'node',
    name: 'Node & Express',
    keyCap: 'EX',
    color: '#facc15',
    where: 'Built multi-tenant backend APIs and MongoDB integrations for BusinessHub and Project Management MERN applications.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    keyCap: 'MG',
    color: '#facc15',
    where: 'Document schema modeling and workspace data isolation in MERN stack builds like BusinessHub.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    keyCap: 'TW',
    color: '#facc15',
    where: 'Crafted responsive layouts, custom design systems, and crisp UI polish with Tailwind CSS alongside Bootstrap in legacy storefronts.',
  },
  {
    id: 'python',
    name: 'Python & Flask',
    keyCap: 'PY',
    color: '#facc15',
    where: 'Built the Flask web interface and real-time inference pipeline for the Brain MRI Tumor Detection MobileNetV2 project.',
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    keyCap: 'GT',
    color: '#facc15',
    where: 'Version control, branching workflows, and shipping 12+ public repositories under github.com/Rana-Imran-ali.',
  },
];

export const services = [
  {
    id: 'backend',
    topic: 'Backend & Laravel API',
    title: 'Backend Engineering',
    desc: 'Secure, maintainable Laravel, PHP, and Node.js server architectures built with auth, queues, validation, and clean service layers.',
    note: 'Ideal for startups, SaaS backends, and custom business logic.',
    metric: 'Laravel · PHP · Node.js',
  },
  {
    id: 'apis',
    topic: 'REST API & Database',
    title: 'RESTful APIs & MySQL',
    desc: 'Decoupled REST APIs and normalized relational database schemas engineered for speed, reliability, and mobile/frontend integration.',
    note: 'Clean JSON contracts, indexing, and query optimization.',
    metric: 'REST · MySQL · MongoDB',
  },
  {
    id: 'fullstack',
    topic: 'Full-Stack Web App',
    title: 'Full-Stack Web Apps',
    desc: 'End-to-end applications pairing rock-solid backends with modern, responsive React and TypeScript interfaces ready to deploy.',
    note: 'From database design straight to live production hosting.',
    metric: 'Laravel + React + TS',
  },
  {
    id: 'dashboards',
    topic: 'Admin Panel / SaaS',
    title: 'Admin Panels & SaaS',
    desc: 'Multi-role dashboards for e-commerce stores, booking platforms, schools, and internal operations with CRUD, filters, and reporting.',
    note: 'Multi-tenant workflows and secure media handling.',
    metric: 'RBAC · CRUD · Analytics',
  },
];

export const bookingConfig = {
  topics: ['Backend & Laravel API', 'REST API & Database', 'Full-Stack Web App', 'Admin Panel / SaaS', 'Hiring / Role'],
  days: 7,
  minutes: 30,
  times: ['10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '21:30'],
};
