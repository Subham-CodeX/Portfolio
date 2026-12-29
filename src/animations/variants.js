export const animationEase = [
  0.22, 1, 0.36, 1,
];

export const pageVariants = {
  initial: {
    opacity: 0,
    y: 12,
  },

  animate: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.28,
      ease: animationEase,
    },
  },

  exit: {
    opacity: 0,
    y: -6,

    transition: {
      duration: 0.15,
      ease: "easeIn",
    },
  },
};

export const revealVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.42,
      ease: animationEase,
    },
  },
};

export const staggerContainerVariants = {
  hidden: {},

  visible: {
    transition: {
      delayChildren: 0.04,
      staggerChildren: 0.07,
    },
  },
};


export const staggerItemVariants = {
  hidden: {
    opacity: 0,
    y: 14,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.35,
      ease: animationEase,
    },
  },
};


export const collapseVariants = {
  collapsed: {
    height: 0,
    opacity: 0,
  },

  expanded: {
    height: "auto",
    opacity: 1,

    transition: {
      duration: 0.25,
      ease: animationEase,
    },
  },
};


export const reducedMotionVariants = {
  hidden: {
    opacity: 1,
    y: 0,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0,
    },
  },
};
