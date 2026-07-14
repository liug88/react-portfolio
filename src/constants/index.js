import project3 from "../assets/projects/project-3.jpg";
import CARPI from "../assets/projects/CARPI.png";

// ---- Site config -----------------------------------------------------------

export const RESUME_URL = "/Gavin_Liu_SWE_Resume.pdf";

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/gavinliu368/",
  github: "https://github.com/liug88",
  email: "gavinliu368@gmail.com",
};

export const NAV_LINKS = [
  { to: "home", label: "Home" },
  { to: "about", label: "About" },
  { to: "technologies", label: "Stack" },
  { to: "experiences", label: "Experience" },
  { to: "projects", label: "Projects" },
  { to: "contact", label: "Contact" },
];

// ---- Hero ------------------------------------------------------------------

export const HERO = {
  name: "Gavin Liu",
  // Lead with the work; the range is the story.
  tagline: "I build production software across the full stack.",
  blurb:
    "Computer Science at Rensselaer Polytechnic Institute — B.S. 2026, M.S. 2027. Three years of shipping real work at real companies, from AI cost-routing infrastructure to campaign systems handling ten thousand concurrent workloads. I pick up an unfamiliar stack fast and deliver with it.",
  availability: "Open to Summer 2026 internships, new-grad, and contract roles",
};

// ---- About -----------------------------------------------------------------

export const ABOUT_TEXT = `I grew up in Apple Valley, California — a third of the way between Los Angeles and Las Vegas — and I'm half Taiwanese and Hong Kongese, fluent in English and conversational in Mandarin. My path into software started with a plain curiosity about how things work, and it's turned into something I chase constantly: the pull of learning a new stack, shipping something real, and watching people actually use it.

I move fast between problems and languages — TypeScript one week, Python and FastAPI the next — and I like the messy, collaborative middle of building where requirements are still forming. Outside of code you'll find me playing volleyball or basketball, deep in a video game, or working through a very wide range of music.`;

// ---- Experience ------------------------------------------------------------
// Ordered newest-first so the arc of widening responsibility reads top-down.
// `live` is the "view the work I built" link; `logo` maps to src/assets/logos.

export const EXPERIENCES = [
  {
    year: "May 2025 — Present",
    role: "Software Engineering Intern",
    company: "askROI",
    location: "Las Vegas, NV",
    logo: "askroi",
    live: "", // askROI landing page — fill in
    description:
      "Spearheaded a HuggingFace MCP OAuth integration for voice agents, unlocking authenticated access to 15+ external services. Led a scalable campaign management system — 8 RESTful CRUD endpoints supporting 10,000+ concurrent campaigns — and built React components with a bulk CSV ingestion pipeline processing 50,000+ contacts per batch, with auth and team isolation enforced through Zod schemas.",
    technologies: ["React", "Node.js", "OAuth", "Zod", "REST"],
  },
  {
    year: "2025 — Present",
    role: "Software Engineer",
    company: "Vendors First",
    location: "Remote",
    logo: "vendorsfirst",
    live: "",
    description:
      "Building at a fintech startup that helps small and mid-sized businesses secure government contracts.",
    technologies: ["React", "TypeScript", "Node.js"],
  },
  {
    year: "June 2024 — September 2024",
    role: "Frontend Developer Intern",
    company: "IsaacGroup Healthcare",
    location: "New York, NY",
    logo: "isaacgroup",
    live: "", // IsaacGroup landing page — fill in
    description:
      "Redesigned the company landing page in TailwindCSS, lifting visitor retention 20%. Built a scalable React frontend for a MongoDB-backed healthcare database serving 50+ physicians, and partnered with cross-functional teams to ship UI/UX improvements that boosted user engagement 15%.",
    technologies: ["React", "Next.js", "TailwindCSS", "MongoDB"],
  },
  {
    year: "May 2023 — July 2023",
    role: "Software Engineering Intern",
    company: "Rabbit Air",
    location: "Pasadena, CA",
    logo: "rabbitair",
    live: "",
    description:
      "Built a Python data scraper against the private Shopify API, extracting 250+ customer records to CSV for analytics. Automated an analytics pipeline over Google Merchant data for trend-driven optimization, and maintained the Merchant feed via automated Excel workflows — increasing ad visibility and marketplace reach 20%.",
    technologies: ["Python", "Shopify API", "Google Merchant"],
  },
];

