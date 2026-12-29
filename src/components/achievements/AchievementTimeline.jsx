import {
  Award,
  Trophy,
  GraduationCap,
  BookOpen,
  Medal,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";

import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import {
  getCategoryLabel,
  formatAchievementDate,
} from "../../data/achievements";

const categoryIcons = {
  certification: Award,
  hackathon: Trophy,
  academic: GraduationCap,
  workshop: BookOpen,
  award: Medal,
};

export default function AchievementTimeline({
  achievements = [],
  onView,
}) {
  const reduceMotion = useReducedMotion();

  const sortedAchievements = [
    ...achievements,
  ].sort((a, b) =>
    (b.date || "").localeCompare(a.date || "")
  );

  const groupedAchievements =
    sortedAchievements.reduce(
      (groups, achievement) => {
        const year = achievement.date
          ? achievement.date.slice(0, 4)
          : "Undated";

        if (!groups[year]) {
          groups[year] = [];
        }

        groups[year].push(achievement);

        return groups;
      },
      {}
    );

  const years = Object.keys(
    groupedAchievements
  ).sort((a, b) => {
    if (a === "Undated") return 1;
    if (b === "Undated") return -1;

    return Number(b) - Number(a);
  });

  return (
    <div className="achievement-timeline">

      {years.map((year) => (
        <section
          key={year}
          className="achievement-timeline-group"
        >

          <div className="achievement-timeline-year">

            {year}

          </div>

          {groupedAchievements[year].map(
            (achievement, index) => {
              const Icon =
                categoryIcons[
                  achievement.category
                ] || Award;

              return (
                <Motion.article
                  key={achievement.id}
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          x: -12,
                        }
                  }
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    duration: reduceMotion
                      ? 0
                      : 0.3,
                    delay: reduceMotion
                      ? 0
                      : Math.min(
                          index * 0.06,
                          0.3
                        ),
                  }}
                  className="achievement-timeline-item"
                >

                  <div className="achievement-timeline-marker">

                    <Icon size={20} />

                  </div>

                  <div className="achievement-timeline-card">

                    <div className="achievement-timeline-meta">

                      <span className="achievement-category">

                        {getCategoryLabel(
                          achievement.category
                        )}

                      </span>

                      <span className="achievement-timeline-date">

                        <CalendarDays size={14} />

                        {formatAchievementDate(
                          achievement.date
                        )}

                      </span>

                    </div>

                    <h3>
                      {achievement.title}
                    </h3>

                    <p className="achievement-timeline-issuer">
                      {achievement.issuer}
                    </p>

                    <p className="achievement-description">
                      {achievement.description}
                    </p>

                    <div className="achievement-skills">

                      {achievement.skills?.map(
                        (skill) => (
                          <span
                            key={skill}
                            className="portfolio-tech-tag"
                          >

                            {skill}

                          </span>
                        )
                      )}

                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onView(achievement)
                      }
                      className="achievement-view-button mt-5"
                    >

                      View Details

                      <ArrowUpRight size={16} />

                    </button>

                  </div>

                </Motion.article>
              );
            }
          )}

        </section>
      ))}

    </div>
  );
}
