"use client";

import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

type NavLinkProps = {
  href: string;
  label: string;
  onNavigate?: () => void;
  className?: string;
};

/**
 * An in-page link with a smooth left-to-right underline reveal on hover/focus.
 * Clicking glides to the target section through Lenis.
 */
export function NavLink({ href, label, onNavigate, className = "" }: NavLinkProps) {
  const { scrollTo } = useSmoothScroll();

  const handleClick = (e: React.MouseEvent) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    scrollTo(href, { offset: -8 });
    onNavigate?.();
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      data-cursor={undefined}
      className={`group relative inline-block text-chalk/80 transition-colors duration-300 hover:text-chalk ${className}`}
    >
      {label}
      <span
        aria-hidden
        className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
    </a>
  );
}
