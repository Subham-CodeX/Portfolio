
import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import {
  pageVariants,
} from "../../animations/variants";

export default function PageTransition({
  children,
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div className={className}>
        {children}
      </div>
    );
  }

  return (
    <Motion.div
      className={`page-transition ${className}`}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </Motion.div>
  );
}
