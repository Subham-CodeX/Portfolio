import {
  motion as Motion,
  useReducedMotion,
} from "framer-motion";

import {
  animationEase,
} from "../../animations/variants";

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  distance = 20,
  duration = 0.42,
  direction = "up",
  once = true,
}) {
  const reduceMotion = useReducedMotion();

  const directions = {
    up: {
      x: 0,
      y: distance,
    },

    down: {
      x: 0,
      y: -distance,
    },

    left: {
      x: distance,
      y: 0,
    },

    right: {
      x: -distance,
      y: 0,
    },
  };

  const initialPosition =
    directions[direction] || directions.up;

  if (reduceMotion) {
    return (
      <div className={className}>
        {children}
      </div>
    );
  }

  return (
    <Motion.div
      className={className}

      initial={{
        opacity: 0,
        ...initialPosition,
      }}

      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}

      viewport={{
        once,
        amount: "some",
        margin: "0px 0px -25px 0px",
      }}

      transition={{
        duration,
        delay,
        ease: animationEase,
      }}
    >
      {children}
    </Motion.div>
  );
}
