import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import {
  skillLevels,
  technologyLevels,
} from "../../data/technologies";

export default function SkillCategoryCard({ group }) {
  const reduceMotion = useReducedMotion();

  const CategoryIcon = group.icon;

  return (
    <Motion.article
      layout={!reduceMotion}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 10 }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.3,
      }}
      className="skill-category-card"
    >


      <div className="skill-category-header">

        <div className="icon-box shrink-0">

          <CategoryIcon
            size={24}
            strokeWidth={1.7}
          />

        </div>

        <div className="min-w-0">

          <h2 className="font-heading text-lg font-bold text-heading">
            {group.title}
          </h2>

          <p className="mt-1 text-xs text-muted">
            {group.technologies.length} Technologies
          </p>

        </div>

      </div>


      <div className="skill-technology-list">

        {group.technologies.map((technology) => {
          const TechnologyIcon = technology.icon;

          const levelKey =
            technologyLevels[technology.name];

          const level = skillLevels[levelKey];

          return (
            <div
              key={technology.name}
              className="skill-technology-row"
            >

              <div className="skill-technology-icon">

                <TechnologyIcon size={21} />

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="text-sm font-medium text-heading">
                  {technology.name}
                </h3>

                {level && (
                  <div
                    className={`skill-level skill-level-${levelKey}`}
                  >

                    <span className="skill-level-dot" />

                    {level.label}

                  </div>
                )}

              </div>

            </div>
          );
        })}

      </div>

    </Motion.article>
  );
}
