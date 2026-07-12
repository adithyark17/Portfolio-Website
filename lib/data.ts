/* ------------------------------------------------------------------ */
/* All site content lives here — edit copy without touching components */
/* ------------------------------------------------------------------ */

export const site = {
  name: "Adithya Rajesh",
  mark: "adithya.rajesh",
  role: "Software engineer · builder",
  location: "Hyderabad, India · open to anywhere",
  email: "adithya2abi@gmail.com",
  github: "https://github.com/adithyark17",
  // TODO(adithya): replace with your real LinkedIn profile URL
  linkedin: "https://www.linkedin.com/in/adithya-rajesh",
  // TODO(adithya): drop your resume PDF into /public and update this path
  resume: "/Adithya_Rajesh_Resume.pdf",
  metaDescription:
    "Adithya Rajesh — software engineer building payments infrastructure, AI tooling, and developer experience products. Based in Hyderabad, open to remote.",
  openTo:
    "open to SDE II · Developer Experience · APM · FDE — India & remote",
};

/* ---------------- Hero ---------------- */

export const heroWords = [
  "products",
  "platforms",
  "brands",
  "stages",
  "communities",
];

export const heroSub =
  "Payments infrastructure, AI tooling, and developer experience — with a bias for ownership and a habit of making things work. Based in Hyderabad, open to anywhere.";

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export const heroStats: Stat[] = [
  { value: 2, suffix: "+", label: "years building payments at Storable" },
  { value: 4, label: "production payment systems owned" },
  { value: 100, suffix: "+", label: "production bugs resolved" },
  { value: 20000, suffix: "+", label: "records — export pipeline, up from 1,500" },
];

export const marqueeItems = [
  "available to build",
  "TypeScript",
  "NestJS",
  "Next.js",
  ".NET Core",
  "PostgreSQL",
  "Redis",
  "AWS",
  "OpenTelemetry",
  "Grafana",
  "Claude SDK",
  "n8n",
  "Python",
  "React",
  "Docker",
];

/* ---------------- Facets ---------------- */

export type FacetMeta = {
  id: string;
  command: string;
  path: string;
  thesis: string;
};

export const facets: FacetMeta[] = [
  {
    id: "build",
    command: "> build",
    path: "~/build",
    thesis:
      "Engineering + AI. Payments APIs, full-stack product surfaces, and the platform work that keeps them fast, visible, and reliable.",
  },
  {
    id: "ship",
    command: "> ship",
    path: "~/ship",
    thesis:
      "Product & 0→1. Taking ideas to production for real clients — design, strategy, and tech under one roof.",
  },
  {
    id: "tell",
    command: "> tell",
    path: "~/tell",
    thesis:
      "Marketing & creative. Brand campaigns, content strategy, and real budgets — the taste that makes products land.",
  },
  {
    id: "stage",
    command: "> stage",
    path: "~/stage",
    thesis:
      "Communication & performance. Hosting, moderating, and curating stages — the ability to land a room.",
  },
  {
    id: "off-hours",
    command: "> off-hours",
    path: "~/off-hours",
    thesis:
      "The human part. Sports, travel, food, community — building with people for the joy of it.",
  },
];

/* ---------------- build ---------------- */

export const domains = [
  {
    title: "Backend Engineering",
    body: "Payments APIs, NestJS services, .NET systems. Merchant onboarding flows, chargeback platforms, async export pipelines, queue-based event systems — owned end-to-end from API contracts to production reliability.",
  },
  {
    title: "Frontend Ownership",
    body: "Go-to frontend engineer for the Storable Payments Portal. Designed and built the complete UI/UX for Merchant Self-Onboarding, Chargeback/Disputes, and Monthly Statements — component architecture to responsiveness.",
  },
  {
    title: "AI & Automation",
    body: "Custom agents and skills on the Claude SDK. OpenAI SDK, Gemma, production prompt engineering. n8n and Python automations, internal AI dashboards, and leading AI-assisted development adoption across an engineering team.",
  },
  {
    title: "Platform & DevEx",
    body: "Observability migrations (Datadog → OpenTelemetry + Grafana). Test coverage from 0 to 85%+. Internal tooling, on-call operations — making systems visible, reliable, and easy to work with.",
  },
];

