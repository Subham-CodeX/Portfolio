import {
  UserRound,
  FileText,
  FolderCode,
  Code2,
  Award,
  Mail,
} from "lucide-react";

export const navigation = [
  {
    id: "about",
    label: "About",
    path: "/",
    icon: UserRound,
  },

  {
    id: "resume",
    label: "Resume",
    path: "/resume",
    icon: FileText,
  },

  {
    id: "projects",
    label: "Projects",
    path: "/projects",
    icon: FolderCode,
  },

  {
    id: "skills",
    label: "Skills",
    path: "/skills",
    icon: Code2,
  },

  {
    id: "achievements",
    label: "Achievements",
    mobileLabel: "Awards",
    path: "/achievements",
    icon: Award,
  },

  {
    id: "contact",
    label: "Contact",
    path: "/contact",
    icon: Mail,
  },
];
