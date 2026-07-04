"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { revealUp, staggerContainer, viewportOnce } from "@/lib/motion";

type RevealProps = HTMLMotionProps<"div"> & {
  /** Render as a staggering container for nested <Reveal.Item /> children. */
  stagger?: number;
  delayChildren?: number;
};

/**
 * Scroll-reveal wrapper. On its own it fades + rises + un-blurs into view.
 * Pass `stagger` to orchestrate children that use the shared `revealUp` variant.
 */
export function Reveal({
  children,
  stagger,
  delayChildren,
  ...props
}: RevealProps) {
  const isContainer = typeof stagger === "number";

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={
        isContainer
          ? staggerContainer(stagger, delayChildren)
          : revealUp
      }
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** A single revealing item — use inside a `<Reveal stagger={...} />` container. */
export function RevealItem({ children, ...props }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={revealUp} {...props}>
      {children}
    </motion.div>
  );
}
