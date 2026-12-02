import { dirayaCaseStudy } from "./caseStudies/diraya";
import type { CaseStudy } from "./caseStudies/types";
import { profile } from "./profile";

// ---------------------------------------------------------------------------
// Section copy
// ---------------------------------------------------------------------------

export const projectsSection = {
  eyebrow: "My projects",
  title: "Things I’ve built",
  description: "Designed and built end to end, from the database to the interface.",
  // The section ends on a terminal line that links to GitHub
  moreLink: {
    label: "see more on github",
    href: profile.links.github,
  },
} as const;

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export type ProjectStatus = "live" | "in-development";

export type Screenshot = {
  src: string;
  alt: string; // what's in the image, for screen readers
  caption: string; // short screen name shown under it on the project page, e.g. "Students"
  // Optional image made for the small card (e.g. light + dark overlapping); the project page uses `src`
  card?: { src: string; alt: string };
};

export type Project = {
  slug: string; // url-safe id: the project page lives at /projects/<slug>
  name: string;
  tagline: string; // what kind of product, in a few words: shown under the name on the project page
  role: string; // what YOU did, e.g. "Solo project"
  summary: string; // one line: what it is, for anyone
  problem: string; // why it exists: who struggled with what
  features: string[]; // the big ones, phrased as what they do for the user
  highlights: string[]; // what's technically interesting, for engineers: the card's "why click" line
  stack: string[];
  status: ProjectStatus;
  // Order = the order they're shown in. The card shows the first 3 (the strongest screens),
  // the project page shows them all, starting from the same one, so the two feel connected.
  screenshots: Screenshot[];
  links: {
    demo?: string;
    demoNote?: string; // one line under the demo button, e.g. how the demo account works
    repo?: string;
  };
  caseStudy?: CaseStudy; // the technical deep dive under the panel (its own file in caseStudies/)
};

const diraya: Project = {
  slug: "diraya",
  name: "Diraya",
  tagline: "Platform for private tutors",
  role: "Solo project",
  summary:
    "A management platform for private tutors: students, groups, attendance, exams, marks and payments in one place.",
  // TODO(Ahmed): check this is your real reason for building it, in your words
  problem:
    "Small tutoring centers track attendance, marks and payments across paper, spreadsheets and WhatsApp. Nothing is connected, so a teacher can’t see who’s falling behind or who hasn’t paid.",
  features: [
    "Reports for parents, sent on WhatsApp as text or a PDF",
    "Attendance for a whole class in one screen",
    "Exams and marks, with each student’s progress over time",
    "Payments: collected vs outstanding, month by month",
  ],
  // Shown on the card as the "why click" line: keep each to a few words
  highlights: ["Raw SQL on PostgreSQL, no ORM", "Server-side sessions + Google sign-in", "Layered Express API"],
  stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
  status: "live", // deployed with a working demo; "live" = anyone can try it, not "finished"
  // Taken from the demo account: 1440×900 at 2×, saved as 1600×1000 (16:10, the frames' shape).
  // The card shows the first three as light + dark pairs (`card`); the page shows every screen
  // full size, alternating light and dark.
  screenshots: [
    {
      src: "/projects/diraya/home.webp",
      alt: "Diraya's teacher home: students, today's attendance, papers to mark, overdue payments, today's schedule and quick actions",
      caption: "Teacher home",
      card: { src: "/projects/diraya/home-themes.webp", alt: "Diraya's teacher home in the light and the dark theme" },
    },
    {
      src: "/projects/diraya/profile.webp",
      alt: "A student's profile in the dark theme: attendance rate, average mark, this month's fee, and the last twelve sessions",
      caption: "Student profile · dark",
      card: { src: "/projects/diraya/profile-themes.webp", alt: "A student's profile in the light and the dark theme" },
    },
    {
      src: "/projects/diraya/payments.webp",
      alt: "The payments page: 83% of November collected, what's still owed, and the latest payments",
      caption: "Payments",
      card: { src: "/projects/diraya/payments-themes.webp", alt: "The payments page in the light and the dark theme" },
    },
    {
      src: "/projects/diraya/grade.webp",
      alt: "A grade's students in one group, in the dark theme, with attendance, marks and payment status per student, and drag handles to reorder them",
      caption: "Students in a grade · dark",
    },
    {
      src: "/projects/diraya/attendance.webp",
      alt: "Taking attendance for a group: everyone starts present, with a save button at the bottom",
      caption: "Take attendance",
    },
    {
      src: "/projects/diraya/exams.webp",
      alt: "The exams page in the dark theme: upcoming exams, a reminder about missing marks, and past exams with averages",
      caption: "Exams & marks · dark",
    },
    {
      src: "/projects/diraya/signin-themes.webp",
      alt: "The sign-in page in the light and the dark theme, with the theme switch in the top-right corner",
      caption: "Light and dark themes",
    },
    {
      src: "/projects/diraya/phones.webp",
      alt: "Three screens on a phone: the teacher home, a student profile and taking attendance",
      caption: "On a phone",
    },
  ],
  links: {
    demo: "https://diraya.ahmedelgaml.com",
    demoNote: "You get your own sandbox account with sample data. No sign-up.",
    repo: "https://github.com/ahmedelgaml0-0/Diraya",
  },
  caseStudy: dirayaCaseStudy,
};

