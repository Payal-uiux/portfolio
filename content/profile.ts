/**
 * Single source of truth for everything about Payal that isn't a project.
 * Sourced from her resume PDF and the live portfolio at
 * petri-drift-71812510.figma.site. Nothing here is invented — if a number
 * or claim isn't in one of those two places, it doesn't belong in this file.
 */

export const profile = {
  firstName: "Payal",
  lastName: "Kumari",
  wordmark: "PAYAL",
  role: "UI/UX Designer",
  portfolioYear: "2026",
  location: "Ahmedabad, IN",

  tagline: "Creating intuitive and engaging digital experiences through thoughtful design",
  scrollCue: "Scroll to explore",

  email: "impyl012@gmail.com",
  phone: "+91 8200083609",
  phoneHref: "tel:+918200083609",
  linkedin: "https://www.linkedin.com/in/payal-7aaa6427b",
  linkedinLabel: "linkedin.com/in/payal-7aaa6427b",
} as const;

/**
 * Portrait used by the hero corner card and (graded) as the hero background.
 * Set to a path under /public once a photo exists; both fall back gracefully
 * while it's null.
 */
export const portrait: { src: string | null; alt: string } = {
  src: "/images/payal.jpg",
  alt: "Payal Kumari",
};

/**
 * Hero background. Graded from the same source photo with ImageMagick
 * (contrast + a light warm/cool split-tone); the orange and teal washes that
 * complete Fuel's look are layered over it in CSS so they stay tunable.
 */
export const heroImage = {
  src: "/images/hero-bg.jpg",
  width: 1920,
  height: 1493,
  /*
    A tall viewport makes object-cover zoom the landscape crop ~2.8x, which
    lands mid-face and reads as uncanny. This is a separate portrait crop
    framing head and shoulders, served below the sm breakpoint.
  */
  mobileSrc: "/images/hero-bg-mobile.jpg",
};

/**
 * Shown above the hero wordmark, mirroring Fuel's "01/ Strategy · Videography
 * · Branding" stack. Her three headline skills, straight from the resume.
 */
export const heroCapabilities = ["Product Thinking", "UX Design", "UI Design"] as const;

/**
 * (01) About. The lead line is lifted from her resume — it's the sharpest
 * sentence she's written about how she works, so it carries the section the
 * way Fuel's agency statement carries its own.
 */
export const about = {
  lead: "I try to understand why a screen needs to exist before I start styling it.",
  body: [
    "UI/UX designer with hands-on experience building mobile and web interfaces in Figma. I've worked on close to ten projects across e-commerce, food delivery, resale and dashboards, taking most of them from wireframes all the way through to high-fidelity screens and clickable prototypes.",
    "I pay attention to the states people actually run into, like empty carts, errors and first-time use. My background is in business, which helps me tie design choices back to what the product is meant to do.",
  ],
} as const;

/**
 * Fuel splits its about section into (Pre) / (+Post) / (=Results). The same
 * three-beat structure, mapped to her actual process. Every capability listed
 * appears on her resume.
 */
export const approach = [
  {
    key: "(Research)",
    title: "Framing the problem",
    body: "Problem framing, user research, user journeys and flows, and personas — working out what the screen is for before deciding how it looks.",
    skills: ["Problem framing", "User research", "User journeys & flows", "Wireframing"],
  },
  {
    key: "(+Design)",
    title: "Building the system",
    body: "Wireframes through to high-fidelity screens, held together by components, variants and design tokens rather than one-off layouts.",
    skills: ["Visual hierarchy", "Typography", "Spacing & layout grids", "Components & variants", "Design tokens"],
  },
  {
    key: "(=Handoff)",
    title: "Making it real",
    body: "Interactive prototypes and micro-interactions, the empty, error and loading states people actually hit, and files a developer can build from.",
    skills: ["Interactive prototyping", "Micro-interactions", "Empty / error / loading states", "Accessibility basics", "Developer handoff"],
  },
] as const;

/**
 * Fuel runs a marquee of client logos here. Payal has no clients yet, so this
 * is the honest equivalent — the tools she actually works in, as brand marks.
 *
 * Only tools with a real logo are here. "Figma Motion" is a Figma feature
 * rather than a separate product, and "AI Tools" is a category with no mark —
 * both would have meant inventing a logo, so they're covered in the About
 * skills instead.
 */
export const tools = [
  { name: "Figma", mark: "figma" },
  { name: "Photoshop", mark: "photoshop" },
  { name: "Canva", mark: "canva" },
  { name: "GitHub", mark: "github" },
] as const;

/**
 * (05) Recognition. Quoted from the Letter of Recommendation issued by Future
 * Interns on 28/12/2025 (ref FIT/NOV25/UX662) — the scan is in
 * /public/images/recommendation.jpg, so this is verifiable rather than
 * paraphrased.
 */
