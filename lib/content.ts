/* All copy lives here. Components never hard-code facts about Adi.
   Anything marked `draft` shows on previews and local builds, never in production. */

export const showDrafts = process.env.VERCEL_ENV !== "production";

export const site = {
  name: "Adi Rajesh",
  fullName: "Adithya Rajesh",
  email: "adithya2abi@gmail.com",
  github: "https://github.com/adithyark17",
  linkedin: "https://www.linkedin.com/in/adithyarajesh17",
  // Public copy, without the phone number. The link stays hidden while this is null.
  resume: "/Adithya_Rajesh_Resume.pdf" as string | null,
  // Calendar link. While null, every booking button opens an email instead.
  booking: null as string | null,
  title: "Adi Rajesh, payments and product engineer",
  description:
    "I build the parts of payments that can't break, and explain them on stage. Product engineer in Hyderabad, working in payments and AI.",
};

export const hero = {
  title: "I build the parts of payments that can't break.",
  intro:
    "I'm Adi, a product engineer on the payments platform at Storable. I work from the database to the screen, I teach teams to build with AI, and I'm happy with a microphone in my hand.",
  places:
    "Looking to work with teams in India, Australia, Singapore, Japan, the UAE, Europe and the US.",
};

export type Case = {
  slug: "migration" | "monitoring" | "exports" | "portal";
  title: string;
  summary: string;
  facts: [string, string][];
  story: { heading: string; body: string }[];
  draft: string[];
};

export const cases: Case[] = [
  {
    slug: "migration",
    title: "Moving 30,000 merchants to a new payment processor",
    summary:
      "Storable is moving its merchants from Payrix to Stripe in phases. I co-led the onboarding integration and the testing in production that make it possible.",
    facts: [
      ["Where", "Storable, payments platform"],
      ["Scale", "More than 30,000 merchants"],
      ["My part", "Co-led onboarding integration and production testing"],
      ["Worked with", "Worth AI, Stripe, Payrix"],
    ],
    story: [
      {
        heading: "Why it's hard",
        body: "Changing payment processor is changing the engine while the car is moving. Every merchant still has to sign up, take money and get paid on the day you switch them. Moving in phases keeps any mistake small.",
      },
      {
        heading: "What I did",
        body: "I co-led the onboarding integration with our partner Worth AI, and the production testing that came with it. I also extended chargeback management from Payrix in the US to Stripe across the US, the UK, Canada and Australia, and was the point of contact for it.",
      },
      {
        heading: "What it made possible",
        body: "A phased move for more than 30,000 merchants, and disputes handled in four countries where there had been one.",
      },
    ],
    draft: [
      "How far the migration has got, if you can say",
      "One thing that went wrong in testing, and what you changed",
      "Storable's OK to name Payrix, Stripe and Worth AI here",
    ],
  },
  {
    slug: "monitoring",
    title: "The busiest day of the month, watched in 3.5 hours instead of nine",
    summary:
      "Five teams each watched payments on their own dashboards. I replaced them with one shared view, so problems show up in one place.",
    facts: [
      ["Where", "Storable, payments platform"],
      ["Before", "Monitoring from 9am to 6pm"],
      ["After", "10:30am to 2pm"],
      ["Built with", "OpenTelemetry, Grafana, Bugsnag"],
    ],
    story: [
      {
        heading: "Why it took all day",
        body: "The first of the month is when payments peak. Five teams were watching the same money through separate dashboards. When something looked wrong, someone had to line up the pieces by hand.",
      },
      {
        heading: "What I changed",
        body: "I moved the services from logs alone to OpenTelemetry, so a request can be followed from one service to the next. Then I replaced the five sets of dashboards with shared views in Grafana and Bugsnag.",
      },
      {
        heading: "What it made possible",
        body: "First-of-month monitoring went from nine hours to three and a half. A slow request now points at the step that was slow.",
      },
    ],
    draft: [
      "An incident this helped you solve",
      "How you got five teams to agree on one view",
    ],
  },
  {
    slug: "exports",
    title: "An export that stopped at 1,500 records now handles 20,000",
    summary:
      "Transaction exports hit a ceiling because they did too much repeated work. I removed the waste, and the ceiling went with it.",
    facts: [
      ["Where", "Storable, payments platform"],
      ["Before", "1,500 records"],
      ["After", "More than 20,000 records"],
      ["Built with", "NestJS, PostgreSQL"],
    ],
    story: [
      {
        heading: "Why it stopped",
        body: "An export looks like one job, but it was making the same API calls more than once and leaning on slow database queries. Each extra record added to the wait, until 1,500 was as far as it could go.",
      },
      {
        heading: "What I changed",
        body: "I removed the redundant API calls and optimised the PostgreSQL queries underneath. It was less about adding machinery and more about not asking the same question twice.",
      },
      {
        heading: "What it made possible",
        body: "Exports grew 13 times, from 1,500 records to more than 20,000.",
      },
    ],
    draft: [
      "Your old site said exports also moved to the background. If that's right, add it here",
      "Who was blocked by the limit, and what they did instead",
      "How long a 20,000-record export takes now",
    ],
  },
  {
    slug: "portal",
    title: "One portal for joining, disputing and getting paid",
    summary:
      "I built the merchant side of the payments portal: signing up, refunds, chargebacks, and statements that add up.",
    facts: [
      ["Where", "Storable, payments portal"],
      ["My part", "Design, front end and the APIs behind it"],
      ["Covers", "Onboarding, refunds, chargebacks, statements"],
      ["Built with", "Next.js, NestJS, .NET"],
    ],
    story: [
      {
        heading: "The moments that matter",
        body: "A merchant meets a payments company when they sign up, when a customer wants money back, and when they check what they were paid. Confusion at any of those points costs somebody money.",
      },
      {
        heading: "What I built",
        body: "Onboarding, refund flows, chargeback features and monthly statements. The statements calculate deposits, fees and daily debits in real time, then produce a PDF for a single facility or a whole organisation, in several countries.",
      },
      {
        heading: "What it led to",
        body: "The chargeback work earned me a promotion after eight months.",
      },
    ],
    draft: [
      "How many merchants use it",
      "One design decision you changed after seeing it used",
      "Screens you're allowed to show, or a redrawn version",
    ],
  },
];

