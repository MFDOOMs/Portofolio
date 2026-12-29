import { ChatReplay } from "@/components/projects/ChatReplay";
import {
  ProjectHighlights,
  ProjectLinks,
  ProjectTitle,
} from "@/components/projects/ProjectText";
import { Container } from "@/components/ui/Container";
import { HalftoneEdge } from "@/components/ui/HalftoneEdge";
import { chatbotResults, type Project } from "@/lib/projects";

/** The medical chatbot as an inked spread: recorded runs, then the eval. */
export function ChatSpread({ project }: { project: Project }) {
  return (
    <article aria-labelledby={`project-${project.slug}`}>
      <HalftoneEdge />
      <div className="inked py-14">
        <Container>
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-2">
            <div>
              <ProjectTitle project={project} />
            </div>
            <div className="grid max-w-[62ch] gap-4">
              <p className="text-lg">{project.summary}</p>
              <p className="border-fire border-l-8 pl-4">{project.role}</p>
            </div>
          </div>

          <div className="mt-14">
            <ChatReplay />
          </div>

          <div className="border-ink mt-16 grid gap-x-16 gap-y-12 border-t-2 pt-12 lg:grid-cols-2">
            <div>
              <h4 className="font-display text-2xl">
                Cited sentences the paper page backs up
              </h4>
              <dl className="mt-5 grid gap-6">
                {chatbotResults.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd className="mt-1 flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={row.current ? "bg-fire h-14" : "bg-ink h-14"}
                        style={{ width: `${(row.backed / row.cited) * 65}%` }}
                      />
                      <span className="font-display text-3xl whitespace-nowrap">
                        {row.backed} of {row.cited}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 max-w-[54ch] text-sm">
                Same 32 questions, judged by a larger AI model, not by a person.
                The checks were tightened after this run.
              </p>
            </div>

            <div>
              <h4 className="font-display text-2xl">What it can’t do</h4>
              <p className="mt-3 max-w-[54ch] text-lg">{project.caveat}</p>
            </div>

            <ProjectHighlights project={project} />
            <ProjectLinks project={project} />
          </div>
        </Container>
      </div>
      <HalftoneEdge flip />
    </article>
  );
}
