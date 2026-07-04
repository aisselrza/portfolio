import { type ReactNode } from "react";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  /** Accessible label for the region when there is no visible heading link. */
  ariaLabel?: string;
};

/** Semantic section wrapper with consistent vertical rhythm and gutters. */
export function Section({ id, children, className = "", ariaLabel }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`scroll-mt-24 py-section ${className}`}
    >
      {children}
    </section>
  );
}
