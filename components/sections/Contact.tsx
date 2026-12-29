import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { HalftoneEdge } from "@/components/ui/HalftoneEdge";
import { newTab } from "@/lib/links";
import { site } from "@/lib/site";

const [emailLocalPart, emailDomain] = site.email.split("@");

/** The profile handle at the end of the LinkedIn URL, shown as link text. */
const linkedinHandle = new URL(site.linkedinUrl).pathname
  .split("/")
  .filter(Boolean)
  .at(-1);

/**
 * Contact: the closing page, inked edge to edge, with the email address as
 * large as the screen allows, because it is what a visitor scrolls down for.
 *
 * The address is plain, selectable text rather than a link, so it can be
 * copied by hand; sending and copying each have their own button. Only
 * channels Tristan has provided are listed, and the phone number on his CV is
 * deliberately left off the public page.
 */
export function Contact() {
  const channels = [
    { label: "CV", text: "View on Google Drive", href: site.cvUrl },
    { label: "LinkedIn", text: linkedinHandle, href: site.linkedinUrl },
    {
      label: "GitHub",
      text: `@${site.githubUsername}`,
      href: site.githubUrl,
    },
    { label: "Based in", text: `${site.location}, WIB (UTC+7)` },
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <HalftoneEdge />
      <div className="inked pt-10 pb-16">
        <Container>
          <h2
            id="contact-heading"
            className="font-display ink-in text-5xl uppercase"
          >
            Contact
          </h2>

          {/* <wbr> makes the @ the preferred break on narrow screens; wrapping
              anywhere stays as the fallback for widths too small for either
              half. */}
          <p className="font-display text-fire mt-10 text-[clamp(2.5rem,12.5vw,6rem)] leading-none [overflow-wrap:anywhere] lg:text-[min(8vw,8rem)]">
            {emailLocalPart}
            <wbr />@{emailDomain}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={`mailto:${site.email}`}>Send an email</ButtonLink>
            <CopyButton
              value={site.email}
              label="Copy address"
              copiedMessage="Email address copied to the clipboard."
            />
          </div>

          <dl className="mt-20 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map(({ label, text, href }) => (
              <div key={label} className="border-ink border-t-4 pt-3">
                <dt className="text-fire-deep text-sm font-semibold">
                  {label}
                </dt>
                <dd className="mt-1">
                  {href ? (
                    <a
                      href={href}
                      className="decoration-fire hover:text-fire-deep inline-block py-1 [overflow-wrap:anywhere] underline decoration-2 underline-offset-4 transition"
                      {...newTab}
                    >
                      {text}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    text
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