// ---- Projects --------------------------------------------------------------
// `demo` = "try it live", `repo` = source, `image` = thumbnail (optional —
// falls back to a designed placeholder when absent).

export const PROJECTS = [
  {
    title: "CascadeLearn",
    year: "Jul 2025 — Aug 2025",
    image: null, // designed placeholder until a screenshot/deploy exists
    tagline: "AI routing that cut inference costs 73%.",
    description:
      "An AI routing system that selects models by query complexity across three performance tiers, cutting inference costs 73%. A FastAPI + Redis backend handles 10,000+ low-latency queries; HuggingFace integration with confidence scoring and auto-escalation sustains 95% accuracy at 27% of baseline cost, surfaced through a real-time React cost dashboard.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL", "Docker", "Redis"],
    demo: "", // live demo — deploy planned as a follow-up
    repo: "", // fill in
    featured: true,
  },
  {
    title: "Plancake",
    year: "Sep 2024 — Present",
    image: null,
    logo: "plancake",
    tagline: "Scheduling for RPI clubs, built Agile-Scrum.",
    description:
      "An online scheduling platform for RPI clubs, built with an Agile-Scrum team across the full SDLC. Delivered authentication and core UI components, and collaborated with the database team through sprint ceremonies and UAT to optimize SQL data handling.",
    technologies: ["React", "TailwindCSS", "Node.js", "PostgreSQL"],
    demo: "",
    repo: "",
  },
  {
    title: "Project CARPI",
    year: "Jan 2023 — Present",
    image: CARPI,
    tagline: "A Discord bot that grew into a platform.",
    description:
      "Started as a Python Discord bot with calculator and academic-calendar tools for the RPI community, then grew into a full web platform — landing page, toolbox, and course search — delivering end-to-end four-year academic planning.",
    technologies: ["Python", "React", "TailwindCSS", "Node.js"],
    demo: "",
    repo: "",
  },
  {
    title: "Personal Portfolio",
    year: "2024 — Present",
    image: project3,
    tagline: "The site you're looking at.",
    description:
      "A personal portfolio showcasing my projects, experience, and skills — designed and built from the ground up in React.",
    technologies: ["React", "Vite", "TailwindCSS", "Framer Motion"],
    demo: "",
    repo: "",
  },
];

// ---- Stack -----------------------------------------------------------------
// Curated from the resume — the strongest, most relevant subset, grouped.

export const STACK = [
  { group: "Languages", items: ["TypeScript", "Python", "JavaScript", "Java", "C++", "C"] },
  { group: "Frontend", items: ["React 19", "Next.js 15", "TailwindCSS", "D3.js", "Figma"] },
  { group: "Backend", items: ["Node.js", "PostgreSQL", "MongoDB", "Django", "Redis", "Firebase"] },
  { group: "DevOps & Practices", items: ["Docker", "Git", "GitHub Actions", "CI/CD", "Agile-Scrum", "TDD"] },
];

// ---- Leadership ------------------------------------------------------------

export const LEADERSHIP = [
  { role: "Secretary", org: "Google Developer Group" },
  { role: "Events Committee", org: "SASE" },
  { role: "Vice President & Webmaster", org: "PAL" },
  { role: "PR Chair", org: "CASA" },
  { role: "Volunteer Chair", org: "AMN" },
];

// ---- Contact ---------------------------------------------------------------

export const CONTACT = {
  email: "gavinliu368@gmail.com",
  location: "Troy, NY",
};
