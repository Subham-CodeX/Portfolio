import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import {
  staggerContainerVariants,
} from "../../animations/variants";

export default function StaggerContainer({
  children,
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.div
      className={className}

      variants={
        reduceMotion
          ? undefined
          : staggerContainerVariants
      }

      initial={
        reduceMotion ? false : "hidden"
      }

      whileInView="visible"

      viewport={{
        once: true,
        amount: "some",
      }}
    >
      {children}
    </Motion.div>
  );
}