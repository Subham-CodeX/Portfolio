export const inquiryTypes = [
  {
    value: "Job Opportunity",
    label: "Job Opportunity",
  },
  {
    value: "Internship Opportunity",
    label: "Internship Opportunity",
  },
  {
    value: "Freelance Project",
    label: "Freelance Project",
  },
  {
    value: "Project Collaboration",
    label: "Project Collaboration",
  },
  {
    value: "Technical Discussion",
    label: "Technical Discussion",
  },
  {
    value: "General Inquiry",
    label: "General Inquiry",
  },
  {
    value: "Other",
    label: "Other",
  },
];

export const contactConfig = {
  title: "Get In Touch",

  subtitle:
    "Have an exciting project, internship opportunity or collaboration in mind? I'd love to hear from you.",

  availabilityDescription:
    "Open to meaningful professional connections, technical discussions and collaborative opportunities.",

  responseDescription:
    "I'll get back to you as soon as possible.",

  limits: {
    nameMin: 2,
    nameMax: 80,

    emailMax: 254,

    subjectMin: 5,
    subjectMax: 120,

    messageMin: 20,
    messageMax: 2000,

    cooldown: 30000,
  },
};

export const initialContactForm = {
  name: "",
  email: "",
  inquiryType: "General Inquiry",
  subject: "",
  message: "",
  website: "",
};
