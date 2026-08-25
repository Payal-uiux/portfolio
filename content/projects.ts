/**
 * The seven projects, all from Payal's Future Interns internship (Oct-Dec 2025).
 *
 * Copy is taken verbatim from her own portfolio at petri-drift-71812510.figma.site
 * and her resume — nothing here is written on her behalf. `figmaUrl` values are
 * public files; the hi-fi screens for case studies come from their
 * "High fedality mobile" / "High fedality desktop" pages.
 */

export type Project = {
  slug: string;
  /** Display title, as she names it. */
  title: string;
  /** Short wordmark-style label for the archive rows. */
  shortTitle: string;
  /** Platform / scope line shown under the title. */
  subtitle: string;
  summary: string;
  keyFeatures: readonly string[];
  tags: readonly string[];
  figmaUrl: string;
  /**
   * 16:9 cover composed from frames exported out of the project's own Figma
   * file. Undefined means the export is still outstanding and the card falls
   * back to a placeholder.
   */
  cover?: string;
  /** Crisp screen art, floated over `backdrop` on the card. */
  screen?: string;
  /** Soft blurred surface the screen sits on, as Fuel layers its cards. */
  backdrop?: string;
  /**
   * Extra detail from the resume that isn't on the Figma site — the decisions
   * behind the work, which is what a case study actually needs.
   */
  notes?: readonly string[];
};

