"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  /** Filled accent-adjacent style vs. quiet outline. */
  variant?: "solid" | "ghost";
  className?: string;
};

/**
 * A calm call-to-action. In-page hash links route through Lenis for a smooth
 * glide; everything else is a normal anchor. Hover is a soft scale only.
 */
export function Button({
  href,
  children,
  variant = "solid",
  className = "",
}: ButtonProps) {
  const { scrollTo } = useSmoothScroll();
  const isHash = href.startsWith("#");

  const base =
    "group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium transition-colors duration-500 ease-out-expo";
  const styles =
    variant === "solid"
      ? "bg-chalk text-ink hover:bg-white"
      : "border border-ink-600 text-chalk hover:border-chalk";

  const handleClick = (e: React.MouseEvent) => {
    if (!isHash) return;
    e.preventDefault();
    scrollTo(href, { offset: -8 });
  };

  return (
    <motion.a
      href={href}
      onClick={handleClick}
      data-cursor={undefined}
      className={`${base} ${styles} ${className}`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
    >
      {children}
      <span
        aria-hidden
        className="inline-block translate-x-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
      >
        →
      </span>
    </motion.a>
  );
}
