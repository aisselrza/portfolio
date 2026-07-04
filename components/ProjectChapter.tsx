"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import type { Project } from "@/types";
import { useMediaQuery } from "@/hooks/useMediaQuery";

type ProjectChapterProps = {
  project: Project;
  /** 1-based position, used only for subtle staggering of tags. */
  position: number;
};

/**
 * A single project told as a scroll "chapter":
 *   1. opens as a near-full-screen cover image (with parallax),
 *   2. scales down as you scroll,
 *   3. resolves into a split layout — image left, details right.
 *
 * The whole sequence is driven by scroll progress over a tall sticky section,
 * using only transform/opacity for a smooth 60fps result. When the user
 * prefers reduced motion we render the settled split layout with no scaling.
 */
export function ProjectChapter({ project }: ProjectChapterProps) {
  const ref = useRef<HTMLElement>(null);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Cover → split choreography. Ranges are shared; outputs differ per device.
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5],
    isDesktop ? [1.5, 1] : [1.12, 1],
  );
  const nudgeX = useTransform(
    scrollYProgress,
    [0, 0.5],
    isDesktop ? ["9vw", "0vw"] : ["0vw", "0vw"],
  );
  const parallaxY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  const coverTitleOpacity = useTransform(scrollYProgress, [0.26, 0.44], [1, 0]);
  const detailsOpacity = useTransform(scrollYProgress, [0.42, 0.64], [0, 1]);
  const detailsY = useTransform(scrollYProgress, [0.42, 0.64], [36, 0]);

  const still = prefersReduced;

  return (
    <section
      ref={ref}
      aria-labelledby={`project-${project.id}-title`}
      className="relative h-[220vh] md:h-[250vh]"
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="container-page flex w-full flex-col items-center gap-8 md:flex-row md:gap-16">
          {/* ---------- Visual ---------- */}
          <motion.figure
            data-cursor="View"
            style={
              still ? undefined : { scale, x: nudgeX as MotionValue<string> }
            }
            className="group relative aspect-[3/2] w-full origin-center overflow-hidden rounded-sm bg-ink-800 md:w-[54%]"
          >
            {/* Parallax layer — scaled a touch so edges never reveal. */}
            <motion.div
              style={still ? undefined : { y: parallaxY }}
              className="absolute inset-0 scale-110"
            >
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                priority={false}
                sizes="(max-width: 768px) 100vw, 54vw"
                className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
              />
            </motion.div>

            {/* Quiet vignette for depth + text legibility. */}
            <div className="pointer-events-none absolute inset-0 cover-vignette" />

            {/* Cover title overlay — fades out as the split resolves. */}
            <motion.figcaption
              style={still ? { opacity: 0 } : { opacity: coverTitleOpacity }}
              className="pointer-events-none absolute inset-0 flex flex-col justify-end p-6 sm:p-10"
            >
              <span className="font-mono text-xs uppercase tracking-eyebrow text-chalk/70">
                {project.index} — {project.year}
              </span>
              <span className="mt-2 text-display-sm font-medium tracking-tightest text-chalk">
                {project.title}
              </span>
            </motion.figcaption>
          </motion.figure>

          {/* ---------- Details ---------- */}
          <motion.div
            style={still ? undefined : { opacity: detailsOpacity, y: detailsY }}
            className="w-full md:w-[46%]"
          >
            <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-eyebrow text-ash">
              <span className="text-accent">{project.index}</span>
              <span className="h-px w-8 bg-ink-600" />
              <span>{project.year}</span>
            </div>

            <h3
              id={`project-${project.id}-title`}
              className="mt-6 text-4xl font-medium tracking-tightest text-chalk sm:text-5xl"
            >
              {project.title}
            </h3>
            <p className="mt-2 text-lg text-ash">{project.company}</p>

            <p className="mt-6 max-w-reading text-pretty leading-relaxed text-ash">
              {project.description}
            </p>

            <ul className="mt-8 flex flex-wrap gap-2.5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-ink-600 px-3.5 py-1.5 text-xs text-chalk/80"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
