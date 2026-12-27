import {
  GraduationCap,
  Briefcase,
} from "lucide-react";

import ResumeHeader from "../components/resume/ResumeHeader";
import CareerObjective from "../components/resume/CareerObjective";
import ResumeTimeline from "../components/resume/ResumeTimeline";
import ResumeSkills from "../components/resume/ResumeSkills";
import ContactCTA from "../components/about/ContactCTA";

import {
  education,
  developmentExperience,
} from "../data/resume";

export default function Resume() {
  return (
    <div className="resume-page">

      <ResumeHeader />

      <CareerObjective />

      <ResumeTimeline
        title="Education"
        icon={GraduationCap}
        items={education}
      />


      <ResumeTimeline
        title="Development Experience"
        icon={Briefcase}
        items={developmentExperience}
      />


      <ResumeSkills />

      <ContactCTA />

    </div>
  );
}
