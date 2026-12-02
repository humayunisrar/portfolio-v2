// All site copy lives here, sourced from Humayun's latest resume.
// Edit this file to change anything on the page.

export const site = {
  name: "Humayun Israr",
  role: "Full-Stack Developer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://humayun-portfolio.netlify.app",
  title: "Humayun Israr | Full-Stack Developer (React, Next.js, Node.js, LLM & RAG)",
  description:
    "Full-stack developer in Karachi building React, Next.js and Node.js applications with hands-on LLM and RAG integration. Open to full-time roles.",
};

export const contact = {
  email: "humayunisrar31@gmail.com",
  phone: "+92 320 124 0858",
  location: "Karachi, Pakistan",
  linkedin: "https://www.linkedin.com/in/humayun-israr-466276218/",
  github: "https://github.com/humayunisrar",
  bookingUrl: "https://calendly.com/humayunisrar31/project-discussion",
  resume: "/Humayun-Israr-Resume.pdf",
  whatsapp: "923201240858",
  whatsappMessage: "Hi Humayun, I came across your portfolio and I'd like to get in touch.",
};

export const nav = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  status: "Open to full-time roles",
  eyebrow: "Full-stack developer · Karachi, Pakistan",
  intro:
    "I build React, Next.js and Node.js applications, and I've shipped LLM and RAG features into production. Built an AI-assisted exam grader that graded 600+ attempts within a 42-hour deadline, and delivered 10+ client websites as a freelancer.",
};

export const stats = [
  { value: "600+", label: "Exam attempts graded by my AI grader in 42 hours" },
  { value: "1,500+", label: "Concurrent students supported live during exams" },
  { value: "40%", label: "Faster React page loads after optimisation" },
  { value: "10+", label: "Client websites delivered" },
];

export const marqueeWords = [
  "React.js",
  "Next.js",
  "Node.js",
  "TypeScript",
  "LLM Integration",
  "RAG",
  "MongoDB",
  "MySQL",
  "PHP",
  "WordPress",
];

export type Role = {
  title: string;
  company: string;
  period: string;
  current?: boolean;
  summary?: string;
  points: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    title: "Junior Software Developer",
    company: "Nasfia Pvt Ltd",
    period: "Mar 2026 – Present",
    current: true,
    summary:
      "Production e-assessment platform (TAO) used by a client running exams with 1,500+ concurrent students.",
    points: [
      "Built an AI-assisted OSPE (Objective Structured Practical Examination) grader: a Node.js service uses a locally hosted LLM to check answers against the answer key and return a score with written reasoning.",
      "Implemented a Retrieval-Augmented Generation (RAG) pipeline: textbook PDFs are chunked, embedded locally and stored in ChromaDB to ground each grading call, with an answer-key-only fallback when no passage qualifies.",
      "Added output safeguards: Zod-validated JSON, scores clamped to each item's maximum marks, and a fallback state so model failures never publish grades to TAO.",
      "Designed an asynchronous MySQL-backed grading queue (retries, stuck-job recovery) and a PHP callback that writes scores and feedback into TAO. Graded 600+ attempts within a 42-hour deadline.",
      "Customised TAO modules (taoDelivery, taoQtiTest) in PHP for QTI delivery and scoring, and built attempt-reopening and deadline-extension features.",
      "Provided live support during exams with 1,500+ concurrent students, working directly with the client team to resolve issues.",
    ],
    tags: ["Node.js", "PHP", "MySQL", "LLM", "RAG", "ChromaDB", "Zod"],
  },
  {
    title: "Freelance Web Developer",
    company: "Self-employed",
    period: "Nov 2024 – Present",
    current: true,
    points: [
      "Delivered 10+ client websites on WordPress and React.js, owning the full lifecycle from scoping to deployment.",
      "Reduced React page load times by 40% through Next.js lazy loading, image optimisation and code splitting.",
      "Improved Core Web Vitals and organic traffic through performance tuning, SEO and semantic HTML.",
    ],
    tags: ["React.js", "Next.js", "WordPress", "SEO", "Core Web Vitals"],
  },
];

export type Project = {
  title: string;
  kind: string;
  description: string;
  image?: string;
  stack: string[];
  href?: string;
  cta?: string;
  demo?: "dentaid";
  metric?: { value: string; label: string };
};