export const recognition = {
  quote:
    "Her attention to detail, creativity, and willingness to go the extra mile set apart from her peers.",
  longQuote:
    "Payal Kumari consistently demonstrated a high level of professionalism, taking initiative, and exceeding expectations. She exhibited remarkable technical skills and a strong understanding of the industry.",
  source: "Future Interns",
  sourceDetail: "Letter of Recommendation · 28 Dec 2025",
  documents: [
    {
      title: "Certificate of Completion",
      detail: "UI/UX Design Internship · Oct–Dec 2025",
      src: "/images/certificate.jpg",
    },
    {
      title: "Letter of Recommendation",
      detail: "Outstanding performance · Dec 2025",
      src: "/images/recommendation.jpg",
    },
  ],
} as const;

/**
 * (03) Capabilities — Fuel's "Premium Services": three rows, each a 195px
 * numeral, an image, and a 56px title. Her three headline skills, with the
 * detail drawn only from skills her resume actually lists.
 */
export const capabilities = [
  {
    number: "01",
    title: "Product Thinking",
    label: "Problem framing",
    body: "Working out what a screen is for before deciding how it looks — problem framing, user journeys and flows, and tying design choices back to what the product is meant to do.",
    image: "/images/work/novaai.jpg",
  },
  {
    number: "02",
    title: "UX Design",
    label: "Research & flows",
    body: "User research, personas, wireframing and usability testing — with attention to the states people actually run into: empty, error, loading and first-time use.",
    image: "/images/work/designhub.jpg",
  },
  {
    number: "03",
    title: "UI Design",
    label: "Interface & systems",
    body: "Visual hierarchy, typography, spacing and layout grids, built as components, variants and design tokens so the system holds together across screens.",
    image: "/images/work/foodzy.jpg",
  },
] as const;

/** The statement above the capability rows, in her own phrasing. */
export const capabilitiesLead =
  "Interfaces built from research and reusable systems, attentive to the states people actually run into, and handed over ready to build.";

/**
 * (04) Experience — Fuel's pricing row: three cards, the last one inverted to
 * dark. Payal has a single internship rather than three tiers, so the three
 * cards carry three different kinds of background instead. Every line comes
 * from her resume or her own portfolio site.
 */
export const experience = {
  role: "UI/UX Design Intern",
  org: "Future Interns",
  period: "Oct–Dec 2025",
  summary:
    "A structured three-month internship spent shipping real interfaces across mobile and web — five products, each taken from wireframes through to high-fidelity screens.",
  deliverables: [
    "Food delivery app — mobile & desktop",
    "Fitness & health tracking app",
    "Freelance platform for designers",
    "Dashboard UI with cards and charts",
    "Analytics screen turning data into tips",
  ],
} as const;

export const education = [
  { title: "BBA in Human Resource", detail: "Silver Oak University · 2024–2026" },
  { title: "UI/UX Design Essential & Advanced", detail: "Udemy" },
  { title: "School", detail: "A.E.C.S (CBSE)" },
] as const;

export const strengths = [
  "Design thinking",
  "Adaptive design",
  "Teamwork",
  "Collaboration",
  "Attention to detail",
  "Time management",
  "Desire to learn",
  "Task prioritizing",
  "Responsibility",
] as const;

/**
 * The full-bleed marquee line. Fuel runs "We Are Faster, Better And Cheaper" —
 * an agency boast. This is Payal's own sentence from her resume instead.
 */
export const marqueeLine = "Design that explains itself";

/**
 * (07) Index — Fuel's stats block, where it shows 2.06M / 160K / 750+ / 257+.
 * Payal has no traction numbers, so these are only things that can be counted
 * and checked. Nothing here is an estimate.
 */
export const indexStats = [
  { value: "07", label: "Projects", detail: "Shipped end to end" },
  { value: "02", label: "Platforms", detail: "Mobile and desktop" },
  { value: "03", label: "Months", detail: "Future Interns, Oct–Dec 2025" },
  { value: "02", label: "Certifications", detail: "Completion and recommendation" },
] as const;

/** (08) Info — replaces Fuel's FAQ with the facts a recruiter checks first. */
export const info = [
  { key: "Based in", value: "Ahmedabad, India" },
  { key: "Languages", value: "Hindi (Native), English (Fluent)" },
  { key: "Education", value: "BBA in Human Resource, Silver Oak University" },
  { key: "Focus", value: "UI/UX design for mobile and web interfaces" },
] as const;

export type NavItem = {
  /** Displayed as a superscript numeral, Fuel-style. */
  index: string;
  label: string;
  href: string;
};

export const nav: readonly NavItem[] = [
  { index: "01", label: "Home", href: "#home" },
  { index: "02", label: "About", href: "#about" },
  { index: "03", label: "Work", href: "#work" },
  { index: "04", label: "Contact", href: "#contact" },
] as const;
