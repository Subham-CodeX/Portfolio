import SectionTitle from "../common/SectionTitle";
import TechBadge from "../common/TechBadge";
import { technologyGroups } from "../../data/technologies";

export default function TechnologyStack() {
  return (
    <section className="section-spacing">

      <SectionTitle
        eyebrow="My Toolkit"
        title="Technology Stack"
        subtitle="Languages, frameworks, databases and development tools that I use to bring ideas to life."
        size="md"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        {technologyGroups.map((group) => {
          const Icon = group.icon;

          return (
            <article
              key={group.id}
              className="technology-group-card"
            >

              <div className="mb-5 flex items-center gap-3">

                <div className="icon-box">
                  <Icon size={21} strokeWidth={1.7} />
                </div>

                <h3 className="font-heading text-base font-semibold text-heading">
                  {group.title}
                </h3>

              </div>

              <div className="flex flex-wrap gap-2">

                {group.technologies.map((technology) => (
                  <TechBadge
                    key={technology.name}
                    icon={technology.icon}
                  >
                    {technology.name}
                  </TechBadge>
                ))}

              </div>

            </article>
          );
        })}

      </div>

    </section>
  );
}
