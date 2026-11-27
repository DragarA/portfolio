export type ArtifactId =
  | 'overview'
  | 'ai-workflow'
  | 'vyne'
  | 'rider'
  | 'repos'
  | 'experience'
  | 'photos'
  | 'contact';

export interface ThreadDefinition {
  id: ArtifactId;
  navLabel: string;
  title: string;
  artifactTitle: string;
  artifactType: string;
  chipTitle: string;
  chipSubtitle: string;
  slashCommand: string;
  defaultPrompt: string;
  defaultReply: string;
  followUps: string[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface RepoEntry {
  name: string;
  displayName: string;
  url: string;
  category: 'flagship' | 'app' | 'utility';
  language: string;
  tagline: string;
  description: string;
  stack: string[];
}

export interface PhotoEntry {
  id: string;
  title: string;
  caption: string;
  meta: string;
  src?: string; // Drop images into public/photos/ and set e.g. '/photos/alps.jpg'
  wide?: boolean;
}

export const PROFILE = {
  name: 'Anže Dragar',
  initials: 'AD',
  title: 'Full Stack & Lead Backend Engineer',
  tagline: '10 years building high-scale backends — now shipping full-stack systems accelerated by AI tooling.',
  location: 'Slovenia · Remote / Hybrid',
  availability: 'Open to freelance & full-time',
  email: 'anzedragar12@gmail.com',
  // Set your Formspree or Web3Forms endpoint here (e.g. 'https://formspree.io/f/xxxxxxx')
  // When empty, the contact form offers instant preview + direct mailto/copy fallback.
  contactFormEndpoint: '',
  resumeUrl: '/resume.pdf',
  avatarUrl: '/avatar.png',
  links: {
    website: 'https://anzedragar.com',
    github: 'https://github.com/DragarA',
    linkedin: 'https://www.linkedin.com/in/anze-dragar-044a59b0',
  },
  stats: [
    { value: '10 yrs', label: 'Production exp' },
    { value: '2,000+', label: 'Clinics scaled' },
    { value: 'Full Stack', label: '+ AI-native flow' },
  ],
  skills: {
    coreDaily: [
      'TypeScript',
      'Node.js',
      'React / Next.js',
      'PostgreSQL',
      'AI Coding Agents',
      'AWS (ECS, SQS, SNS)',
    ],
    backendAndCloud: [
      'C# / ASP.NET Core',
      'Hono / NestJS',
      'PostGIS',
      'SQL Server',
      'Drizzle / Prisma',
      'Docker',
      'GitLab CI/CD',
      'CloudWatch / Sentry',
    ],
    aiAndTooling: [
      'Claude Code',
      'Codex',
      'OpenRouter / LLM APIs',
      'Spec-Driven Architecture',
      'OpenAPI SDK Codegen',
      'Raycast / Swift Utilities',
    ],
  },
  education: [
    {
      title: 'B.Sc. in Computer and Information Science',
      institution: 'University of Ljubljana, Faculty of Computer and Information Science (FRI)',
      year: '2018',
    },
    {
      title: 'Microsoft Certified Solutions Developer: App Builder',
      institution: 'Microsoft Certification',
      year: '2020',
    },
  ],
  services: [
    'End-to-end full-stack product builds accelerated with modern AI workflows',
    'High-throughput backend architecture, multi-tenant SaaS & API design',
    'PostgreSQL / SQL Server performance tuning & data modeling',
    'Event-driven AWS pipelines (ECS, SNS/SQS), CI/CD & observability',
  ],
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'current-fullstack',
    company: 'Povio Inc / Vyne Dental',
    role: 'Full Stack Engineer',
    period: 'Early 2026 – Present',
    location: 'Remote',
    current: true,
    summary:
      'Transitioned internally from Lead Backend Engineer into vertical full-stack ownership across React/Next.js frontends, TypeScript APIs, and PostgreSQL — heavily leveraging Claude Code, Codex, and OpenRouter to ship end-to-end features at high velocity.',
    highlights: [
      'Owns product features vertically across React/Next.js UI, Node.js/TypeScript APIs, and PostgreSQL schemas',
      'Uses Claude Code and Codex with spec-driven workflows and automated verification loops to accelerate delivery without compromising architecture',
      'Combines 10 years of backend systems fundamentals with AI-assisted iteration, strict typing, and pragmatic code review',
      'Integrates LLM workflows via OpenRouter where unstructured input adds value, while keeping core paths deterministic and reliable',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Claude Code', 'Codex', 'OpenRouter'],
  },
  {
    id: 'povio-vyne',
    company: 'Povio Inc / Vyne Dental',
    role: 'Lead Backend Engineer',
    period: 'Jan 2022 – Early 2026',
    location: 'Remote',
    summary:
      'Led backend engineering and architecture for 5+ core backend services powering a multi-tenant dental clinic management SaaS serving 2,000+ clinics and millions of daily API requests.',
    highlights: [
      'Led backend development and architecture across 5+ core backend services powering scheduling, records, billing, and campaigns',
      'Designed and maintained distributed systems handling millions of daily requests on AWS (ECS, SNS/SQS, CloudWatch, Parameter Store) and PostgreSQL',
      'Built conflict-aware appointment scheduling, embeddable booking/chat widgets, and async patient notification & recall pipelines',
      'Improved GitLab CI/CD pipelines, monitoring, and Sentry alerting to shorten release cycles and speed up incident response',
      'Collaborated across international frontend and product teams to align architecture with business priorities',
    ],
    stack: ['Node.js', 'TypeScript', 'PostgreSQL', 'AWS ECS', 'SNS / SQS', 'GitLab CI/CD', 'CloudWatch', 'Sentry'],
  },
  {
    id: 'rrc',
    company: 'RRC Računalniške Storitve d.o.o.',
    role: 'Full Stack Engineer & Project Architect',
    period: 'Feb 2016 – Dec 2021',
    location: 'Ljubljana, Slovenia',
    summary:
      'Built enterprise web applications, REST APIs, and an ERP Document Management System over nearly 6 years while stepping into client-facing technical architecture and mentoring.',
    highlights: [
      'Architected and delivered an ERP Document Management System with versioning, OCR auto-sorting, full-text search, multi-level approvals, and RBAC audit logs',
      'Developed enterprise ASP.NET / ASP.NET Core web apps and APIs backed by MS SQL Server',
      'Optimized complex SQL queries and migrated legacy systems to ASP.NET Core for high-traffic enterprise clients',
      'Acted as project architect and analyst directly with clients, mentoring junior engineers and improving Git workflows',
    ],
    stack: ['C#', 'ASP.NET Core', 'SQL Server', 'JavaScript', 'Azure', 'Entity Framework', 'GitLab CI'],
  },
];

export const AI_WORKFLOW = {
  headline: 'AI-Accelerated Full-Stack Engineering',
  subheadline: '10 years of systems rigor paired with modern agentic tooling.',
  philosophy:
    'AI tooling is a massive force multiplier when you already know what good architecture looks like. I use coding agents for rapid vertical execution, boilerplate elimination, and exploration — while keeping tight human control over data models, system boundaries, security, and live verification.',
  pillars: [
    {
      title: 'Spec-First Architecture',
      tag: 'Design before code',
      description:
        'Write concrete architecture specs, domain models, and API contracts first (like PROJECT_SPEC.md in Slovenian Ride Planner) so AI agents execute inside well-defined rails.',
    },
    {
      title: 'Vertical Full-Stack Velocity',
      tag: 'DB → API → UI',
      description:
        'Move seamlessly from PostgreSQL/PostGIS schema design to typed TypeScript APIs and polished React interfaces in a single cohesive loop.',
    },
    {
      title: 'Contract-First Type Safety',
      tag: 'OpenAPI & ORMs',
      description:
        'Use Drizzle, Prisma, and OpenAPI-generated TypeScript SDKs (@hey-api/openapi-ts) so both humans and AI agents get instant compile-time feedback across the stack.',
    },
    {
      title: 'Pragmatic AI Features',
      tag: 'Right tool for the job',
      description:
        'Wire LLMs (e.g., OpenRouter natural-language route prompts in rider-app) where unstructured input shines — and stay deterministic where speed, cost, and zero hallucination matter (like this portfolio!).',
    },
  ],
};

export const REPOS: RepoEntry[] = [
  {
    name: 'rider-app',
    displayName: 'Slovenian Ride Planner',
    url: 'https://github.com/DragarA/rider-app',
    category: 'flagship',
    language: 'TypeScript',
    tagline: 'Spatial route planner with self-hosted GraphHopper & natural-language route prompts',
    description:
      'Full-stack ride planner combining a Hono TypeScript API, PostgreSQL + PostGIS, Drizzle ORM, MapLibre GL over OpenFreeMap vector tiles, self-hosted GraphHopper round-trip routing, and OpenRouter natural-language route generation.',
    stack: ['Hono', 'TypeScript', 'PostGIS', 'Drizzle ORM', 'GraphHopper', 'MapLibre GL', 'OpenRouter'],
  },
  {
    name: 'riding-tracker',
    displayName: 'Stable Manager',
    url: 'https://github.com/DragarA/riding-tracker',
    category: 'app',
    language: 'TypeScript',
    tagline: 'Production ranch app for riding lessons, boarding & monthly billing',
    description:
      'Real-world web app for managing riding lessons, boarder batch billing with one-click monthly commits, rate overrides, NextAuth login, and projected monthly revenue dashboards.',
    stack: ['Next.js App Router', 'Prisma', 'PostgreSQL', 'NextAuth', 'Tailwind CSS'],
  },
  {
    name: 'fotomania',
    displayName: 'Fotomania Monorepo',
    url: 'https://github.com/DragarA/fotomania',
    category: 'app',
    language: 'TypeScript',
    tagline: 'Contract-first Turborepo with NestJS OpenAPI & auto-generated TS SDK',
    description:
      'Turborepo workspace pairing a NestJS API (@nestjs/swagger) with an automatically generated TypeScript SDK (@hey-api/openapi-ts) consumed by a React + Vite + TanStack Router & Query frontend.',
    stack: ['Turborepo', 'NestJS', 'OpenAPI', 'TanStack Router/Query', 'React', 'Vite'],
  },
  {
    name: 'scheduler',
    displayName: 'Scheduler App',
    url: 'https://github.com/DragarA/scheduler',
    category: 'app',
    language: 'TypeScript',
    tagline: 'Full-stack appointment booking & automated reminders monorepo',
    description:
      'Appointment management platform built with NestJS and Next.js featuring streamlined booking flows, schedule management, and automated reminders.',
    stack: ['NestJS', 'Next.js', 'TypeScript'],
  },
  {
    name: 'link-router',
    displayName: 'Link Router',
    url: 'https://github.com/DragarA/link-router',
    category: 'utility',
    language: 'Swift',
    tagline: 'Native macOS Swift utility for smart URL routing',
    description:
      'Native Swift Package Manager project for routing links across browsers/apps on macOS, complete with automated build and test scripts.',
    stack: ['Swift', 'macOS', 'SwiftPM'],
  },
  {
    name: 'raycast-transform-curl',
    displayName: 'Clipboard Curl (Raycast)',
    url: 'https://github.com/DragarA/raycast-transform-curl',
    category: 'utility',
    language: 'TypeScript',
    tagline: 'Instant prod/staging cURL → localhost:3000 clipboard transformer',
    description:
      'Raycast extension that rewrites copied production/staging cURL commands to localhost:3000, strips line continuations, and cleans formatting in one shortcut.',
    stack: ['TypeScript', 'Raycast API'],
  },
  {
    name: 'raycast-us-phone-extension',
    displayName: 'US Phone Generator (Raycast)',
    url: 'https://github.com/DragarA/raycast-us-phone-extension',
    category: 'utility',
    language: 'TypeScript',
    tagline: 'One-keystroke valid US test phone number generator for QA & dev',
    description:
      'Lightweight Raycast extension built to speed up testing US-based SaaS forms by generating random formatted US numbers straight to the clipboard.',
    stack: ['TypeScript', 'Raycast API'],
  },
];

export const PHOTOS: PhotoEntry[] = [
  {
    id: 'tuscany-balloon',
    title: 'Morning Drift',
    caption: 'Hot air balloon gliding over cypress-lined hills in early golden light.',
    meta: 'Tuscany · Landscape',
    src: '/photos/tuscany-balloon.jpg',
    wide: true,
  },
  {
    id: 'aussie-golden-hour',
    title: 'Golden Hour Watch',
    caption: 'Warm backlight on timber logs — my favorite co-pilot.',
    meta: 'Sony α7 III · Portrait',
    src: '/photos/aussie-golden-hour.jpg',
  },
  {
    id: 'aussie-tulips',
    title: 'Spring in the Tulips',
    caption: 'Low-angle portrait framed by spring blooms.',
    meta: 'Sony α7 III · Arboretum',
    src: '/photos/aussie-tulips.jpg',
  },
  {
    id: 'budapest-night',
    title: 'Danube After Dark',
    caption: 'Long exposure over the Chain Bridge and Hungarian Parliament.',
    meta: 'Budapest · Night',
    src: '/photos/budapest-night.jpg',
  },
  {
    id: 'budapest-bridge-frame',
    title: 'Framed Symmetry',
    caption: 'Looking down Széchenyi Chain Bridge toward St. Stephen’s Basilica.',
    meta: 'Budapest · Street',
    src: '/photos/budapest-bridge-frame.jpg',
  },
];

export const THREADS: Record<ArtifactId, ThreadDefinition> = {
  overview: {
    id: 'overview',
    navLabel: 'Overview & CV',
    title: 'Overview & CV',
    artifactTitle: 'Profile Dossier · Anže Dragar',
    artifactType: 'Dossier',
    chipTitle: 'Profile Dossier & Resume',
    chipSubtitle: 'Full Stack & Lead Backend · 10 yrs · Slovenia',
    slashCommand: '/overview',
    defaultPrompt: 'Give me the quick overview on Anže.',
    defaultReply:
      'Anže is a Full Stack & Lead Backend Engineer in Slovenia with 10 years of production experience. After leading backend architecture for a 2,000+ clinic SaaS at Povio / Vyne Dental through early 2026, he transitioned into a Full Stack Engineer role there — leaning heavily on Claude Code, Codex, and OpenRouter to ship end-to-end systems fast.',
    followUps: ['How does he use AI tooling?', 'Walk me through Vyne Dental', 'Show me his GitHub repos'],
  },
  'ai-workflow': {
    id: 'ai-workflow',
    navLabel: 'AI-Native Workflow',
    title: 'AI-Native Full Stack',
    artifactTitle: 'Playbook · AI-Accelerated Engineering',
    artifactType: 'Workflow',
    chipTitle: 'AI-Accelerated Full-Stack Playbook',
    chipSubtitle: '2026 role · Spec-driven agents · Full-stack TS',
    slashCommand: '/ai',
    defaultPrompt: 'How does Anže use AI tooling in his current Full Stack role?',
    defaultReply:
      'Since shifting into a Full Stack Engineer role at Povio / Vyne Dental in early 2026, Anže pairs 10 years of backend architecture fundamentals with Claude Code, Codex, and OpenRouter — using spec-first design, typed contracts (OpenAPI, Drizzle, Prisma), and live end-to-end verification to ship across the entire stack rapidly.',
    followUps: ['See Slovenian Ride Planner', 'Show 10-year experience', 'Open contact form'],
  },
  vyne: {
    id: 'vyne',
    navLabel: 'Vyne Dental SaaS',
    title: 'Vyne Dental SaaS',
    artifactTitle: 'Case Study · Vyne Dental (2022–2026)',
    artifactType: 'Architecture',
    chipTitle: 'Vyne Dental Architecture Case Study',
    chipSubtitle: 'Lead Backend · 2,000+ clinics · AWS & Postgres',
    slashCommand: '/vyne',
    defaultPrompt: 'Walk me through the Vyne Dental SaaS architecture.',
    defaultReply:
      'From Jan 2022 to early 2026 at Povio / Vyne Dental, Anže led backend architecture across 5+ core Node.js/TypeScript services handling millions of daily requests for 2,000+ clinics on AWS (ECS, SNS/SQS, CloudWatch) and PostgreSQL. The architecture diagram and ownership breakdown are open on the right.',
    followUps: ['What is he doing in 2026?', 'Show full career timeline', 'Open GitHub repos'],
  },
  rider: {
    id: 'rider',
    navLabel: 'Ride Planner',
    title: 'Slovenian Ride Planner',
    artifactTitle: 'Repo · DragarA/rider-app',
    artifactType: 'Featured Repo',
    chipTitle: 'Slovenian Ride Planner (rider-app)',
    chipSubtitle: 'Hono · PostGIS · Self-hosted GraphHopper · OpenRouter',
    slashCommand: '/rider',
    defaultPrompt: 'Show me your strongest public side project.',
    defaultReply:
      'Slovenian Ride Planner (DragarA/rider-app) is a great snapshot of how Anže builds today: a Hono TypeScript API, PostgreSQL + PostGIS with Drizzle ORM, self-hosted GraphHopper round-trip routing, zero-token MapLibre GL vector maps, and natural-language route prompts via OpenRouter.',
    followUps: ['See all public GitHub repos', 'How does he use AI tooling?', 'Check off-the-clock photos'],
  },
  repos: {
    id: 'repos',
    navLabel: 'Open Source (7)',
    title: 'Open Source & Utilities',
    artifactTitle: 'Public Repositories · DragarA',
    artifactType: 'GitHub',
    chipTitle: 'Public GitHub Portfolio (7 Repos)',
    chipSubtitle: 'Next.js, NestJS OpenAPI, Hono, Swift & Raycast',
    slashCommand: '/repos',
    defaultPrompt: 'What public projects has Anže built on GitHub?',
    defaultReply:
      'His public GitHub spans spatial routing (rider-app), a production ranch billing platform (Stable Manager / riding-tracker), a contract-first NestJS + auto-SDK monorepo (fotomania), a native Swift link router, and two Raycast developer extensions.',
    followUps: ['Deep dive into rider-app', 'View 10-year experience', 'Get in touch'],
  },
  experience: {
    id: 'experience',
    navLabel: 'Experience · 10y',
    title: 'Experience & Education',
    artifactTitle: 'Career Timeline · 2016–2026',
    artifactType: 'Timeline',
    chipTitle: '10-Year Career & Credentials',
    chipSubtitle: 'Full Stack (2026–Now) · Vyne (2022–2026) · RRC (2016–2021)',
    slashCommand: '/experience',
    defaultPrompt: 'Summarize Anže’s career timeline and credentials.',
    defaultReply:
      'Anže has 10 years of continuous production engineering: enterprise C#/ASP.NET & ERP systems at RRC (2016–2021), Lead Backend Engineer at Povio / Vyne Dental (2022–early 2026), and now Full Stack Engineer (2026–Present) focused on AI-accelerated product delivery. He holds a B.Sc. from UL FRI and an MCSD certification.',
    followUps: ['See Vyne Dental architecture', 'How does he use AI tooling?', 'Download resume / overview'],
  },
  photos: {
    id: 'photos',
    navLabel: 'Off the Clock',
    title: 'Off the Clock',
    artifactTitle: 'Gallery · Photography',
    artifactType: 'Gallery',
    chipTitle: 'Photography & Off the Clock',
    chipSubtitle: '5 curated frames · Sony α7 III · Travel & dog',
    slashCommand: '/photos',
    defaultPrompt: 'What does Anže do outside of software engineering?',
    defaultReply:
      'Away from the keyboard, Anže is usually out with his Sony α7 III, traveling, riding Slovenian roads, or spending time with his Australian Shepherd. I’ve opened a small curated gallery on the right — click any shot to inspect it full-size.',
    followUps: ['See Slovenian Ride Planner', 'Back to overview', 'Open contact form'],
  },
  contact: {
    id: 'contact',
    navLabel: 'Hire / Contact',
    title: 'Hire / Contact',
    artifactTitle: 'Interactive · Direct Inquiry',
    artifactType: 'Contact',
    chipTitle: 'Direct Contact & Inquiry Form',
    chipSubtitle: 'Freelance consulting · Full-time roles · CET',
    slashCommand: '/contact',
    defaultPrompt: 'How can I reach Anže about a project or role?',
    defaultReply:
      'Anže is based in Slovenia (CET) and open to selective freelance/architecture consulting as well as compelling full-stack or lead backend roles. You can send a message directly using the form on the right or copy his email in one click.',
    followUps: ['View Profile & CV', 'Check 10-year experience', 'See AI workflow'],
  },
};

export const SIDEBAR_ORDER: ArtifactId[] = [
  'overview',
  'ai-workflow',
  'vyne',
  'rider',
  'repos',
  'experience',
  'photos',
  'contact',
];
