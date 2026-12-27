import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

export default function PageTransition({
  children,
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Motion.div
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
      exit={
        reduceMotion
          ? undefined
          : {
              opacity: 0,
              y: -8,
            }
      }
      transition={{
        duration: reduceMotion ? 0 : 0.35,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </Motion.div>
  );
}
