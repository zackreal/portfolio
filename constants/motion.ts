// =============================================================
// MOTION CONSTANTS & ANIMATION VARIANTS
// Follows snappy, purposeful motion philosophy from design spec
// =============================================================

/** Custom cubic-bezier for snappy ease-out feel (Vercel/Linear style) */
export const EASING_SNAPPY = [0.16, 1, 0.3, 1] as const;

/** Standard ease-out for general transitions */
export const EASING_SMOOTH = [0.22, 1, 0.36, 1] as const;

// Duration guidelines (in seconds)
export const DURATION = {
  HOVER: 0.18,
  MICRO: 0.15,
  ENTRANCE: 0.5,
  MODAL: 0.3,
  PAGE: 0.5,
  DRAWER: 0.4,
} as const;

// Spring physics for bouncy elements (emoji popover, etc.)
export const SPRING_BOUNCE = {
  type: "spring" as const,
  stiffness: 300,
  damping: 20,
};

export const SPRING_STIFF = {
  type: "spring" as const,
  stiffness: 400,
  damping: 30,
};

// Reusable Framer Motion variants
export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.ENTRANCE, ease: EASING_SNAPPY },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION.MODAL },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: DURATION.MODAL, ease: EASING_SNAPPY },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    y: 10,
    transition: { duration: 0.2 },
  },
};

export const slideInRight = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: SPRING_STIFF,
  },
  exit: {
    x: "100%",
    transition: { duration: DURATION.DRAWER, ease: EASING_SNAPPY },
  },
};

export const popoverBounce = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: -45,
    transition: SPRING_BOUNCE,
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    y: 10,
    transition: { duration: 0.15 },
  },
};
