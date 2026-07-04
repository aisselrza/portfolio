import { ABOUT } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

/** A short, quiet statement of intent that anchors the "About" nav link. */
export function About() {
  return (
    <Section id="about" ariaLabel="About">
      <div className="container-page">
        <Reveal stagger={0.12} className="grid gap-10 md:grid-cols-12">
          <RevealItem className="md:col-span-3">
            <p className="eyebrow">{ABOUT.eyebrow}</p>
          </RevealItem>

          <div className="md:col-span-9">
            <RevealItem>
              <h2 className="text-3xl font-medium leading-tight tracking-tight text-balance text-chalk sm:text-4xl md:text-5xl">
                {ABOUT.heading}
              </h2>
            </RevealItem>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {ABOUT.body.map((paragraph, i) => (
                <RevealItem key={i}>
                  <p className="text-pretty leading-relaxed text-ash">
                    {paragraph}
                  </p>
                </RevealItem>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