export const alsoBuilt = [
  {
    name: "Card account updates",
    text: "A Kafka-based pipeline that delivers events at a pace the other side can handle. Phase two shipped in under a week.",
  },
  {
    name: "WorkIndex",
    text: "A searchable view of who is hiring at global capability centres, with a source for every claim. In progress.",
  },
  {
    name: "Five small business sites",
    text: "Design, build and branding advice for clients in arts, pets, education, AI and sport.",
  },
];

// Public repository. Kept as a draft until Adi confirms it can be featured.
export const neobank = {
  draft: true,
  text: "The longer version is Northstar, a practice neobank I built on a double-entry ledger with Stripe and Lithic sandboxes.",
  href: "https://github.com/adithyark17/corgi-neobank",
};

export const stage = [
  {
    role: "Co-organiser and head of curation",
    where: "TEDxGITAMHyderabad",
    text: "Built the team from scratch, chose the speakers, coached their talks and ran the day. It was named best event of the year.",
  },
  {
    role: "Host and moderator",
    where: "Google Developer Groups Hyderabad",
    text: "Cloud events, student developer events, and Storable's university hiring days.",
  },
  {
    role: "Spokesperson",
    where: "Storable payments team",
    text: "All-hands, showcases and technical demos, including Claude Code sessions for teams in India and the US.",
  },
];

export const stageDrafts = [
  "A photo of you on stage",
  "A short clip from a talk or an event you hosted",
  "Your workshops: topic, audience, date",
  "One film you edited and one piece of music",
];

export const brands: { name: string; relation: string; text: string; href?: string }[] = [
  { name: "Storable", relation: "Employer", text: "Payments engineering, since 2023" },
  { name: "The Interlink Theatre", relation: "Client", text: "Website for a performance company", href: "https://theinterlinktheatre.com" },
  { name: "ProgDNXTGen", relation: "Client", text: "Website for a technology firm", href: "https://progdnxtgen.com" },
  { name: "OnePlus", relation: "Student ambassador", text: "One of 25 chosen from more than 28,000 applicants" },
  { name: "Netflix India", relation: "Campaign through Under 25", text: "Promoted Mismatched and Ludo" },
  { name: "Epigamia", relation: "Campaign through Under 25", text: "Ran its collaboration with Deepika Padukone" },
];

