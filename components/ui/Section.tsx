import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

type SectionProps = React.ComponentProps<"section"> & {
  /** Rendered as the section heading and linked to the section for a11y. */
  title?: string;
};

/**
 * Vertical rhythm for a page section, plus the heading treatment: poster size,
 * directly on the stock, with no eyebrow label above it and no panel around
 * it. Each section lays out its own body, so no two look alike.
 */
export function Section({
  id,
  title,
  className,
  children,
  ...props
}: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={cn("py-section", className)}
      {...props}
    >
      <Container>
        {title ? (
          <h2
            id={headingId}
            className="font-display ink-in mb-10 text-5xl uppercase"
          >
            {title}
          </h2>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
