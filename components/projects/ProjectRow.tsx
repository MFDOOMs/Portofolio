import {
  ProjectHighlights,
  ProjectLinks,
  ProjectTitle,
} from "@/components/projects/ProjectText";
import { cn } from "@/lib/cn";
import type { Project } from "@/lib/projects";

type ProjectRowProps = {
  project: Project;
  /** Puts the demo on the left, so consecutive projects mirror each other. */
  mirrored?: boolean;
  /** The project's working demo, when it has one. */
  children?: React.ReactNode;
};

/** A project told beside a working piece of it. */
export function ProjectRow({ project, mirrored, children }: ProjectRowProps) {
  return (
    <article
      aria-labelledby={`project-${project.slug}`}
      className={cn(
        "grid min-w-0 items-start gap-10 lg:gap-16",
        children != null &&
          (mirrored ? "lg:grid-cols-[4fr_5fr]" : "lg:grid-cols-[5fr_4fr]"),
      )}
    >
      <div className={cn("min-w-0", mirrored && "lg:order-last")}>
        <ProjectTitle project={project} />
        <p className="mt-6 max-w-[54ch] text-xl">{project.summary}</p>
        {project.role ? (
          <p className="border-fire mt-6 max-w-[62ch] border-l-8 pl-4">
            {project.role}
          </p>
        ) : null}
        <div className="mt-8 grid gap-8">
          <ProjectHighlights project={project} />
          <ProjectLinks project={project} />
        </div>
      </div>
      {children ? <div className="min-w-0">{children}</div> : null}
    </article>
  );
}