// Real recommendations only, with permission. The section stays hidden in production while empty.
export const recommendations: { quote: string; name: string; role: string }[] = [];

// Shown once there are at least three pieces.
export const writing: { title: string; kind: "Essay" | "Video"; href: string }[] = [];

export const offers = [
  {
    title: "Build a payments or AI product",
    text: "For founders who need someone to own a piece of the product, from the first API call to the screen.",
    example: "Like the migration, exports and portal work above.",
    subject: "A payments or AI build",
  },
  {
    title: "Run a workshop or host your event",
    text: "For teams and communities who want technical ideas explained well, or a room looked after.",
    example: "Like TEDxGITAMHyderabad and Google Developer Groups.",
    subject: "A workshop or event",
  },
  {
    title: "Launch a brand or a site",
    text: "For small teams who want the positioning, the design and the build from one person.",
    example: "Like The Interlink Theatre.",
    subject: "A brand or site",
  },
];

export type Entry = {
  what: string;
  kind: "Stage" | "Sport" | "Music" | "Film" | "Food" | "Cards" | "Ideas" | "Art" | "Travel" | "Community";
  amount: string;
  story: string;
  draft?: boolean;
  // Something to play with, shown open under the entry.
  piece?: "wallet" | "edit" | "dilemma";
};

export const statement: Entry[] = [
  { what: "Cards I'd defend in an argument", kind: "Cards", amount: "3 in the wallet", story: "Three cards, why each one earns its place, and the best use you ever got from it.", draft: true, piece: "wallet" },
  { what: "TEDxGITAMHyderabad", kind: "Stage", amount: "1 team, from zero", story: "I built the team, picked the speakers and coached the talks." },
  { what: "Something I cut", kind: "Film", amount: "5 seconds", story: "A short edit of yours as an MP4, and a line on why you made each cut.", draft: true, piece: "edit" },
  { what: "A film that changed your mind", kind: "Film", amount: "Pending", story: "The film, and what you believed before it.", draft: true },
  { what: "Campus sport", kind: "Sport", amount: "15+ events", story: "I led eight or nine sports groups across campuses and organised the events. I also played whatever was on." },
  { what: "A meal worth the flight", kind: "Food", amount: "Pending", story: "The dish, the place, and who you were with.", draft: true },
  { what: "Theatre, music and dance", kind: "Music", amount: "Recurring", story: "This is why a stage feels like home." },
  { what: "An argument I keep having", kind: "Ideas", amount: "Unsettled", story: "The either/or question you'd ask at dinner, and your own answer.", draft: true, piece: "dilemma" },
  { what: "Student magazines, clubs and fellowships", kind: "Community", amount: "Paid in full", story: "I wrote the charters and the handbooks: the quiet part of people doing things together." },
  { what: "A match you still talk about", kind: "Sport", amount: "Pending", story: "Who played, and where you watched it.", draft: true },
  { what: "New cities, old streets", kind: "Travel", amount: "Recurring", story: "New places, and the food that comes with them." },
  { what: "A painting, building or object you'd go back to see", kind: "Art", amount: "Pending", story: "What it is, and why once wasn't enough.", draft: true },
];

// The record on the home page. Any YouTube video or playlist link works.
// This one is a stand-in, so the live site hides the record until draft is false.
export const music = { draft: true, link: "https://www.youtube.com/watch?v=aqz-KE-bpKQ" };

// Stand-ins below. Replace them, then remove draft from the matching statement entry.
export const wallet = {
  cards: [
    { name: "Card one", why: "Why this one earns its place.", best: "the redemption you still brag about" },
    { name: "Card two", why: "Why this one earns its place.", best: "the redemption you still brag about" },
    { name: "Card three", why: "Why this one earns its place.", best: "the redemption you still brag about" },
  ],
};

// src is a video in /public, such as "/edit.mp4". length and at are in seconds, under a minute.
export const film = {
  src: null as string | null,
  length: 5,
  cuts: [
    { at: 0, title: "First cut.", note: "Why you open here." },
    { at: 2, title: "Second cut.", note: "What the cut hides or reveals." },
    { at: 3.5, title: "Last cut.", note: "Why you end here." },
  ],
};

export const dilemma = {
  question: "A machine offers you a perfect life, but none of it is real. Do you plug in?",
  sides: ["Plug in", "Stay out"],
  take: "Your answer goes here, in two or three sentences.",
};
