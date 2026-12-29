import { FireMap } from "@/components/projects/FireMap";
import {
  ProjectHighlights,
  ProjectLinks,
  ProjectTitle,
} from "@/components/projects/ProjectText";
import { Container } from "@/components/ui/Container";
import { HalftoneEdge } from "@/components/ui/HalftoneEdge";
import { karhutlaResults, type Project } from "@/lib/projects";

/**
 * The featured project as a full-bleed inked spread: the model's own output as
 * the picture, its headline number at poster size, and its limits printed as
 * plainly as its results.
 */
export function KarhutlaSpread({ project }: { project: Project }) {
  const { recall, precision } = karhutlaResults;
  const best = Math.max(...precision.map((row) => row.value));

  return (
    <article aria-labelledby={`project-${project.slug}`}>
      <HalftoneEdge />
      <div className="inked py-14">
        <Container>
          <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[auto_1fr]">
            <div>
              <ProjectTitle project={project} />
            </div>
            <p className="max-w-[62ch] text-lg">{project.summary}</p>
          </div>

          <div className="mt-12">
            <FireMap />
          </div>

          <div className="border-ink mt-16 grid gap-x-16 gap-y-12 border-t-2 pt-12 lg:grid-cols-2">
            <div>
              <p>
                <span className="font-display text-fire block text-[clamp(8rem,22vw,18rem)] leading-[0.85]">
                  {recall.value}
                </span>
                <span className="mt-5 block max-w-[34ch] text-xl">
                  {recall.label}
                </span>
              </p>
            </div>

            <div>
              <h4 className="font-display text-2xl">
                Average precision against the baselines
              </h4>
              <dl className="mt-5 grid gap-4">
                {precision.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd className="mt-1 flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={
                          row.value === best ? "bg-fire h-8" : "bg-ink h-8"
                        }
                        style={{ width: `${(row.value / best) * 80}%` }}
                      />
                      <span className="font-display text-xl">
                        {row.value.toFixed(3)}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h4 className="font-display text-2xl">What it can’t do</h4>
              <p className="mt-3 max-w-[54ch] text-lg">{project.caveat}</p>
            </div>

            <ProjectHighlights project={project} />
          </div>

          <div className="border-ink mt-12 border-t-2 pt-8">
            <ProjectLinks project={project} />
          </div>
        </Container>
      </div>
      <HalftoneEdge flip />
    </article>
  );
}
