import SectionTitle from "../common/SectionTitle";
import { learningInterests } from "../../data/about";

export default function SkillLearning() {
  return (
    <section className="section-spacing">

      <SectionTitle
        eyebrow="Beyond My Current Stack"
        title="Learning & Exploration"
        subtitle="Continuously expanding my knowledge through research, experimentation and practical development."
        size="md"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        {learningInterests.map((interest) => {
          const Icon = interest.icon;

          return (
            <article
              key={interest.id}
              className="learning-interest-card"
            >

              <div className="icon-box shrink-0">

                <Icon
                  size={23}
                  strokeWidth={1.7}
                />

              </div>

              <div className="min-w-0">

                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-primary">
                  Exploring
                </p>

                <h3 className="text-base font-semibold text-heading">
                  {interest.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {interest.description}
                </p>

              </div>

            </article>
          );
        })}

      </div>

    </section>
  );
}
