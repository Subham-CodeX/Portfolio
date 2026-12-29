import {
  GraduationCap,
  Briefcase,
} from "lucide-react";

import ResumeHeader from "../components/resume/ResumeHeader";
import CareerObjective from "../components/resume/CareerObjective";
import ResumeTimeline from "../components/resume/ResumeTimeline";
import ResumeSkills from "../components/resume/ResumeSkills";
import ContactCTA from "../components/about/ContactCTA";

import ScrollReveal from "../components/common/ScrollReveal";

import {
  education,
  developmentExperience,
} from "../data/resume";

export default function Resume() {
  return (
    <div className="resume-page">

      <ScrollReveal>
        <ResumeHeader />
      </ScrollReveal>


      <ScrollReveal>
        <CareerObjective />
      </ScrollReveal>


      <ScrollReveal>
        <ResumeTimeline
          title="Education"
          icon={GraduationCap}
          items={education}
        />
      </ScrollReveal>


      <ScrollReveal>
        <ResumeTimeline
          title="Development Experience"
          icon={Briefcase}
          items={developmentExperience}
        />
      </ScrollReveal>


      <ScrollReveal>
        <ResumeSkills />
      </ScrollReveal>


      <ScrollReveal>
        <ContactCTA />
      </ScrollReveal>

    </div>
  );
}