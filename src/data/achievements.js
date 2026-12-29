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

    title: "Yuva Utsav – Science Mela (3rd Position)",

    category: "award",

    issuer: "Nehru Yuva Kendra, Barasat & Brainware University NSS Unit",

    date: "2024-11-30",

    description:
      "Secured 3rd position in the Science Mela group competition at Yuva Utsav 2024 for developing Project DCA (Dynamic Cognitive Authentication), an innovative cybersecurity framework designed to enhance user authentication through cognitive and behavioral analysis. The project integrates machine learning and real-time anomaly detection to provide adaptive protection against evolving cyber threats. Its key features include Cognitive Signature Mapping, Behavioral Drift Detection, Predictive Behavior Simulation, and Decoy Tasks for Intruder Detection. The competition was organized by Nehru Yuva Kendra, Barasat, in collaboration with the Brainware University NSS Unit.",

    skills: [
      "Cybersecurity",
      "Machine Learning",
      "Behavioral Analysis",
      "Cognitive Authentication",
      "Anomaly Detection",
      "Research & Innovation",
      "Problem Solving",
      "Teamwork",
    ],

    image: "/images/certificates/yuva-utsab.webp",

    certificateUrl: "/images/certificates/yuva-utsab.webp",

    credentialId: "",

    verificationUrl: "",

    featured: true,

    published: true,
  },


  {
    id: "academic-002",

    title: "Class Representative – Leadership & Excellence",

    category: "academic",

    issuer: "Brainware University",

    date: "2024-08-01",

    description:
      "Received a Certificate of Appreciation from Brainware University for successfully serving as the Class Representative of the B.Tech Computer Science & Engineering batch during the Odd Semester of the academic year 2025–2026. With three years of experience as a Class Representative, I have developed strong leadership, communication, team coordination and decision-making abilities. My responsibilities include representing students, coordinating academic activities, leading class sessions, facilitating communication between students and faculty, and promoting a collaborative learning environment.",

    skills: [
      "Leadership",
      "Team Management",
      "Effective Communication",
      "Student Representation",
      "Decision Making",
      "Conflict Resolution",
      "Academic Coordination",
      "Responsibility",
      "Time Management",
      "Interpersonal Skills",
    ],

    image: "/images/certificates/cr.webp",

    certificateUrl: "/images/certificates/cr.webp",

    credentialId: "",

    verificationUrl: "",

    featured: true,

    published: true,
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
