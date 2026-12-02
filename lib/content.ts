// All site copy lives here, carried over from the previous portfolio.
// Edit this file to change anything on the page.

export const site = {
  name: "Humayun Israr",
  role: "Frontend & full-stack developer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://humayun-portfolio.netlify.app",
  title: "Humayun Israr | Frontend & Full-Stack Web Developer",
  description:
    "Portfolio of Humayun Israr: frontend and full-stack developer building fast, polished web apps with React, Next.js and Node.js.",
};

export const contact = {
  email: "humayunisrar31@gmail.com",
  linkedin: "https://www.linkedin.com/in/humayun-israr-466276218/",
  github: "https://github.com/humayunisrar",
  bookingUrl: "https://calendly.com/humayunisrar31/project-discussion",
  whatsapp: "923363204705",
  whatsappMessage:
    "Hi Humayun, I found your website and I'd like to discuss a project.",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  status: "Open to work · Freelance projects",
  eyebrow: "Frontend & full-stack developer",
  headline: "I build fast, polished web apps.",
  intro:
    "React, Next.js and Node.js developer. Final-year Computer Engineering student and junior software developer, based in Pakistan.",
};

export type Project = {
  title: string;
  year?: string;
  kind: string;
  description: string;
  image: string;
  stack: string[];
  href: string;
  cta: string;
};

export const projects: Project[] = [
  {
    title: "NextGen Women",
    kind: "Career platform",
    description:
      "A career-advancement platform giving women the resources, community and support to grow in the workplace.",
    image: "/work/nextgen.webp",
    stack: ["WordPress", "CSS"],
    href: "https://nextgen-women.com/",
    cta: "Visit site",
  },
  {
    title: "Sleet",
    kind: "Logistics company site",
    description:
      "A digital presence for a Saudi cold-chain logistics company, reflecting its innovation-first, tech-driven approach.",
    image: "/work/sleet.webp",
    stack: ["React", "Tailwind", "JavaScript"],
    href: "https://sleet-sa.com/",
    cta: "Visit site",
  },
  {
    title: "Ameera Art",
    kind: "E-commerce & lessons",
    description:
      "An online home for a KSA English calligrapher: lessons, handmade products, and printed and digital art in one storefront.",
    image: "/work/ameera.webp",
    stack: ["WordPress", "WooCommerce", "CSS"],
    href: "https://www.ameeraart.com/",
    cta: "Visit site",
  },
  {
    title: "SLB Group",
    kind: "Corporate site",
    description:
      "A corporate site for a data-driven consultancy helping small and mid-sized businesses cut costs and streamline operations.",
    image: "/work/slbgroup.webp",
    stack: ["WordPress", "CSS"],
    href: "https://slbgroupinc.com/",
    cta: "Visit site",
  },
  {
    title: "Senior Investigators",
    kind: "Service business site",
    description:
      "A credible, easy-to-navigate site for a Gold Coast investigation agency covering background checks, surveillance and skip tracing.",
    image: "/work/senior.webp",
    stack: ["WordPress", "CSS"],
    href: "https://www.seniorinvestigations.com.au/",
    cta: "Visit site",
  },
  {
    title: "Job Portal",
    kind: "Full-stack app",
    description:
      "A full-stack portal connecting job seekers and employers, with applications, postings and job-market data visualisations.",
    image: "/work/job.webp",
    stack: ["React", "Node.js", "MongoDB", "JavaScript"],
    href: "https://jobportalfront.onrender.com",
    cta: "Open app",
  },
  {
    title: "Job Hunting App",
    kind: "Mobile app",
    description:
      "A clean job-search app for the tech industry, built around a simple, intuitive way to discover opportunities.",
    image: "/work/jobfinder.jpg",
    stack: ["React Native", "Tailwind", "JavaScript"],
    href: "https://github.com/humayunisrar/OOP-EXPO/tree/master",
    cta: "View code",
  },
  {
    title: "HooBank",
    kind: "Practice project",
    description:
      "A modern, secure fintech landing page, built as a hands-on React.js practice project.",
    image: "/work/hoobank.webp",
    stack: ["React", "Tailwind", "JavaScript"],
    href: "https://hoobank-project1.netlify.app/",
    cta: "Visit site",
  },
];