// All projects, in display order (first one is shown large)
export const projects: Project[] = [
  {
    title: "OSPE AI Grader",
    kind: "Production AI system · client project (private)",
    description:
      "AI-assisted grader for OSPE medical exams, running inside a live TAO e-assessment platform. A Node.js service retrieves textbook context with RAG (ChromaDB, local embeddings), has a locally hosted LLM score each answer against the answer key, validates the output with Zod, and writes scores and written reasoning back to TAO through a PHP callback. Graded 600+ attempts within a 42-hour deadline.",
    image: "/work/ospe-grader.webp",
    stack: ["Node.js", "PHP", "MySQL", "LLM", "RAG", "ChromaDB", "Zod"],
  },
  {
    title: "DentAId",
    kind: "AI dental X-ray analysis · Final-year project",
    description:
      "Built the backend and AI pipeline for a four-person team: a Node.js/Express API, MongoDB, and a Python engine combining YOLOv8 and Random Forest to analyse dental X-rays. Detects conditions such as caries, infections and impacted teeth, with confidence scores and treatment suggestions.",
    image: "/work/dentaid.webp",
    cta: "Try it",
    demo: "dentaid",
    stack: ["React.js", "Node.js", "Python", "YOLOv8", "MongoDB"],
    metric: { value: "0.75", label: "mAP on dental X-ray detection" },
  },
  {
    title: "Job Portal",
    kind: "Full-stack MERN app",
    description:
      "A full-stack MERN portal with role-based access, application tracking, JWT authentication and newsletter cron jobs.",
    image: "/work/job.webp",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
    href: "https://jobportalfront.onrender.com",
    cta: "Open app",
  },
  {
    title: "Sleet",
    kind: "Marketing site · cold-logistics startup",
    description:
      "A mobile-first React.js marketing site for a cold-logistics startup in Saudi Arabia, with dynamic data handling.",
    image: "/work/sleet.webp",
    stack: ["React.js", "Tailwind CSS"],
    href: "https://sleet-sa.com/",
    cta: "Visit site",
  },
];

// Client WordPress sites (appended to the projects grid below)
const clientSites: Project[] = [
  {
    title: "Ameera Art",
    kind: "Multilingual WooCommerce store",
    description: "Lessons, handmade products and printed and digital art in one storefront.",
    image: "/work/ameera.webp",
    stack: ["WordPress", "WooCommerce"],
    href: "https://www.ameeraart.com/",
    cta: "Visit site",
  },
  {
    title: "SLB Group",
    kind: "SEO-optimised WordPress site",
    description: "Corporate site for a data-driven consultancy for small and mid-sized businesses.",
    image: "/work/slbgroup.webp",
    stack: ["WordPress", "SEO"],
    href: "https://slbgroupinc.com/",
    cta: "Visit site",
  },
  {
    title: "NextGen Women",
    kind: "SEO-optimised WordPress site",
    description: "A career-advancement platform and community for women in the workplace.",
    image: "/work/nextgen.webp",
    stack: ["WordPress", "SEO"],
    href: "https://nextgen-women.com/",
    cta: "Visit site",
  },
  {
    title: "Senior Investigators",
    kind: "SEO-optimised WordPress site",
    description: "A credible, easy-to-navigate site for a Gold Coast investigation agency.",
    image: "/work/senior.webp",
    stack: ["WordPress", "SEO"],
    href: "https://www.seniorinvestigations.com.au/",
    cta: "Visit site",
  },
];

projects.push(...clientSites);

export const skills = [
  {
    group: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "PHP", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    group: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive design",
      "WordPress (themes, plugins, WooCommerce)",
    ],
  },
  {
    group: "Backend & databases",
    items: ["Node.js", "Express.js", "REST APIs", "JWT authentication", "MongoDB", "MySQL"],
  },
  {
    group: "AI / LLM",
    items: ["LLM integration (LM Studio)", "Retrieval-Augmented Generation (RAG)", "ChromaDB"],
  },
  {
    group: "Tools",
    items: ["Git", "GitHub", "Figma", "Power BI", "SEO", "Core Web Vitals"],
  },
];

export const education = {
  degree: "Bachelor of Computer Engineering",
  school: "Sir Syed University of Engineering & Technology",
  period: "Oct 2022 – Aug 2026",
  coursework: [
    "Data Structures",
    "Web Engineering",
    "Database Systems",
    "Computer Networks",
    "Software Engineering",
  ],
};

export const projectTypes = [
  "Full-time role",
  "Contract / freelance work",
  "Interview invitation",
  "Something else",
];
