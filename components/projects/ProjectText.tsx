import { ButtonLink } from "@/components/ui/Button";
import { TagList } from "@/components/ui/TagList";
import { newTab } from "@/lib/links";
import type { Project } from "@/lib/projects";

/** A project's heading, linked to by the skill wall. */
export function ProjectTitle({ project }: { project: Project }) {
  return (
    <>
      <h3
        id={`project-${project.slug}`}
        className="font-display ink-in text-4xl uppercase lg:text-[clamp(4rem,6.5vw,6rem)]"
      >
        {project.title}
      </h3>
      <p className="mt-3">
        {project.category}. {project.context}, {project.year}.
      </p>
    </>
  );
}

export function ProjectHighlights({ project }: { project: Project }) {
  return (
    <ul className="marker:text-fire grid max-w-[62ch] list-[square] gap-3 pl-5">
      {project.highlights.map((highlight) => (
        <li key={highlight}>{highlight}</li>
      ))}
    </ul>
  );
}

/** What it is built with and where the code is. */
export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div>
      <h4 className="mb-2 font-semibold">Built with</h4>
      <TagList items={project.tech} />

      <div className="mt-6 flex flex-wrap gap-3">
        {project.demoUrl ? (
          <ButtonLink href={project.demoUrl} {...newTab}>
            Live demo
            <span className="sr-only">
              : {project.title} (opens in a new tab)
            </span>
          </ButtonLink>
        ) : null}
        {project.repos.map((repo) => (
          <ButtonLink
            key={repo.href}
            href={repo.href}
            variant="outline"
            {...newTab}
          >
            {repo.label}
            <span className="sr-only">
              : {project.title} (opens in a new tab)
            </span>
          </ButtonLink>
        ))}
      </div>
    </div>
  );
}
