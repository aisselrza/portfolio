import { PROJECTS } from "@/lib/content";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { ProjectChapter } from "@/components/ProjectChapter";

/**
 * The centerpiece. An intro header followed by five project "chapters",
 * each of which tells its own scroll-driven story.
 */
export function SelectedWork() {
  return (
    <section id="work" aria-label="Selected work" className="scroll-mt-24">
      {/* Section intro */}
      <div className="container-page py-section">
        <Reveal stagger={0.1} className="max-w-3xl">
          <RevealItem>
            <p className="eyebrow mb-6">Selected Work</p>
          </RevealItem>
          <RevealItem>
            <h2 className="text-display-sm font-medium tracking-tightest text-balance text-chalk">
              Five chapters in craft.
            </h2>
          </RevealItem>
          <RevealItem>
            <p className="mt-6 max-w-reading text-pretty text-lg leading-relaxed text-ash">
              A selection of recent work — each one a study in reducing
              complexity to something calm, legible, and quietly confident.
            </p>
          </RevealItem>
        </Reveal>
      </div>

      {/* Chapters */}
      <div>
        {PROJECTS.map((project, i) => (
          <ProjectChapter key={project.id} project={project} position={i + 1} />
        ))}
      </div>
    </section>
  );
}
