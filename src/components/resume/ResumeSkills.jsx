import {
  CheckCircle2,
  Code2,
  Users,
  ArrowUpRight,
} from "lucide-react";

import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";

import {
  coreCompetencies,
  professionalSkills,
} from "../../data/resume";

export default function ResumeSkills() {
  const groups = [
    {
      id: "technical",
      title: "Core Competencies",
      icon: Code2,
      items: coreCompetencies,
    },

    {
      id: "professional",
      title: "Professional Skills",
      icon: Users,
      items: professionalSkills,
    },
  ];

  return (
    <section className="section-spacing">

      <SectionTitle
        eyebrow="My Capabilities"
        title="Skills & Competencies"
        size="md"
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">

        {groups.map((group) => {
          const Icon = group.icon;

          return (
            <article
              key={group.id}
              className="resume-skill-card"
            >

              <div className="mb-5 flex items-center gap-3">

                <div className="icon-box">

                  <Icon
                    size={22}
                    strokeWidth={1.7}
                  />

                </div>

                <h3 className="font-heading text-lg font-semibold text-heading">
                  {group.title}
                </h3>

              </div>

              <ul className="space-y-3">

                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-start gap-3"
                  >

                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-primary"
                    />

                    <span className="text-sm leading-relaxed text-muted">
                      {skill}
                    </span>

                  </li>
                ))}

              </ul>

            </article>
          );
        })}

      </div>

      <div className="mt-6 flex justify-center">

        <Button
          to="/skills"
          variant="outline"
          icon={ArrowUpRight}
          iconPosition="right"
        >
          Explore Technical Skills
        </Button>

      </div>

    </section>
  );
}
