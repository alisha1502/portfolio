export const personalInfo = {
  name: "Alisha Banka",
  title: "Frontend Engineer",
  tagline: "Building fast, accessible and beautiful web experiences",
  location: "Gurgaon, India",
  email: "alishabanka@gmail.com",
  linkedin: "https://linkedin.com/in/alisha-banka-4b2b99213",
  github: "https://github.com/alisha1502",
  summary:
    "Frontend Engineer with 4+ years of experience building responsive, accessible SPAs. Specializes in Angular and React with strong focus on reusable UI components, state management, performance optimization, and REST API integrations.",
};

export const techStack = [
  { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
  { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
  { name: "React", icon: "SiReact", color: "#61DAFB" },
  { name: "Next.js", icon: "SiNextdotjs", color: "#000000" },
  { name: "Angular", icon: "SiAngular", color: "#DD0031" },
  { name: "Redux", icon: "SiRedux", color: "#764ABC" },
  { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#06B6D4" },
  { name: "Material UI", icon: "SiMui", color: "#007FFF" },
  { name: "Jest", icon: "SiJest", color: "#C21325" },
  { name: "Git", icon: "SiGit", color: "#F05032" },
  { name: "Bootstrap", icon: "SiBootstrap", color: "#7952B3" },
];

export const experiences = [
  {
    company: "TripXL Holidays Pvt. Ltd",
    role: "Software Engineer (Frontend)",
    duration: "Mar 2024 – Present",
    location: "Gurgaon",
    highlights: [
      "Boosted LCP and route TTI by ~28% on Angular-based booking flows via lazy-loaded feature modules and OnPush change detection",
      "Reduced booking drop-offs by ~15% after simplifying checkout UI using Reactive Forms and accessible error messaging",
      "Built reusable Angular component library improving code reuse and speeding up feature delivery by ~30%",
      "Cut production UI errors by ~40% with stricter TypeScript typing, route guards, and HTTP interceptors",
    ],
    tech: ["Angular", "TypeScript", "NgRx", "RxJS", "Bootstrap"],
  },
  {
    company: "TestingXperts",
    role: "Software Engineer (Frontend)",
    duration: "Jul 2021 – Jan 2024",
    location: "Chandigarh",
    highlights: [
      "Reduced JS bundle size by ~22% using route-level code splitting, dynamic imports, and tree-shaking",
      "Increased unit test coverage to ~70%+ using Jest and React Testing Library, leading to ~35% fewer post-release bugs",
      "Delivered pixel-accurate React UIs with Material UI and Bootstrap using reusable components and Redux",
    ],
    tech: ["React", "Redux", "Material UI", "Jest", "Angular"],
  },
  {
    company: "Josh Technology Group",
    role: "Software Quality Analyst",
    duration: "Apr 2021 – Jun 2021",
    location: "Gurgaon",
    highlights: [
      "Reduced defect leakage by ~25% through improved test case design and traceability",
    ],
    tech: ["Testing", "QA"],
  },
];

export const projects = [
  {
    title: "Country Explorer",
    description:
      "Explore 250+ countries with search, region filter and detailed info pages. Built with Next.js SSG and REST Countries API.",
    tech: ["Next.js 15", "Tailwind CSS", "REST API", "SSG"],
    github: "https://github.com/alisha1502/country-explorer",
    live: null,
    emoji: "🌍",
    highlights: [
      "Server Components + Client Components pattern",
      "Search & filter with useState",
      "Dark mode with React Context",
      "Dynamic routing with Next.js App Router",
    ],
  },
  {
    title: "GitHub Profile Viewer",
    description:
      "Search any GitHub username to explore their profile stats, bio, location and top starred repositories.",
    tech: ["Next.js 15", "Tailwind CSS", "GitHub API", "SSR"],
    github: "https://github.com/alisha1502/github-profile-viewer",
    live: null,
    emoji: "🐙",
    highlights: [
      "Server Side Rendering (SSR) for fresh data",
      "Parallel API fetching with Promise.all",
      "Dynamic SEO metadata per profile",
      "Error handling for invalid usernames",
    ],
  },
  {
    title: "Dev Blog",
    description:
      "A developer blog with MDX-powered posts, syntax highlighting, reading time and static generation.",
    tech: ["Next.js 15", "MDX", "Tailwind CSS", "SSG"],
    github: "https://github.com/alisha1502/dev-blog",
    live: null,
    emoji: "✍️",
    highlights: [
      "MDX for writing posts with React components",
      "gray-matter for frontmatter parsing",
      "Auto reading time calculation",
      "generateStaticParams for pre-built routes",
    ],
  },
  {
    title: "AI Study Assistant",
    description:
      "An AI-powered study assistant with real-time streaming responses, chat history, YouTube video recommendations and secure authentication.",
    tech: ["Next.js 15", "Groq AI", "Prisma", "PostgreSQL", "NextAuth"],
    github: "https://github.com/alisha1502/ai-study-assistant",
    live: "https://ai-study-assistant-woad.vercel.app/",
    emoji: "🤖",
    highlights: [
      "Real-time AI streaming responses with Groq",
      "JWT authentication with NextAuth.js v5",
      "PostgreSQL database with Prisma ORM",
      "YouTube API for related video suggestions",
      "Middleware for protected route handling",
      "Server Actions for form submissions",
    ],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Panjab University, Chandigarh",
    year: "2016 – 2019",
  },
  {
    degree: "Bachelor of Science (BSc)",
    school: "Post Graduate Govt College for Girls, Chandigarh",
    year: "2014 – 2016",
  },
];