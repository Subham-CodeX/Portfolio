import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import {
  CalendarDays,
  Building2,
  ArrowUpRight,
  ExternalLink,
  Star,
} from "lucide-react";

import AchievementCover from "./AchievementCover";

import {
  getCategoryLabel,
  formatAchievementDate,
} from "../../data/achievements";

export default function AchievementCard({
  achievement,
  onView,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.article
      layout={!reduceMotion}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 14,
            }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.3,
      }}
      className="achievement-card"
    >


      <div className="achievement-media">

        <button
          type="button"
          onClick={() => onView(achievement)}
          className="achievement-cover-button"
          aria-label={`View ${achievement.title}`}
        >

          <AchievementCover
            achievement={achievement}
          />

        </button>

        {achievement.featured && (
          <span className="achievement-featured">

            <Star
              size={12}
              fill="currentColor"
            />

            Featured

          </span>
        )}

      </div>


      <div className="achievement-card-body">

        <span className="achievement-category">

          {getCategoryLabel(
            achievement.category
          )}

        </span>

        <h3 className="achievement-card-title">
          {achievement.title}
        </h3>

        <div className="achievement-card-info">

          <div>

            <Building2 size={15} />

            <span>{achievement.issuer}</span>

          </div>

          <div>

            <CalendarDays size={15} />

            <span>
              {formatAchievementDate(
                achievement.date
              )}
            </span>

          </div>

        </div>

        <p className="achievement-description">
          {achievement.description}
        </p>


        <div className="achievement-skills">

          {achievement.skills?.map((skill) => (
            <span
              key={skill}
              className="portfolio-tech-tag"
            >

              {skill}

            </span>
          ))}

        </div>


        <div className="achievement-card-footer">

          <button
            type="button"
            onClick={() => onView(achievement)}
            className="achievement-view-button"
          >

            View Details

            <ArrowUpRight size={17} />

          </button>

          {achievement.verificationUrl && (
            <a
              href={achievement.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-project-action"
              aria-label="Verify credential"
              title="Verify credential"
            >

              <ExternalLink size={17} />

            </a>
          )}

        </div>

      </div>

    </Motion.article>
  );
}
