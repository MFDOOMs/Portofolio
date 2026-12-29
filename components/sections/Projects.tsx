import { ChatSpread } from "@/components/projects/ChatSpread";
import { KarhutlaSpread } from "@/components/projects/KarhutlaSpread";
import { LearningStyleQuiz } from "@/components/projects/LearningStyleQuiz";
import { PalettePicker } from "@/components/projects/PalettePicker";
import { ProjectRow } from "@/components/projects/ProjectRow";
import { Container } from "@/components/ui/Container";
import { projects, type Project } from "@/lib/projects";

/** Working pieces of the projects, by slug. A project without one still lists. */
const demos: Record<string, React.ReactNode> = {
  "learning-style-report": <LearningStyleQuiz />,
  "dominant-color-picker": <PalettePicker />,
};

const spreads: Record<string, React.ComponentType<{ project: Project }>> = {
  karhutlaguard: KarhutlaSpread,
  "medical-rag-chatbot": ChatSpread,
};

const rows = projects.filter((project) => !project.spread);

/**
 * Projects in order. The two largest are full-bleed black spreads; the rest are
 * rows between them that alternate sides, each beside something to use.
 */
export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <Container className="pt-section pb-10">
        <h2
          id="projects-heading"
          className="font-display ink-in text-5xl uppercase"
        >
          Projects
        </h2>
      </Container>

      {projects.map((project) => {
        const Spread = project.spread ? spreads[project.slug] : undefined;
        return Spread ? (
          <Spread key={project.slug} project={project} />
        ) : (
          <Container key={project.slug} className="py-section">
            <ProjectRow
              project={project}
              mirrored={rows.indexOf(project) % 2 === 1}
            >
              {demos[project.slug]}
            </ProjectRow>
          </Container>
        );
      })}
    </section>
  );
}
