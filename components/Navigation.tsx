"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { NAV_LINKS, SITE } from "@/lib/content";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { NavLink } from "@/components/ui/NavLink";
import { MobileMenu } from "@/components/MobileMenu";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

/**
 * Sticky, transparent navigation that gains a blurred backing only after the
 * page is scrolled. Desktop shows a minimal horizontal menu; mobile opens an
 * elegant slide-in panel.
 */
export function Navigation() {
  const { scrollY } = useScroll();
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
  });

  const goTop = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollTo(0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.2 }}
        className="fixed inset-x-0 top-0 z-40"
      >
        <div
          className={`transition-all duration-500 ease-out-expo ${
            scrolled
              ? "border-b border-ink-600/80 bg-ink/60 backdrop-blur-xl"
              : "border-b border-transparent bg-transparent"
          }`}
        >
          <nav
            aria-label="Primary"
            className="container-page flex items-center justify-between py-5"
          >
            {/* Logo / wordmark */}
            <a
              href="#top"
              onClick={goTop}
              className="text-sm font-medium tracking-tight text-chalk transition-opacity hover:opacity-70"
            >
              {SITE.name}
            </a>

            {/* Desktop menu */}
            <ul className="hidden items-center gap-9 text-sm md:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <NavLink href={link.href} label={link.label} />
                </li>
              ))}
            </ul>

            {/* Mobile trigger */}
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="flex h-8 w-8 flex-col items-end justify-center gap-1.5 md:hidden"
            >
              <span className="block h-px w-6 bg-chalk" />
              <span className="block h-px w-4 bg-chalk" />
            </button>
          </nav>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
