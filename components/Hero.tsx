"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { HERO } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { ScrollIndicator } from "@/components/ScrollIndicator";

// Signature entrance: fade + rise + soft blur, orchestrated as a stagger.
const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.35 },
  },
};

const rise = {
  hidden: { opacity: 0, y: 34, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: EASE_OUT_EXPO },
  },
};

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  // Gentle parallax + fade of the hero as the user scrolls away from it.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <motion.div
        style={{ y, opacity }}
        className="container-page w-full pt-28"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          {/* Eyebrow */}
          <motion.p variants={rise} className="eyebrow mb-8">
            {HERO.name}
          </motion.p>

          {/* Display headline */}
          <h1 className="text-display font-medium text-balance text-chalk">
            {HERO.titleLines.map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span variants={rise} className="block">
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Stats */}
          <motion.div
            variants={rise}
            className="mt-12 flex flex-wrap gap-x-14 gap-y-6"
          >
            {HERO.stats.map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-3">
                <span className="text-3xl font-medium tracking-tight text-chalk sm:text-4xl">
                  {stat.value}
                </span>
                <span className="max-w-[8rem] text-sm leading-tight text-ash">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Intro copy */}
          <motion.p
            variants={rise}
            className="mt-12 max-w-reading text-pretty text-lg leading-relaxed text-ash"
          >
            {HERO.intro}
          </motion.p>

          {/* CTA */}
          <motion.div variants={rise} className="mt-12">
            <Button href={HERO.cta.href}>{HERO.cta.label}</Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue pinned to the bottom of the viewport */}
      <div className="absolute inset-x-0 bottom-10 flex justify-center">
        <ScrollIndicator />
      </div>
    </section>
  );
}
