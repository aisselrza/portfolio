"use client";

import { motion } from "framer-motion";
import { CONTACT, SOCIALS } from "@/lib/content";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { EASE_OUT_EXPO } from "@/lib/motion";

/** Closing call — large typographic statement plus contact channels. */
export function Contact() {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="scroll-mt-24 py-section"
    >
      <div className="container-page">
        <Reveal stagger={0.12}>
          <RevealItem>
            <p className="eyebrow mb-8">{CONTACT.eyebrow}</p>
          </RevealItem>

          <h2 className="text-display font-medium tracking-tightest text-balance text-chalk">
            {CONTACT.heading.map((line, i) => (
              <RevealItem key={i} className="block">
                {line}
              </RevealItem>
            ))}
          </h2>

          <RevealItem>
            <p className="mt-10 max-w-reading text-pretty text-lg leading-relaxed text-ash">
              {CONTACT.body}
            </p>
          </RevealItem>

          <RevealItem>
            <a
              href={`mailto:${CONTACT.email}`}
              className="group mt-10 inline-flex items-baseline gap-4 text-2xl font-medium tracking-tight text-chalk sm:text-3xl"
            >
              <span className="relative">
                {CONTACT.email}
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
                />
              </span>
            </a>
          </RevealItem>
        </Reveal>

        {/* Channels */}
        <Reveal
          stagger={0.08}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-ink-600 bg-ink-600 sm:grid-cols-4"
        >
          {SOCIALS.map((social) => (
            <RevealItem key={social.label}>
              <motion.a
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  social.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="flex h-full flex-col justify-between gap-8 bg-ink-900 p-6 transition-colors duration-500 hover:bg-ink-800"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
              >
                <span className="font-mono text-xs uppercase tracking-eyebrow text-ash">
                  {social.label}
                </span>
                <span className="text-sm text-chalk/80">{social.handle}</span>
              </motion.a>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
