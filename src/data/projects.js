export const projects = [
  {
    id: "taskflow",
    slug: "taskflow",

    title: "TaskFlow",

    category: "Mobile App",
    categoryId: "mobile",

    tagline: "Productivity meets real-time communication.",

    description:
      "An offline-first Android productivity application combining task management, notes, templates and real-time messaging.",

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "SQLite",
      "Capacitor",
      "Socket.IO",
      "Firebase",
      "WorkManager",
    ],

    image: "/images/projects/taskflow/cover.webp",

    accent: "#A78BFA",
    initials: "TF",

    featured: true,

    status: "In Development",

    platform: "Android & Web",

    liveUrl: "https://todo-app-xi-five-57.vercel.app",

    githubUrl: "https://github.com/Subham-CodeX/TaskFlow.git",

    downloadUrl: "https://todo-app-xi-five-57.vercel.app",
  },

  {
    id: "rebuzzar",
    slug: "rebuzzar",

    title: "RebuZZar",

    category: "Web Development",
    categoryId: "web",

    tagline: "Connecting students through a campus marketplace.",

    description:
      "A university-focused marketplace that enables students to discover, list and book products within their campus community.",

    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Google OAuth",
      "Brevo",
    ],

    image: "/images/projects/rebuzzar/cover.webp",

    accent: "#34D399",
    initials: "RB",

    featured: true,

    status: "Developed",

    platform: "Web Application",

    liveUrl: "https://rebuzzar-frontend.onrender.com",

    githubUrl: "https://github.com/Subham-CodeX/RebuZZaR-Front.git",

    downloadUrl: "",
  },

  {
    id: "xerxes",
    slug: "xerxes",

    title: "XERXES",

    category: "Blockchain & Web3",
    categoryId: "blockchain",

    tagline: "Building trust through decentralized escrow.",

    description:
      "A blockchain-powered freelancer escrow and milestone payment platform being developed using the Stellar ecosystem.",

    technologies: [
      "React.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Stellar",
      "Soroban",
      "Rust",
    ],

    image: "/images/projects/xerxes/cover.webp",

    accent: "#60A5FA",
    initials: "XE",

    featured: true,

    status: "In Development",

    platform: "Web3 Application",

    liveUrl: "",

    githubUrl: "https://github.com/Subham-CodeX/XerXes.git",

    downloadUrl: "",
  },

  {
    id: "karmatrack",
    slug: "karmatrack",

    title: "KarmaTrack",

    category: "Artificial Intelligence",
    categoryId: "ai",

    tagline: "Ancient wisdom meets modern intelligence.",

    description:
      "An AI-powered conversational mentor inspired by the Bhagavad Gita, combining emotional analysis, conversation memory and personalized guidance.",

    technologies: [
      "React.js",
      "Python",
      "FastAPI",
      "MongoDB",
      "Gemini API",
      "LLM Integration",
    ],

    image: "/images/projects/karmatrack/cover.webp",

    accent: "#FB923C",
    initials: "KT",

    featured: true,

    status: "Prototype",

    platform: "AI Web Application",

    liveUrl: "",

    githubUrl: "https://github.com/Subham-CodeX/Saarthi.git",

    downloadUrl: "",
  },

  {
    id: "Email-Sanitizer",
    slug: "Email-Sanitizer",

    title: "Email-Sanitizer",

    category: "Cybersecurity",
    categoryId: "cybersecurity",

    tagline: "Intelligent email threat detection.",

    description:
      "An email security and forensic intelligence platform designed to analyze suspicious emails, authentication records, links and potential threats.",

    technologies: [
      "React.js",
      "Python",
      "FastAPI",
      "NLP",
      "DNS Analysis",
      "SPF",
      "DKIM",
      "DMARC",
    ],

    image: "/images/projects/phishingtrack/cover.webp",

    accent: "#F87171",
    initials: "PT",

    featured: false,

    status: "Prototype",

    platform: "Security Web Application",

    liveUrl: "",

    githubUrl: "https://github.com/Subham-CodeX/Email-Sanitizer.git",

    downloadUrl: "",
  },

  {
    id: "oporajita",
    slug: "oporajita",

    title: "Oporajita",

    category: "Web Development",
    categoryId: "web",

    tagline: "A digital space for Bengali music lovers.",

    description:
      "A Bengali music web experience featuring YouTube-powered music playback, real-time listener presence and administrative song management.",

    technologies: [
      "React.js",
      "Node.js",
      "Socket.IO",
      "YouTube API",
      "CSS",
    ],

    image: "/images/projects/oporajita/cover.webp",

    accent: "#F472B6",
    initials: "OP",

    featured: false,

    status: "Developed",

    platform: "Web Application",

    liveUrl: "",

    githubUrl: "https://github.com/Subham-CodeX/Oporajita.git",

    downloadUrl: "",
  },
];


export const projectCategories = [
  {
    id: "all",
    label: "All Projects",
  },
  {
    id: "web",
    label: "Web Development",
  },
  {
    id: "mobile",
    label: "Mobile Apps",
  },
  {
    id: "ai",
    label: "AI & ML",
  },
  {
    id: "blockchain",
    label: "Blockchain",
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity",
  },
];

export const getProjectBySlug = (slug) => {
  return projects.find(
    (project) => project.slug === slug
  );
};

export const getFeaturedProjects = () => {
  return projects.filter(
    (project) => project.featured
  );
};