export const stackGroups: { group: string; items: string[] }[] = [
  {
    group: "languages",
    items: ["TypeScript / JavaScript", "C# / .NET Core", "Python", "SQL"],
  },
  {
    group: "frameworks & runtime",
    items: ["NestJS", "Next.js", ".NET Core", "Node.js", "React"],
  },
  {
    group: "data & infra",
    items: ["PostgreSQL", "Redis", "AWS", "Docker", "CI/CD"],
  },
  {
    group: "observability",
    items: ["OpenTelemetry", "Grafana", "Datadog", "Snyk"],
  },
  {
    group: "ai engineering",
    items: [
      "Claude SDK — agents & skills",
      "OpenAI SDK",
      "Gemma",
      "Prompt engineering",
    ],
  },
  {
    group: "automation & design",
    items: ["n8n", "Figma", "Lovable", "GenSpark"],
  },
];

export type Project = {
  title: string;
  type: string;
  description: string;
  angle: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Account Updater — Phase 2",
    type: "system design · storable",
    description:
      "Queue-based architecture for rate-controlled downstream event processing. Designed and delivered end-to-end in ~2.5 days.",
    angle: "speed of execution + independent ownership",
    tags: ["NestJS", "PostgreSQL", "AWS"],
  },
  {
    title: "Observability Migration",
    type: "platform · storable",
    description:
      "Migrated 4 backend services from log-only Datadog to full OpenTelemetry + Grafana telemetry — traces, metrics, and log correlation — enabling team-wide dashboards for the first time.",
    angle: "initiative taken without being asked",
    tags: ["OpenTelemetry", "Grafana"],
  },
  {
    title: "Monthly Statements Generator",
    type: "product feature · storable",
    description:
      "Daily deposit fetch → multi-bucket fee aggregation → structured multi-tab Excel reports, used directly by enterprise clients.",
    angle: "full feature ownership, financial complexity",
    tags: ["NestJS", "Excel pipeline"],
  },
  {
    title: "Payments Portal UI",
    type: "frontend · storable",
    description:
      "Complete UI/UX ownership across Onboarding, Chargeback, and Statements — component architecture, design decisions, API integration, responsiveness.",
    angle: "go-to frontend role + product instinct",
    tags: ["Next.js", "TypeScript"],
  },
  {
    title: "Export Pipeline Scaling",
    type: "performance · storable",
    description:
      "Scaled exports from a ~1,500-record hard cap to 20,000+ with an async architecture that fully decouples large exports from the request lifecycle.",
    angle: "performance engineering + tradeoff thinking",
    tags: ["NestJS", "Async architecture"],
  },
  {
    title: "Internal AI Dashboard",
    type: "tooling · storable",
    description:
      "Unified information access layer across multiple internal systems — cut context-switching for the whole engineering team.",
    angle: "DevEx + AI-powered internal product",
    tags: ["AI", "DevEx"],
  },
  {
    title: "Reconciliation Engine POC",
    type: "hackathon · 3rd place",
    description:
      "Automated transaction matching logic, built and pitched in hackathon format.",
    angle: "speed, creativity, financial domain knowledge",
    tags: ["Payments", "POC"],
  },
];

export type ExperienceRow = {
  period: string;
  role: string;
  org: string;
  note: string;
};

export const experience: ExperienceRow[] = [
  {
    period: "2024 — 2026",
    role: "Software Engineer I",
    org: "Storable India",
    note: "End-to-end ownership across the payments platform — frontend, APIs, observability, on-call. Team spokesperson & AI adoption lead.",
  },
  {
    period: "2023 — 2024",
    role: "Associate Software Engineer",
    org: "Storable India",
    note: "Ramped across 4 repos — .NET Payments API, NestJS Chargeback & Reporting, Next.js Portal. Security hardening with Snyk.",
  },
  {
    period: "2023",
    role: "Software Engineer Intern",
    org: "Storable India",
    note: "Built a draft-and-save versioning system for a no-code website builder — shipped as a production user-facing feature.",
  },
  {
    period: "2021 — 2022",
    role: "Student Ambassador & Marketing Intern",
    org: "OnePlus India",
    note: "Selected among 25 from 28,000+ applicants. Campus brand activation, Boulevard flagship launch, gaming initiatives.",
  },
  {
    period: "2020 — 2021",
    role: "Space Warrior",
    org: "Under 25",
    note: "Digitally marketed Netflix India originals, ran celebrity brand collabs, operated Snapchat & Triller creator programs.",
  },
];

