import SectionTitle from "../common/SectionTitle";

import { learningInterests } from "../../data/about";

export default function CurrentlyExploring() {
  return (
    <section className="section-spacing">

      <SectionTitle
        eyebrow="Continuous Learning"
        title="Currently Exploring"
        subtitle="Technology never stops evolving, and neither does my curiosity."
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
                  size={22}
                  strokeWidth={1.7}
                />

              </div>

              <div className="min-w-0">

                <h3 className="text-sm font-semibold text-heading sm:text-base">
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
