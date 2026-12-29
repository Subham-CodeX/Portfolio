import {
  motion as Motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";

export default function ScrollProgress() {
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(
    scrollYProgress,
    {
      stiffness: 150,
      damping: 30,
      restDelta: 0.001,
    }
  );

  return (
    <Motion.div
      className="portfolio-scroll-progress"

      style={{
        scaleX: reduceMotion
          ? scrollYProgress
          : smoothProgress,
      }}

      aria-hidden="true"
    />
  );
}
