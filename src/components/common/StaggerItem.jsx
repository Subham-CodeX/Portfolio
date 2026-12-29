import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import {
  staggerItemVariants,
  reducedMotionVariants,
} from "../../animations/variants";

export default function StaggerItem({
  children,
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.div
      className={className}

      variants={
        reduceMotion
          ? reducedMotionVariants
          : staggerItemVariants
      }
    >
      {children}
    </Motion.div>
  );
}
