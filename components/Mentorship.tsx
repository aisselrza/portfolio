import { MENTORSHIP } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/** A calm, minimal mentorship invitation. */
export function Mentorship() {
  return (
    <Section id="mentorship" ariaLabel="Mentorship">
      <div className="container-page">
        <div className="border-t border-ink-600 pt-14 md:pt-20">
          <Reveal stagger={0.1} className="grid gap-12 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-6">
              <RevealItem>
                <p className="eyebrow mb-6">{MENTORSHIP.eyebrow}</p>
              </RevealItem>
              <RevealItem>
                <h2 className="text-display-sm font-medium tracking-tightest text-chalk">
                  {MENTORSHIP.heading}
                </h2>
              </RevealItem>
            </div>

            <div className="md:col-span-6 md:pt-2">
              <RevealItem>
                <p className="max-w-reading text-pretty text-lg leading-relaxed text-ash">
                  {MENTORSHIP.body}
                </p>
              </RevealItem>

              <RevealItem>
                <ul className="mt-8 space-y-3">
                  {MENTORSHIP.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 text-chalk/80"
                    >
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </RevealItem>

              <RevealItem>
                <div className="mt-10">
                  <Button href={MENTORSHIP.cta.href} variant="ghost">
                    {MENTORSHIP.cta.label}
                  </Button>
                </div>
              </RevealItem>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