// Only what's built is claimed: circles, stories, live chat and the check-in's backend are planned.
// The home screen is real UI with mock data until those endpoints exist.
const sanad: Project = {
  slug: "sanad",
  name: "Sanad",
  tagline: "Peer-support community",
  role: "Solo project",
  summary:
    "A calm peer-support community for people living with chronic conditions: share your story, find people who understand, and get through the hard days together.",
  // TODO(Ahmed): check this is your real reason for building it, in your words
  problem:
    "Living with a chronic condition can be lonely: friends mean well but don’t quite get it, and most health spaces online are about symptoms and treatments. Sanad is for the other part: being understood by people who live it too. Emotional support only, never medical advice.",
  features: [
    "Go by a pen name: your real name can stay private",
    "Try it in one click: a temporary demo account, removed after 24 hours",
    "Sign in with Google or email, and reset a forgotten password by email",
    "A calm home: a private daily check-in, stories from your circles, circles to join",
  ],
  highlights: ["Google sign-in with PKCE", "Revocable sessions in httpOnly cookies", "Arabic-ready, right-to-left layouts"],
  stack: ["Next.js", "React", "TypeScript", "Node.js", "Express", "MongoDB"],
  status: "in-development",
  // Taken from the running app: 1440×900 at 2×, saved as 1600×1000 (16:10, the frames' shape).
  // Sanad has one theme, so the card uses the same images as the page (no `card` versions).
  screenshots: [
    {
      src: "/projects/sanad/landing.webp",
      alt: "Sanad's landing page: “You’re not alone on this journey.”, with Join the community and Try the demo buttons beside a watercolour illustration",
      caption: "Landing page",
    },
    {
      src: "/projects/sanad/home.webp",
      alt: "The signed-in home: a greeting, a private mood check-in, stories from your circles, and circles to discover, beside an icon sidebar",
      caption: "Home",
    },
    {
      src: "/projects/sanad/signin.webp",
      alt: "The sign-in page: Continue with Google, email and password, and Try the demo, beside an illustration of two friends",
      caption: "Sign in",
    },
    {
      src: "/projects/sanad/stories.webp",
      alt: "Story cards from the landing page, each with “I relate” and “Sending support” reactions",
      caption: "Stories",
    },
    {
      src: "/projects/sanad/circles.webp",
      alt: "Community cards: Chronic Pain, Crohn’s & IBD and Mental Wellbeing, with member and online counts",
      caption: "Communities",
    },
    {
      src: "/projects/sanad/safety.webp",
      alt: "The safety section: go by a pen name, experience not prescriptions, report and block, you control visibility",
      caption: "Built with care",
    },
    {
      src: "/projects/sanad/signup.webp",
      alt: "The sign-up page: a pen name, email and a password of at least 12 characters",
      caption: "Sign up with a pen name",
    },
    {
      src: "/projects/sanad/phones.webp",
      alt: "Three screens on a phone: the landing page, the home with its bottom tab bar, and sign-in",
      caption: "On a phone",
    },
  ],
  links: {
    // demo: "https://sanad.ahmedelgaml.com",   (uncomment once it's live)
    repo: "https://github.com/ahmedelgaml0-0/Sanad",
  },
};

// Order = display order. Put the strongest project first.
export const projects: Project[] = [diraya, sanad];

// The one place that knows the project page's URL shape.
export const projectPath = (slug: string) => `/projects/${slug}`;

// A file in a project's GitHub repo. HEAD = the default branch, so links survive a branch rename.
export const repoFileUrl = (repo: string, path: string) => `${repo}/blob/HEAD/${path}`;
