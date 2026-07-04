"use client";

import { SITE } from "@/lib/content";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

/** Minimal footer with a quiet back-to-top affordance. */
export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-600">
      <div className="container-page flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
        <p className="text-sm text-ash">
          © {year} {SITE.name}
        </p>

        <p className="text-sm text-smoke">
          Designed &amp; built with intention.
        </p>

        <button
          onClick={() => scrollTo(0)}
          className="group flex items-center gap-2 text-sm text-ash transition-colors hover:text-chalk"
        >
          Back to top
          <span
            aria-hidden
            className="inline-block transition-transform duration-500 ease-out-expo group-hover:-translate-y-1"
          >
            ↑
          </span>
        </button>
      </div>
    </footer>
  );
}
