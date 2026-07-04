"use client";

import Lenis from "lenis";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

type ScrollTarget = string | number | HTMLElement;

type SmoothScrollContextValue = {
  /** Scroll to an element, selector, or offset. No-op until Lenis is ready. */
  scrollTo: (target: ScrollTarget, options?: { offset?: number }) => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

/** Access the Lenis-powered scroll controller (e.g. for nav links). */
export const useSmoothScroll = () => useContext(SmoothScrollContext);

/**
 * Wraps the app in a Lenis smooth-scroll instance driven by rAF.
 * Falls back to native scrolling when the user prefers reduced motion.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      setReady(true);
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    });

    lenisRef.current = lenis;
    setReady(true);

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo: SmoothScrollContextValue["scrollTo"] = (target, options) => {
    const offset = options?.offset ?? 0;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset,
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      return;
    }

    // Reduced-motion / not-yet-ready fallback: native, instant-ish scroll.
    const el =
      typeof target === "string" ? document.querySelector(target) : null;
    if (el instanceof HTMLElement) {
      window.scrollTo({ top: el.offsetTop + offset, behavior: "auto" });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target + offset, behavior: "auto" });
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
      {/* `ready` gate avoids referencing Lenis before mount in consumers. */}
      {!ready ? null : null}
    </SmoothScrollContext.Provider>
  );
}
