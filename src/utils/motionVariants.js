export const easeCurve = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.08,
  margin: '0px 0px -40px 0px',
};

export const fadeUpVariants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: easeCurve,
    },
  }),
};

export const sectionRevealVariants = {
  hidden: {
    opacity: 0,
    y: 42,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.68,
      ease: easeCurve,
    },
  },
};

export const clipRevealVariants = {
  hidden: {
    opacity: 0,
    clipPath: 'inset(0 0 16% 0 round 16px)',
    y: 30,
  },
  visible: {
    opacity: 1,
    clipPath: 'inset(0 0 0% 0 round 16px)',
    y: 0,
    transition: {
      duration: 0.72,
      ease: easeCurve,
    },
  },
};

export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: (stagger = 0.12) => ({
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.12,
    },
  }),
};

export const staggerItemVariants = {
  hidden: {
    opacity: 0,
    y: 28,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: easeCurve,
    },
  },
};

export const projectCardVariants = {
  hidden: {
    opacity: 0,
    y: 44,
    scale: 0.93,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.62,
      ease: easeCurve,
    },
  },
};
