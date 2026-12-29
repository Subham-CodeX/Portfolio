export const achievementCategories = [
  {
    id: "all",
    label: "All Achievements",
  },
  {
    id: "certification",
    label: "Certifications",
  },
  {
    id: "hackathon",
    label: "Hackathons",
  },
  {
    id: "academic",
    label: "Academic",
  },
  {
    id: "workshop",
    label: "Workshops",
  },
  {
    id: "award",
    label: "Awards",
  },
];


export const achievements = [
  {
    id: "certificate-001",

    title: "Full Stack Web Development",

    category: "certification",

    issuer: "Certificate Issuer",

    date: "",

    description:
      "Professional learning in full-stack web development, frontend technologies and backend application development.",

    skills: [
      "React.js",
      "Node.js",
      "JavaScript",
    ],

    image: "",

    certificateUrl: "",

    credentialId: "",

    verificationUrl: "",

    featured: true,

    published: false,
  },

  {
    id: "certificate-002",

    title: "Python Programming",

    category: "certification",

    issuer: "Certificate Issuer",

    date: "",

    description:
      "Learning Python programming fundamentals, problem-solving and practical software development.",

    skills: [
      "Python",
      "Programming",
      "Problem Solving",
    ],

    image: "",

    certificateUrl: "",

    credentialId: "",

    verificationUrl: "",

    featured: false,

    published: false,
  },

  {
    id: "hackathon-001",

    title: "Blockchain Hackathon",

    category: "hackathon",

    issuer: "Event Organizer",

    date: "",

    description:
      "A technical hackathon focused on blockchain development and innovative software solutions.",

    skills: [
      "Blockchain",
      "Web3",
      "Teamwork",
    ],

    image: "",

    certificateUrl: "",

    credentialId: "",

    verificationUrl: "",

    featured: true,

    published: false,
  },

  {
    id: "academic-001",

    title: "Academic Achievement",

    category: "academic",

    issuer: "University",

    date: "",

    description:
      "An academic accomplishment during the Computer Science and Engineering learning journey.",

    skills: [
      "Computer Science",
      "Academics",
    ],

    image: "",

    certificateUrl: "",

    credentialId: "",

    verificationUrl: "",

    featured: false,

    published: false,
  },

  {
    id: "workshop-001",

    title: "AI & Machine Learning Workshop",

    category: "workshop",

    issuer: "Workshop Organizer",

    date: "",

    description:
      "A technical learning experience focused on artificial intelligence and machine learning concepts.",

    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Python",
    ],

    image: "",

    certificateUrl: "",

    credentialId: "",

    verificationUrl: "",

    featured: false,

    published: false,
  },

  {
    id: "award-001",

    title: "Technical Excellence Award",

    category: "award",

    issuer: "Award Organizer",

    date: "",

    description:
      "Recognition for technical contribution and professional development.",

    skills: [
      "Innovation",
      "Leadership",
    ],

    image: "",

    certificateUrl: "",

    credentialId: "",

    verificationUrl: "",

    featured: true,

    published: false,
  },
];


export const getCategoryLabel = (category) => {
  return (
    achievementCategories.find(
      (item) => item.id === category
    )?.label || "Achievement"
  );
};


export const getPublishedAchievements = () => {
  return achievements
    .filter((item) => item.published)
    .sort((a, b) =>
      (b.date || "").localeCompare(a.date || "")
    );
};


export const formatAchievementDate = (date) => {
  if (!date) {
    return "Date not specified";
  }

  const parsedDate = new Date(
    `${date}T00:00:00`
  );

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date not specified";
  }

  return new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  }).format(parsedDate);
};
