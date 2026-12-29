import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiC,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiVite,
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiSqlite,
  SiMysql,
  SiPostgresql,
  SiCapacitor,
  SiAndroidstudio,
  SiFirebase,
  SiSocketdotio,
  SiPostman,
  SiVercel,
  SiRender,
} from "react-icons/si";

import {
  Monitor,
  Server,
  Database,
  Smartphone,
  Terminal,
  Wrench,
} from "lucide-react";

export const technologyGroups = [
  {
    id: "frontend",
    title: "Frontend",
    icon: Monitor,

    technologies: [
      { name: "React.js", icon: FaReact },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Vite", icon: SiVite },
    ],
  },

  {
    id: "backend",
    title: "Backend",
    icon: Server,

    technologies: [
      { name: "Node.js", icon: FaNodeJs },
      { name: "Express.js", icon: SiExpress },
      { name: "FastAPI", icon: SiFastapi },
      { name: "Socket.IO", icon: SiSocketdotio },
    ],
  },

  {
    id: "databases",
    title: "Databases",
    icon: Database,

    technologies: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "MySQL", icon: SiMysql },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "SQLite", icon: SiSqlite },

    ],
  },

  {
    id: "mobile",
    title: "Mobile Development",
    icon: Smartphone,

    technologies: [
      { name: "Capacitor", icon: SiCapacitor },
      { name: "Android Studio", icon: SiAndroidstudio },
      { name: "Firebase", icon: SiFirebase },
    ],
  },

  {
    id: "languages",
    title: "Programming Languages",
    icon: Terminal,

    technologies: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Python", icon: FaPython },
      { name: "Java", icon: FaJava },
      { name: "C", icon: SiC },
    ],
  },

  {
    id: "tools",
    title: "Tools & Deployment",
    icon: Wrench,

    technologies: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Postman", icon: SiPostman },
      { name: "Vercel", icon: SiVercel },
      { name: "Render", icon: SiRender },
    ],
  },
];


export const skillLevels = {
  primary: {
    label: "Primary Stack",
    description:
      "Technologies regularly used in application development.",
  },

  working: {
    label: "Working Knowledge",
    description:
      "Technologies used in practical development projects.",
  },

  learning: {
    label: "Currently Learning",
    description:
      "Technologies currently being explored and studied.",
  },
};

export const technologyLevels = {
  "React.js": "primary",
  "JavaScript": "primary",
  "HTML5": "primary",
  "CSS3": "primary",
  "Tailwind CSS": "primary",

  "Node.js": "working",
  "Express.js": "working",
  "MongoDB": "working",
  "SQLite": "working",
  "PostgreSQL": "Working",
  "Socket.IO": "working",

  "Python": "working",
  "FastAPI": "working",
  "Capacitor": "working",
  "Android Studio": "working",
  "Firebase": "working",

  "Git": "working",
  "GitHub": "working",
  "Vite": "working",
  "Postman": "working",
  "Vercel": "working",
  "Render": "working",

  "TypeScript": "learning",
  "Java": "learning",
  "MySQL": "learning",
  "C": "working",
  "PostgreSQL": "working",
};