/* ---------------- ship ---------------- */

export type ClientProject = {
  title: string;
  url: string;
  display: string;
  description: string;
  tags: string[];
};

export const clientWork: ClientProject[] = [
  {
    title: "ProgDNXTGen Technologies",
    url: "https://progdnxtgen.com",
    display: "progdnxtgen.com",
    description:
      "Full website for an AI-powered digital engineering company — enterprise cloud services, EdTech training, and talent consulting. A production-grade site for a brand positioned around AI-powered systems and scale.",
    tags: ["Client delivery", "Lovable", "Live"],
  },
  {
    title: "The Interlink Theatre",
    url: "https://theinterlinktheatre.com",
    display: "theinterlinktheatre.com",
    description:
      "Content-rich cultural brand site for a performance company bridging Kutiyattam with contemporary and Asian traditions — 'Culture. Create. Cultivate.' Built with sensitivity to an intercultural artistic identity.",
    tags: ["Arts & culture", "Lovable", "Live"],
  },
];

export const shipLines = [
  {
    title: "Automation & web products",
    body: "Web apps for small-business clients, n8n and Python workflow automations — scheduling, pipelines, notifications — shipped independently, end to end.",
  },
  {
    title: "Custom AI agents",
    body: "Claude agents and skills for AI-powered workflows, built for real client use — not demos.",
  },
  {
    title: "Strategy under one roof",
    body: "Brand and product strategy decks alongside the build — design, positioning, and tech from the same person.",
  },
];

/* ---------------- tell ---------------- */

export const tellItems = [
  {
    stat: "25 / 28,000+",
    title: "OnePlus India — Student Ambassador",
    body: "Selected among 25 from 28,000+ applicants nationwide. Led university community engagement, campus brand activation, and contributed to the OnePlus Boulevard Bangalore flagship store launch.",
  },
  {
    stat: "₹17–20L",
    title: "Marketing Chair — Alumni Relations, GITAM",
    body: "Led 4 teams across design, social, merchandise, and communications. Managed a ₹17–20 lakh merchandise budget for a program serving ~20,000 alumni — vendors, procurement, QC, delivery.",
  },
  {
    stat: "Netflix India",
    title: "Under 25 — Space Warrior",
    body: "Digitally marketed Netflix originals Mismatched and Ludo, ran the Epigamia × Deepika Padukone collaboration, and operated Snapchat and Triller creator programs.",
  },
];

/* ---------------- stage ---------------- */

export const stageItems = [
  {
    title: "TEDxGITAMHyderabad — Co-Organiser & Head of Curation",
    badge: "best event of the year",
    body: "Built the team from scratch — curation, ops, logistics, sponsorships, marketing. Led speaker selection and talk coaching, and owned the full attendee and speaker experience from registration to stage.",
  },
  {
    title: "Host & Moderator",
    badge: "gdg hyderabad · sdc · storable",
    body: "Google Developer Groups Hyderabad (Cloud), Student Developer Club events, and Storable's university hiring events and campus outreach.",
  },
  {
    title: "Payments Team Spokesperson",
    badge: "storable india",
    body: "The voice of the payments team at all-hands, showcases, technical demos, and university hiring events — translating systems for any audience.",
  },
  {
    title: "University Award",
    badge: "gitam",
    body: "Outstanding Contributions Towards Enriching Campus Culture and Student Leadership — recognised across sports, events, community operations, and student engagement.",
  },
];

/* ---------------- off-hours ---------------- */

export const offHours = [
  {
    title: "sports",
    body: "Led 8–9 sports Special Interest Groups across campuses and organised 15+ sporting events — plus playing whatever's on.",
  },
  {
    title: "travel & food",
    body: "New cities, old streets, and the food that comes with both.",
  },
  {
    title: "community",
    body: "Clubs, fellowships, student magazines, SOPs and charters — the quiet infrastructure of people doing things together.",
  },
  {
    title: "theatre & music",
    body: "The performance backbone — theatre, music, and dance — that makes every stage feel like home.",
  },
];

/* ---------------- footer ---------------- */

export const footer = {
  headline: "Let's build something worth shipping.",
  closing: "// always building",
};
