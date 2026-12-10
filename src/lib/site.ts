/* The live dispatch board runs as its own app, not on this site — a fleet
   signing in leaves vellon.ca. Kept here so the marketing pages and the nav
   can never point at two different doors. */
export const dispatchAppUrl = "https://dashboard.vellon.ca";

/* Vellon's LinkedIn page: the footer link and the structured data's sameAs. */
export const linkedInUrl = "https://www.linkedin.com/company/vellon-inc";

export type Vertical = {
  slug: string;
  index: string; // editorial index numeral, e.g. "01"
  name: string;
  nav: string;
  tagline: string;
  blurb: string;
  description: string;
  features: { title: string; body: string }[];
};

export const verticals: Vertical[] = [
  {
    slug: "individuals",
    index: "01",
    name: "Individuals",
    nav: "For Individuals",
    tagline: "Software that gets out of the way.",
    blurb:
      "Tools that remove friction from everyday life, without demanding attention in return.",
    description:
      "Personal software that quietly works in the background of your day — organising, anticipating, and removing friction so the small things take care of themselves.",
    features: [
      {
        title: "Always available",
        body: "Assistance that's there when you need it, across every device you own, and silent when you don't.",
      },
      {
        title: "Private by design",
        body: "Your data stays yours. We build with privacy as a default, not as a setting you have to find.",
      },
      {
        title: "Genuinely useful",
        body: "No gimmicks. Tools that save real time on the things you actually do, measured in minutes, not adjectives.",
      },
    ],
  },
  {
    slug: "enterprise",
    index: "02",
    name: "Enterprise",
    nav: "For Enterprise",
    tagline: "Scale without friction.",
    blurb:
      "Operational systems that help businesses move faster and decide with confidence.",
    description:
      "Operational intelligence for modern businesses — systems that help teams move faster, decide with confidence, and scale without adding friction to the work.",
    features: [
      {
        title: "Faster operations",
        body: "Automate the repetitive and surface the important, so your team spends its hours on the work that actually compounds.",
      },
      {
        title: "Better decisions",
        body: "Turn scattered data into clear, defensible decisions — in real time, at whatever scale you're operating.",
      },
      {
        title: "Built to scale",
        body: "Infrastructure that grows with you, from your first hundred users to your first hundred thousand.",
      },
    ],
  },
  {
    slug: "healthcare",
    index: "03",
    name: "Healthcare",
    nav: "For Healthcare",
    tagline: "Precision worth trusting.",
    blurb:
      "Systems that improve patient outcomes and give clinicians back their time.",
    description:
      "Clinical-grade software that improves patient outcomes, streamlines operations, and supports medical professionals with precision and reliability they can depend on.",
    features: [
      {
        title: "Better outcomes",
        body: "Decision support that helps clinicians catch what matters earlier and act on it with confidence.",
      },
      {
        title: "Less paperwork",
        body: "Reduce administrative load so providers spend more time with patients and less with forms.",
      },
      {
        title: "Reliable and compliant",
        body: "Engineered for the standards healthcare demands — secure, auditable, and dependable under load.",
      },
    ],
  },
  {
    slug: "government",
    index: "04",
    name: "Government",
    nav: "For Government",
    tagline: "Technology held to public standards.",
    blurb:
      "Secure platforms that help public institutions serve citizens more effectively.",
    description:
      "Secure, accountable technology platforms that help governments serve citizens more effectively and make evidence-based decisions at scale — with auditability built in from the start.",
    features: [
      {
        title: "Serve citizens better",
        body: "Modern digital services that meet people where they are and respect their time.",
      },
      {
        title: "Evidence at scale",
        body: "Insight across departments and populations, without compromising individual privacy.",
      },
      {
        title: "Secure and accountable",
        body: "Sovereign-grade security and full auditability, designed for the standard public trust requires.",
      },
    ],
  },
];

export const values = [
  {
    index: "01",
    name: "Trust",
    body: "Everything we build must be reliable, secure, and worthy of the institutions that depend on it.",
  },
  {
    index: "02",
    name: "Excellence",
    body: "We deliver, always. Our reputation is built on execution rather than announcement.",
  },
  {
    index: "03",
    name: "Universality",
    body: "We build for everyone, not just the customers who are easiest to reach.",
  },
  {
    index: "04",
    name: "Permanence",
    body: "We think in decades, not quarters. Software people rely on has to still be there in ten years.",
  },
  {
    index: "05",
    name: "Innovation",
    body: "We stay at the front — but we ship what works before we ship what's novel.",
  },
  {
    index: "06",
    name: "Security",
    body: "We protect what's entrusted to us. Secure by design, for the people and institutions behind every record.",
  },
];

/* Keep every row here to something that can be stood behind — this rail
   renders on the homepage hero, the about page and the share card. */
export const facts = [
  { term: "Based in", detail: "Canada" },
  { term: "Practice", detail: "Operational software" },
  { term: "Enquiries", detail: "hello@vellon.ca" },
];

/* Vellon's products. Products are their own axis, not a fifth practice area.
   Each has its own site; this list feeds the homepage, the nav, the footer and
   the structured data. Built as a list so product #2 is one more entry.
   "Vellon Dispatch" is the name people search, so it is spelled out in full
   wherever it appears. */
export type Product = {
  name: string;
  url: string;
  line: string;
  summary: string;
  parts: { who: string; name: string; body: string; href: string }[];
};

export const products: Product[] = [
  {
    name: "Vellon Dispatch",
    url: "https://dispatch.vellon.ca",
    line: "The operating platform for modern taxi fleets.",
    summary:
      "Taxi dispatch software for fleets of 3 cars to 300. The board, the passenger app and the driver app in one system.",
    parts: [
      {
        who: "For dispatch",
        name: "The board",
        body: "Every car and every ride on one screen, with override at any point in the ride.",
        href: "https://dispatch.vellon.ca/board",
      },
      {
        who: "For riders",
        name: "The passenger app",
        body: "Book now or later, pay by card or cash, and watch the car arrive live.",
        href: "https://dispatch.vellon.ca/passenger-app",
      },
      {
        who: "For drivers",
        name: "The driver app",
        body: "Offers with a countdown, directions to the pickup, and a two-tap close-out.",
        href: "https://dispatch.vellon.ca/driver-app",
      },
    ],
  },
];

export const dispatchDemoUrl = "https://dispatch.vellon.ca/demo";

/* Every screenshot shown on this site is seeded demonstration data. */
export const DEMO_CAPTION = "Demonstration data";

export const navLinks = [
  { label: "Vellon Dispatch", href: "https://dispatch.vellon.ca" },
  { label: "Individuals", href: "/individuals" },
  { label: "Enterprise", href: "/enterprise" },
  { label: "Healthcare", href: "/healthcare" },
  { label: "Government", href: "/government" },
  { label: "Company", href: "/about" },
];
