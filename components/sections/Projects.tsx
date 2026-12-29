import { KarhutlaSpread } from "@/components/projects/KarhutlaSpread";
import { LearningStyleQuiz } from "@/components/projects/LearningStyleQuiz";
import { PalettePicker } from "@/components/projects/PalettePicker";
import { ProjectRow } from "@/components/projects/ProjectRow";
import { Container } from "@/components/ui/Container";
import { projects } from "@/lib/projects";

/** Working pieces of the projects, by slug. A project without one still lists. */
const demos: Record<string, React.ReactNode> = {
  "learning-style-report": <LearningStyleQuiz />,
  "dominant-color-picker": <PalettePicker />,
};

const featured = projects.filter((project) => project.featured);
const others = projects.filter((project) => !project.featured);

/**
 * Projects: the featured one as a full-bleed spread, then the rest as rows that
 * alternate sides, each beside something the visitor can use.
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

      {featured.map((project) => (
        <KarhutlaSpread key={project.slug} project={project} />
      ))}

      <Container className="py-section grid gap-28">
        {others.map((project, i) => (
          <ProjectRow
            key={project.slug}
            project={project}
            mirrored={i % 2 === 1}
          >
            {demos[project.slug]}
          </ProjectRow>
        ))}
      </Container>
    </section>
  );
}
