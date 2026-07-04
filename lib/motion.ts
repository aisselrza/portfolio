import type { Variants, Transition } from "framer-motion";

/**
 * Shared motion language. Every animation on the site pulls from these tokens
 * so easing and timing feel like one considered system.
 */

/** Apple-like "out expo" curve — decisive start, gentle settle. */
export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const DURATION = {
  fast: 0.4,
  base: 0.8,
  slow: 1.2,
} as const;

export const baseTransition: Transition = {
  duration: DURATION.base,
  ease: EASE_OUT_EXPO,
};

/** Fade + rise + soft blur reveal — the site's signature entrance. */
export const revealUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: baseTransition,
  },
};

/** Container that staggers its children's reveals. */
export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** A quieter fade for images and large blocks. */
export const fadeIn: Variants = {
  hidden: { opacity: 0, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: DURATION.slow, ease: EASE_OUT_EXPO },
  },
};

/** Shared viewport config for scroll-reveals — reveal once, a little early. */
export const viewportOnce = { once: true, margin: "0px 0px -12% 0px" } as const;
