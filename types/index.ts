/** Shared domain types for the portfolio. */

export type NavLink = {
  label: string;
  /** Hash of the target section id, e.g. "#work". */
  href: string;
};

export type Project = {
  id: string;
  /** Two-digit index shown in the UI, e.g. "01". */
  index: string;
  title: string;
  company: string;
  year: string;
  description: string;
  tags: string[];
  image: {
    src: string;
    /** Intrinsic dimensions — set to avoid layout shift. */
    width: number;
    height: number;
    alt: string;
  };
};

export type SocialLink = {
  label: string;
  href: string;
  /** Handle or address shown next to the label. */
  handle: string;
};