export const services = [
  {
    title: "Custom development",
    text: "Fast, modern React and Next.js builds with clean code, smooth animation and real performance. Built around your needs, not a template.",
    tags: ["React", "Next.js", "Tailwind"],
  },
  {
    title: "Brand-led web design",
    text: "Interfaces shaped around your identity, so visitors trust you at first glance and know exactly what to do next.",
    tags: ["UI/UX", "Responsive", "Prototyping"],
  },
  {
    title: "Brand recognition",
    text: "A consistent visual identity across every touchpoint, so people recognise you instantly and remember you after they leave.",
    tags: ["Identity", "Visual language", "Consistency"],
  },
  {
    title: "E-commerce stores",
    text: "Online stores built to convert, with smooth product pages, secure checkout and a buying journey customers enjoy.",
    tags: ["Storefronts", "Checkout", "Conversion"],
  },
  {
    title: "SEO & growth",
    text: "Technical SEO, speed and analytics that help you rank higher, get found, and measure what actually drives growth.",
    tags: ["SEO", "Performance", "Analytics"],
  },
  {
    title: "Digital marketing",
    text: "Campaigns, landing pages and content that put your brand in front of the right audience and turn attention into enquiries.",
    tags: ["Campaigns", "Landing pages", "Content"],
  },
  {
    title: "AI & automation",
    text: "Chatbots, LLM integrations and RAG systems that answer from your own documents, plus automations that remove repetitive work so your team can focus on what matters.",
    tags: ["LLMs", "RAG", "AI chatbots", "Workflow automation"],
  },
];

export const approach = [
  {
    phase: "01",
    title: "Discover & design",
    text: "We start by understanding your brand, audience and goals, then shape a clear plan and a design you approve before a single line of code is written.",
  },
  {
    phase: "02",
    title: "Build & test",
    text: "Clean, fast code built to the design, then tested across devices and browsers so everything works exactly the way it should.",
  },
  {
    phase: "03",
    title: "Launch & support",
    text: "We launch smoothly and stay close afterwards: monitoring performance, fixing issues and improving the site as your business grows.",
  },
];

export const principles = [
  {
    title: "Strategy first, pixels second.",
    text: "Every project starts with your goals, not a template. Clear communication, honest timelines and a partner who thinks like part of your team.",
  },
  {
    title: "Obsessed with craft.",
    text: "Pixel-level polish, smooth motion and code that stays fast long after launch.",
  },
  {
    title: "End to end.",
    text: "Brand, design, development and growth under one roof, so nothing gets lost between handoffs.",
  },
  {
    title: "Your time zone is my time zone.",
    text: "Remote-first and responsive, working with clients around the world.",
  },
];

export const stack = [
  { name: "React", icon: "/stack/react.svg" },
  { name: "Next.js", icon: "" },
  { name: "TypeScript", icon: "/stack/ts.svg" },
  { name: "JavaScript", icon: "/stack/js.svg" },
  { name: "Tailwind", icon: "/stack/tailwind.svg" },
  { name: "Node.js", icon: "/stack/node.png" },
  { name: "MongoDB", icon: "/stack/mongo.png" },
  { name: "WordPress", icon: "/stack/wordpress.svg" },
  { name: "HTML5", icon: "/stack/html.svg" },
  { name: "CSS3", icon: "/stack/css.svg" },
  { name: "Git", icon: "/stack/git.svg" },
  { name: "PHP", icon: "" },
  { name: "LLMs & RAG", icon: "" },
];

export const stats = [
  { value: projects.length, suffix: "", label: "Projects shipped" },
  { value: 3, suffix: "", label: "Phase process" },
  { value: 100, suffix: "%", label: "Responsive builds" },
];

export const projectTypes = [
  "Website / landing page",
  "Web app",
  "E-commerce store",
  "Branding & marketing",
  "AI / LLM / RAG integration",
  "Something else",
];
