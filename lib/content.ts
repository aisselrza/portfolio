import type { NavLink, Project, SocialLink } from "@/types";

/**
 * All copy and data lives here so content is trivial to replace.
 * Everything below is placeholder content — swap freely.
 */

export const SITE = {
  name: "Aysel Rzayeva",
  role: "Product Designer & UX Researcher",
  email: "hello@example.com",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Mentorship", href: "#mentorship" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  name: "Aysel Rzayeva",
  titleLines: ["Product Designer", "& UX Researcher"],
  stats: [
    { value: "6+", label: "Years Experience" },
    { value: "100+", label: "Clients Worldwide" },
  ],
  intro:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. I design calm, considered products where every decision earns its place — turning complexity into interfaces that feel effortless and quietly human.",
  cta: { label: "View Selected Work", href: "#work" },
} as const;

export const PROJECTS: Project[] = [
  {
    id: "aurora",
    index: "01",
    title: "Aurora Banking",
    company: "Northwind Financial",
    year: "2025",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Reimagined a legacy banking platform into a serene, focused daily companion — reducing task time and rebuilding customer trust through clarity.",
    tags: ["UI Design", "UX", "Research", "Mobile"],
    image: {
      src: "/images/project-01.jpg",
      width: 2000,
      height: 1500,
      alt: "Aurora Banking — abstract monochrome cover",
    },
  },
  {
    id: "monolith",
    index: "02",
    title: "Monolith Analytics",
    company: "Vantage Labs",
    year: "2024",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. A data platform that turns overwhelming dashboards into a quiet, legible narrative — letting teams read their business at a glance.",
    tags: ["Product", "UX", "Design System", "Web"],
    image: {
      src: "/images/project-02.jpg",
      width: 2000,
      height: 1500,
      alt: "Monolith Analytics — abstract monochrome cover",
    },
  },
  {
    id: "lumen",
    index: "03",
    title: "Lumen Health",
    company: "Cadence Care",
    year: "2024",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. A patient-first health companion designed around trust and calm — pairing rigorous research with a warm, unhurried interface.",
    tags: ["Research", "UI Design", "Accessibility", "Mobile"],
    image: {
      src: "/images/project-03.jpg",
      width: 2000,
      height: 1500,
      alt: "Lumen Health — abstract monochrome cover",
    },
  },
  {
    id: "atlas",
    index: "04",
    title: "Atlas Commerce",
    company: "Meridian Retail",
    year: "2023",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. An end-to-end commerce experience built on a modular design system — consistent, fast, and quietly confident at every step of the journey.",
    tags: ["Design System", "UI Design", "Web", "UX"],
    image: {
      src: "/images/project-04.jpg",
      width: 2000,
      height: 1500,
      alt: "Atlas Commerce — abstract monochrome cover",
    },
  },
  {
    id: "cadence",
    index: "05",
    title: "Cadence Studio",
    company: "Fieldnote",
    year: "2023",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. A creative workspace for writers and editors — an editorial tool that gets out of the way, letting the work itself take centre stage.",
    tags: ["Product", "UI Design", "Research", "Web"],
    image: {
      src: "/images/project-05.jpg",
      width: 2000,
      height: 1500,
      alt: "Cadence Studio — abstract monochrome cover",
    },
  },
];

export const ABOUT = {
  eyebrow: "About",
  heading:
    "I believe the best design is the kind you never notice — quiet, precise, and completely in service of the person using it.",
  body: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
  ],
} as const;

export const MENTORSHIP = {
  eyebrow: "Mentorship",
  heading: "Mentorship",
  body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. I mentor designers moving from good to genuinely great — through honest critique, portfolio work, and the craft habits that compound over a career.",
  points: [
    "Portfolio & case-study review",
    "Career direction & positioning",
    "Craft, critique & design process",
  ],
  cta: { label: "Book a Session", href: "#contact" },
} as const;

export const CONTACT = {
  eyebrow: "Contact",
  heading: ["Let's build", "something great."],
  body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Currently taking on select projects and mentorship for 2026. Tell me what you're working on.",
  email: "hello@example.com",
} as const;

export const SOCIALS: SocialLink[] = [
  { label: "Email", href: "mailto:hello@example.com", handle: "hello@example.com" },
  { label: "LinkedIn", href: "https://linkedin.com", handle: "/in/placeholder" },
  { label: "Behance", href: "https://behance.net", handle: "/placeholder" },
  { label: "Dribbble", href: "https://dribbble.com", handle: "/placeholder" },
];
