import { Section } from "@/components/ui/Section";
import { about } from "@/lib/about";

/**
 * About: his own introduction set large enough to be the picture, over a ruled
 * ledger of the facts a reader looks up.
 */
export function About() {
  const [lead, ...rest] = about.paragraphs;

  return (
    <Section id="about" title="About">
      <div className="gap-panel grid lg:grid-cols-[3fr_2fr] lg:gap-16">
        <p className="text-xl sm:text-2xl sm:leading-tight">{lead}</p>
        <div className="lg:border-fire lg:border-l-8 lg:pl-8">
          {rest.map((paragraph) => (
            <p key={paragraph} className="max-w-[62ch] text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <dl className="mt-14 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {about.facts.map((fact) => (
          <div key={fact.label} className="border-ink border-t-4 pt-3">
            <dt className="text-fire-deep text-sm font-semibold">
              {fact.label}
            </dt>
            <dd className="mt-1 text-lg">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
