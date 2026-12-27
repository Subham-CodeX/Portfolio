import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import { ArrowUpRight } from "lucide-react";

export default function ServiceCard({
  title,
  description,
  icon: Icon,
  index = 0,
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.article
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 18,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.35,
        delay: reduceMotion
          ? 0
          : Math.min(index * 0.08, 0.32),
      }}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -4 }
      }
      className="
        surface-card
        group
        relative
        h-full
        overflow-hidden
        p-5
        sm:p-6
      "
    >
        
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-10
          -top-10
          h-32
          w-32
          rounded-full
          bg-primary/0
          blur-3xl
          transition-colors
          duration-500
          group-hover:bg-primary/10
        "
      />

      <ArrowUpRight
        aria-hidden="true"
        size={19}
        className="
          absolute
          right-5
          top-5
          text-muted/30
          transition-colors
          duration-300
          group-hover:text-primary
        "
      />

      <div className="icon-box relative mb-5">
        {Icon && (
          <Icon size={25} strokeWidth={1.7} />
        )}
      </div>

      <h3 className="relative mb-2 font-heading text-lg font-semibold text-heading">
        {title}
      </h3>

      <p className="relative text-sm leading-relaxed text-muted">
        {description}
      </p>
    </Motion.article>
  );
}
