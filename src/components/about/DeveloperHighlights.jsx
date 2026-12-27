import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import { developerHighlights } from "../../data/about";

export default function DeveloperHighlights() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Developer highlights"
      className="mt-7 grid grid-cols-2 gap-3 xl:grid-cols-4"
    >

      {developerHighlights.map((item) => {
        const Icon = item.icon;

        return (
          <Motion.div
            key={item.id}
            whileHover={
              reduceMotion ? undefined : { y: -4 }
            }
            className="developer-highlight-card"
          >

            <Icon
              size={24}
              strokeWidth={1.6}
              className="mb-3 text-primary"
            />

            <h3 className="font-heading text-lg font-bold text-heading">
              {item.title}
            </h3>

            <p className="mt-1 text-xs text-muted">
              {item.subtitle}
            </p>

          </Motion.div>
        );
      })}

    </section>
  );
}
