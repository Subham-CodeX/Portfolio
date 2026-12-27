import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import { CalendarDays } from "lucide-react";

export default function ResumeTimeline({
  title,
  icon: Icon,
  items = [],
}) {
  const reduceMotion = useReducedMotion();

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="section-spacing">

      <div className="resume-section-heading">

        <div className="icon-box shrink-0">

          <Icon
            size={24}
            strokeWidth={1.7}
          />

        </div>

        <h2 className="font-heading text-2xl font-bold text-heading">
          {title}
        </h2>

      </div>


      <ol className="resume-timeline">

        {items.map((item, index) => (
          <Motion.li
            key={item.id}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 12 }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: reduceMotion ? 0 : 0.35,
              delay: reduceMotion
                ? 0
                : Math.min(index * 0.08, 0.3),
            }}
            className="resume-timeline-item"
          >

            <span
              className="resume-timeline-dot"
              aria-hidden="true"
            />

            <article className="resume-timeline-card">


              <h3 className="font-heading text-lg font-bold text-heading sm:text-xl">
                {item.title}
              </h3>


              <p className="mt-2 text-sm font-medium text-primary">
                {item.organization}
              </p>


              {item.specialization && (
                <p className="mt-1 text-sm text-muted">
                  {item.specialization}
                </p>
              )}


              {item.duration && (
                <div className="resume-duration">

                  <CalendarDays size={14} />

                  <span>{item.duration}</span>

                </div>
              )}


              {item.description && (
                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {item.description}
                </p>
              )}


              {item.highlights?.length > 0 && (
                <ul className="resume-highlights">

                  {item.highlights.map((highlight) => (
                    <li key={highlight}>
                      {highlight}
                    </li>
                  ))}

                </ul>
              )}


              {item.technologies?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">

                  {item.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="project-tech-tag"
                    >
                      {technology}
                    </span>
                  ))}

                </div>
              )}

            </article>

          </Motion.li>
        ))}

      </ol>

    </section>
  );
}