export const projects: readonly Project[] = [
  {
    slug: "novaai",
    title: "NovaAI — Trading Dashboard",
    shortTitle: "NovaAI",
    subtitle: "Web Dashboard · 3 Design Languages",
    summary:
      "One dashboard, three distinct visual languages — a single heavy-data trading interface reimagined as neumorphic soft UI, glassmorphic dark mode, and clean minimal light — demonstrating design system fluency across aesthetics.",
    keyFeatures: [
      "Portfolio value, 24H P&L, and AI signals overview",
      "Real-time Market Overview with live crypto ticker rows",
      "AI Opportunities panel with confidence percentages",
      "Recent Alerts feed with timestamped notifications",
      "Market News with impact ratings",
      "NovaAI companion panel with chat interface",
      "Upgrade to PRO sidebar upsell module",
    ],
    tags: ["Dashboard", "FinTech", "3 Design Languages", "Data-Heavy UI"],
    figmaUrl:
      "https://www.figma.com/design/GyjXcRtcT06OLt7qyVC4jn/UI-Design-Languages?node-id=1-7",
    cover: "/images/work/novaai.jpg",
    screen: "/images/work/novaai-screen.png",
    backdrop: "/images/work/novaai-bg.jpg",
    notes: [
      "Explored three UI styles across the same product: neumorphism, glassmorphism and minimalism",
      "Included research, wireframes, hi-fi screens and an icon set for each style",
      "Built a full component library so every style stayed consistent and reusable",
    ],
  },
  {
    slug: "revibe",
    title: "Revibe — Second-Hand Fashion Marketplace",
    shortTitle: "Revibe",
    subtitle: "Mobile Application",
    summary:
      "A sustainable fashion marketplace for buying and selling pre-loved clothing with a trust-first approach.",
    keyFeatures: [
      "Trust-first verification system for sellers",
      "Verified items with authenticity badges",
      "Sustainable shopping experience",
      "Two shopping modes: Marketplace and Direct",
      "Clean, modern onboarding flow",
      "Visual product cards with seller information",
      "Price transparency with seller details",
    ],
    tags: ["Mobile App", "E-commerce", "Sustainable Fashion", "Marketplace"],
    figmaUrl:
      "https://www.figma.com/design/wlDQW9BIDhqDBpAvJF08uy/online-thrift-store--Revibe?node-id=7-2",
    cover: "/images/work/revibe.jpg",
    screen: "/images/work/revibe-screen.png",
    backdrop: "/images/work/revibe-bg.jpg",
    notes: [
      "Designed for a Gen Z thrift audience in the Indian market, on a full design token system",
      "Added a “Revibe Verified” badge after users said they worried about scams and fake sellers",
      "Built the buyer and seller chat so offers could be sent and tracked in one place instead of over DMs",
    ],
  },
  {
    slug: "foodzy",
    title: "Foodzy — Food Delivery App",
    shortTitle: "Foodzy",
    subtitle: "Mobile & Desktop Design",
    summary:
      "A comprehensive food delivery application designed for both mobile and desktop platforms.",
    keyFeatures: [
      "Intuitive navigation system for easy browsing",
      "Smooth ordering flow with clear CTAs",
      "Responsive layouts adapting to all screen sizes",
      "Clear visual hierarchy prioritizing essential information",
      "Menu browsing with categorization and filters",
      "Cart management with real-time updates",
      "Order tracking interface",
    ],
    tags: ["Mobile App", "Web Design", "E-commerce", "User Flow"],
    figmaUrl:
      "https://www.figma.com/design/AQxiH7KgLtNuRNEnSyp1Gt/UI-UX-task-1--menu?node-id=0-1",
    cover: "/images/work/foodzy.jpg",
    screen: "/images/work/foodzy-screen.png",
    backdrop: "/images/work/foodzy-bg.jpg",
    notes: [
      "Designed the full ordering flow, from homepage to live map tracking, on mobile and desktop",
      "Created the logo and a purple and yellow brand identity for it",
      "Worked through wireframes, hi-fi and a shared component library for both platforms",
    ],
  },
  {
    slug: "fitness",
    title: "Fitness & Health Tracking App",
    shortTitle: "Fitness",
    subtitle: "Mobile Application",
    summary:
      "A mobile application focused on helping users track their fitness journey and health metrics.",
    keyFeatures: [
      "Simple and intuitive tracking interfaces",
      "Motivational design elements to encourage users",
      "Easy-to-understand data visualization",
      "Progress tracking with charts and graphs",
      "Daily activity logging",
      "Health metrics dashboard",
      "Goal setting and achievement tracking",
    ],
    tags: ["Mobile App", "Health Tech", "Data Visualization", "Gamification"],
    figmaUrl:
      "https://www.figma.com/design/9oQMP4mxW2nDfPXrGkJhVd/UI-UX-task-2-fitness-app?node-id=0-1",
    cover: "/images/work/fitness.jpg",
    screen: "/images/work/fitness-screen.png",
    backdrop: "/images/work/fitness-bg.jpg",
    notes: [
      "Designed four screens: workout home, schedule, nutrition, and an activity and sleep overview",
      "Kept the logging steps short so it stays easy to use every day",
      "Went with a glassmorphism look, using blurred backgrounds for a premium feel",
    ],
  },
  {
    slug: "designhub",
    title: "Designhub — Freelance Platform",
    shortTitle: "Designhub",
    subtitle: "Mobile & Desktop Website",
    summary:
      "A specialized freelance platform connecting UI/UX designers with clients and projects.",
    keyFeatures: [
      "User-friendly interface prioritizing usability",
      "Clear information architecture",
      "Seamless onboarding process for freelancers",
      "Portfolio showcase system",
      "Project browsing and filtering",
      "Profile management for designers",
      "Client-designer communication interface",
    ],
    tags: ["Web Platform", "Marketplace", "Professional Network", "Responsive"],
    figmaUrl:
      "https://www.figma.com/design/PxgVYuBttkJkY2OqQoaDUs/UI-UX-task-3-freelance-platform?node-id=0-1",
    cover: "/images/work/designhub.jpg",
    screen: "/images/work/designhub-screen.png",
    backdrop: "/images/work/designhub-bg.jpg",
    notes: [
      "Designed a freelance platform for designers and developers with listings, proposals, profiles and chat",
      "Took the whole thing from wireframes to high-fidelity for both mobile and desktop",
      "Made a shared component library so both platforms stayed consistent",
    ],
  },
  {
    slug: "dashboard",
    title: "Eternis — B2B Analytics Dashboard",
    shortTitle: "Eternis",
    subtitle: "Analytics & Data Interface",
    summary:
      "A comprehensive dashboard design focused on data presentation and analytics.",
    keyFeatures: [
      "Data-focused layouts optimizing information density",
      "Card-based design system for modularity",
      "Various chart types for different data sets",
      "Structured sections with clear hierarchy",
      "Efficient information presentation",
      "Interactive data visualization components",
      "Responsive grid system",
    ],
    tags: ["Dashboard", "Analytics", "Data Viz", "Enterprise UI"],
    figmaUrl:
      "https://www.figma.com/design/DFaXkDlUmwLOmTIy5YIGkW/landingpage-2.0?node-id=0-1",
    cover: "/images/work/dashboard.jpg",
    screen: "/images/work/dashboard-screen.png",
    backdrop: "/images/work/dashboard-bg.jpg",
    notes: [
      "Designed a B2B sales dashboard with KPI cards, bar charts and line graphs",
      "Built an order management screen with status tracking, search and filters",
      "Kept it packed with data but still clean enough to read at a glance",
    ],
  },
  {
    slug: "drawing-app",
    title: "Drawing & Writing App — Analytics",
    shortTitle: "Drawing App",
    subtitle: "Mobile Application",
    summary:
      "An analytics interface for a drawing and writing application that transforms user data into actionable insights.",
    keyFeatures: [
      "Actionable insights with performance suggestions",
      "Clear progress visualization using charts",
      "Skill tracking across multiple metrics",
      "Balanced information density avoiding overload",
      "Weekly progress overview with trend analysis",
      "Focus areas and strongest performance highlights",
      "Personalized tips for improvement",
    ],
    tags: ["Mobile App", "Analytics", "EdTech", "Data Visualization"],
    figmaUrl:
      "https://www.figma.com/design/lcSUPKjg3H2RbzQa9FEEvQ/drawing---writing-app?node-id=8-852",
    cover: "/images/work/drawing-app.jpg",
    screen: "/images/work/drawing-app-screen.png",
    backdrop: "/images/work/drawing-app-bg.jpg",
    notes: [
      "Designed an analytics screen tracking speed, pressure control, stability and accuracy",
      "Turned the raw numbers into plain tips showing what to practice next",
      "Ran the full process from moodboard and wireframes to final hi-fi screens",
    ],
  },
] as const;

/**
 * Every project ran inside the same three-month internship, so there is no
 * per-project date to show. The archive rows carry the shared year marker
 * until Payal confirms the order they were built in.
 */
export const projectsPeriod = {
  label: "Oct–Dec 2025",
  marker: "25'",
} as const;

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
