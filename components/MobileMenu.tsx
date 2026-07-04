"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { NAV_LINKS, SITE } from "@/lib/content";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

const panel = {
  hidden: { x: "100%" },
  visible: { x: 0, transition: { duration: 0.6, ease: EASE_OUT_EXPO } },
  exit: { x: "100%", transition: { duration: 0.45, ease: EASE_OUT_EXPO } },
};

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT_EXPO } },
};

/** Elegant full-height slide-in menu for small screens. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { scrollTo } = useSmoothScroll();

  // Lock body scroll and close on Escape while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.documentElement.classList.add("lenis-stopped");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("lenis-stopped");
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const go = (href: string) => {
    onClose();
    // Wait for the panel to start closing before scrolling for a clean feel.
    window.setTimeout(() => scrollTo(href, { offset: -8 }), 260);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 md:hidden"
          initial="hidden"
          animate="visible"
          exit="exit"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          {/* Dim backdrop */}
          <motion.button
            aria-label="Close menu"
            className="absolute inset-0 h-full w-full bg-ink/70 backdrop-blur-sm"
            onClick={onClose}
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }}
          />

          {/* Panel */}
          <motion.nav
            variants={panel}
            className="absolute right-0 top-0 flex h-full w-[min(88vw,26rem)] flex-col justify-between border-l border-ink-600 bg-ink-900 px-8 py-8"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-eyebrow text-ash">
                Menu
              </span>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="text-2xl leading-none text-chalk transition-transform duration-300 hover:rotate-90"
              >
                ×
              </button>
            </div>

            <motion.ul variants={list} className="space-y-2">
              {NAV_LINKS.map((link) => (
                <motion.li key={link.href} variants={item}>
                  <button
                    onClick={() => go(link.href)}
                    className="w-full py-2 text-left text-4xl font-medium tracking-tightest text-chalk"
                  >
                    {link.label}
                  </button>
                </motion.li>
              ))}
            </motion.ul>

            <div className="text-sm text-ash">
              <p className="mb-1 text-chalk">{SITE.name}</p>
              <a href={`mailto:${SITE.email}`} className="hover:text-chalk">
                {SITE.email}
              </a>
            </div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
