import { Panel } from "@/components/ui/Panel";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { leadership, type Role } from "@/lib/leadership";

// Rendered on the server only, so the fixed locale and UTC zone make the output
// the same on every build regardless of the machine's settings.
const shortMonth = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function toDate(isoMonth: string) {
  const [year, month] = isoMonth.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1));
}

/** Oldest first: the strip reads left to right and climbs as it goes. */
const climb = [...leadership.roles].reverse();
const steps = ["lg:mt-56", "lg:mt-28", "lg:mt-0"];

/**
 * Leadership as a three-frame strip, each frame starting higher than the last:
 * staff, mentor, head. The figures count the real people in each role, with
 * Tristan in red.
 */
export function Leadership() {
  return (
    <Section id="leadership" title="Leadership">
      <ol className="gap-gutter grid lg:grid-cols-[3fr_3fr_4fr]">
        {climb.map((role, i) => (
          <li key={role.slug} className={steps[i]}>
            <RoleFrame role={role} />
          </li>
        ))}
      </ol>

      <dl className="mt-14 grid gap-x-10 gap-y-8 lg:grid-cols-3">
        {[
          { label: "Organization", value: leadership.organization },
          { label: "Program", value: leadership.program },
          {
            label: "Soft skills",
            value: leadership.softSkills.join(", "),
          },
        ].map(({ label, value }) => (
          <div key={label} className="border-ink border-t-4 pt-3">
            <dt className="text-fire-deep text-sm font-semibold">{label}</dt>
            <dd className="mt-1">{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function RoleFrame({ role }: { role: Role }) {
  const current = !role.end;
  const headingId = `role-${role.slug}`;

  return (
    <Panel
      padded={false}
      className={cn("ink-in flex h-full flex-col", current && "shadow-hard")}
    >
      <Crowd {...role.crowd} tall={current} />

      <div className="p-panel">
        <h3
          id={headingId}
          className={cn(
            "font-display uppercase",
            current ? "text-4xl" : "text-2xl",
          )}
        >
          {role.title}
        </h3>
        <p className="mt-2 font-semibold">
          <time dateTime={role.start}>
            {shortMonth.format(toDate(role.start))}
          </time>
          {" – "}
          {role.end ? (
            <time dateTime={role.end}>
              {shortMonth.format(toDate(role.end))}
            </time>
          ) : (
            "Present"
          )}
          {`, ${role.org}`}
        </p>

        <ul
          aria-labelledby={headingId}
          className="marker:text-fire mt-4 grid max-w-[62ch] list-[square] gap-2 pl-5"
        >
          {role.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}

/** Decorative: every count it draws is stated in the role's bullets. */
function Crowd({
  others,
  leads,
  tall,
}: Role["crowd"] & {
  tall: boolean;
}) {
  const before = Math.ceil(others / 2);
  const crowd = Array.from({ length: others + 1 }, (_, i) => i === before);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "halftone-coarse border-ink flex items-end justify-center gap-1 overflow-hidden border-b-2 px-4 pt-6",
        tall ? "h-64" : "h-40",
      )}
    >
      {crowd.map((him, i) => (
        <svg
          key={i}
          viewBox="0 0 24 60"
          preserveAspectRatio="xMidYMax meet"
          className={cn(
            "w-0",
            him ? "text-fire" : "text-ink",
            him && leads ? "h-full flex-[2]" : "h-3/5 flex-1",
          )}
        >
          <path
            d="M12 1a7 7 0 1 1 0 14a7 7 0 1 1 0-14ZM1 19H23V60H1Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  );
}
