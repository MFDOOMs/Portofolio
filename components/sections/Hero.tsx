import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { IndonesiaMap } from "@/components/ui/IndonesiaMap";
import { Panel } from "@/components/ui/Panel";
import { newTab } from "@/lib/links";
import { site } from "@/lib/site";

/** Larger than the screen at every width, so the islands that burn most show:
 * above the name on a phone, beside it on a desktop. */
const plate =
  "pointer-events-none absolute top-4 left-0 h-auto w-[230%] max-w-none sm:w-[150%] lg:top-0 lg:left-1/4 lg:w-[125%]";

/**
 * Opening splash: the name cut out of a halftone map of Indonesia, with a
 * caption box for who he is and where to go next.
 *
 * The map is real data, not decoration: each dot is a grid cell from
 * KarhutlaGuard, sized by how often fire escalated there in 2025. The red plate
 * prints over the lettering, the black one under it.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="border-ink relative flex min-h-[calc(100svh-var(--spacing-header))] flex-col justify-end overflow-hidden border-b-2"
    >
      <div className={plate}>
        <IndonesiaMap layer="ink" className="print-ink" />
      </div>

      <Container className="gap-gutter relative grid items-end pt-32 pb-8 lg:grid-cols-[auto_minmax(19rem,25rem)] lg:justify-between lg:pt-10">
        <h1 className="font-display lettering text-[min(25vw,24svh)] leading-[0.95] uppercase lg:text-[min(16vw,27svh)]">
          {site.name.split(" ").map((word) => (
            <span key={word} className="block">
              {word}{" "}
            </span>
          ))}
        </h1>

        <Panel className="shadow-hard relative z-10">
          <p className="text-lg">
            I study Informatics Engineering at Universitas Padjadjaran, build
            machine learning tools, and head the Cadre Department at HIMATIF.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <ButtonLink href={site.githubUrl} {...newTab}>
              View GitHub profile
              <span className="sr-only"> (opens in a new tab)</span>
            </ButtonLink>
            <ButtonLink variant="outline" href={site.cvUrl} {...newTab}>
              View CV
              <span className="sr-only">
                {" "}
                (opens Google Drive in a new tab)
              </span>
            </ButtonLink>
            <ButtonLink variant="quiet" href="#projects" className="px-0!">
              See projects
            </ButtonLink>
          </div>

          <p className="border-ink mt-5 border-t-2 pt-3 text-xs">
            The map comes from one of them, KarhutlaGuard: 14,838 grid cells,
            each dot sized by how often fire escalated there in 2025.
          </p>
        </Panel>
      </Container>

      <div className={plate}>
        <IndonesiaMap layer="fire" className="print-fire text-fire" />
      </div>
    </section>
  );
}
