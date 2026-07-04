"use client";

import { motion } from "framer-motion";

/** A subtle, continuously animated cue that there is more below the fold. */
export function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.6, duration: 1 }}
      className="flex flex-col items-center gap-3"
      aria-hidden
    >
      <span className="font-mono text-[10px] uppercase tracking-eyebrow text-smoke">
        Scroll
      </span>
      <span className="relative flex h-10 w-px overflow-hidden bg-ink-600">
        <motion.span
          className="absolute inset-x-0 top-0 h-1/2 bg-chalk"
          animate={{ y: ["-100%", "200%"] }}
          transition={{
            duration: 1.8,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 0.2,
          }}
        />
      </span>
    </motion.div>
  );
}
