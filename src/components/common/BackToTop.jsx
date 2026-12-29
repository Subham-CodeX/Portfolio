import {
  useState,
} from "react";

import {
  ArrowUp,
} from "lucide-react";

import {
  AnimatePresence,
  motion as Motion,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";

import {
  useLocation,
} from "react-router-dom";

function BackToTopButton() {
  const [visible, setVisible] =
    useState(() => window.scrollY > 400);

  const reduceMotion = useReducedMotion();

  const { scrollY } = useScroll();

  useMotionValueEvent(
    scrollY,
    "change",
    (latest) => {
      setVisible(latest > 400);
    }
  );

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion
        ? "instant"
        : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <Motion.button
          type="button"

          className="portfolio-back-to-top"

          onClick={handleScrollToTop}

          aria-label="Back to top"

          title="Back to top"

          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 12,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          exit={{
            opacity: 0,
            y: reduceMotion ? 0 : 12,
          }}

          whileHover={
            reduceMotion
              ? undefined
              : { y: -3 }
          }

          whileTap={
            reduceMotion
              ? undefined
              : { scale: 0.95 }
          }

          transition={{
            duration: reduceMotion ? 0 : 0.2,
          }}
        >
          <ArrowUp
            size={22}
            strokeWidth={1.8}
          />
        </Motion.button>
      )}
    </AnimatePresence>
  );
}

export default function BackToTop() {
  const { pathname } = useLocation();

  return (
    <BackToTopButton key={pathname} />
  );
}
