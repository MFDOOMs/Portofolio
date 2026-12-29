import { ButtonLink } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { Section } from "@/components/ui/Section";
import { getGitHubData, type GitHubProfile, type Repo } from "@/lib/github";
import { newTab } from "@/lib/links";
import { site } from "@/lib/site";

// Rendered on the server only; the fixed locale and UTC zone keep the output
// the same on every build.
const shortMonth = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const longMonth = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * GitHub: every public repository as one line of an index, read from the
 * GitHub API on the server.
 *
 * Stars and follower counts are left out on purpose. They measure audience,
 * not work, and the section is here to show the work.
 *
 * There is deliberately no <Suspense> boundary. The data is cached and the
 * page prerendered, so no visitor ever waits on it; a boundary would only make
 * the prerender ship a placeholder in place and move the real list behind a
 * script, where anything that doesn't run JavaScript never sees it.
 */
export function GitHub() {
  return (
    <Section id="github" title="GitHub">
      <GitHubContent />
    </Section>
  );
}

async function GitHubContent() {
  const data = await getGitHubData();

  if (data.status === "error") {
    return (
      <Notice title="GitHub isn’t responding">
        The repository list couldn’t be loaded from GitHub just now. The profile
        itself has everything in the meantime.
      </Notice>
    );
  }

  if (data.repos.length === 0) {
    return (
      <Notice title="No public repositories yet">
        New public repositories will appear here on their own.
      </Notice>
    );
  }

  return (
    <>
      <span id="github-new-tab" hidden>
        Opens in a new tab
      </span>
      <ProfileLine profile={data.profile} repos={data.repos} />
      <ul className="border-ink mt-8 border-t-4">
        {data.repos.map((repo) => (
          <li key={repo.name}>
            <RepoRow repo={repo} />
          </li>
        ))}
      </ul>
    </>
  );
}

/** One line of the index. The whole row is the link's hit area. */
function RepoRow({ repo }: { repo: Repo }) {
  return (
    <article className="border-ink hover:bg-ink hover:text-paper relative grid gap-x-8 gap-y-1 border-b-2 py-4 transition hover:px-4 sm:grid-cols-[1fr_auto] lg:grid-cols-[5fr_6fr_10rem_6rem] lg:items-baseline">
      {/* Repository names are long unbroken strings; let them wrap anywhere. */}
      {/* The new-tab notice is a description, not part of the link text, so
          the heading reads as just the repository name in a screen reader's
          list of headings. */}
      <h3 className="font-display text-2xl [overflow-wrap:anywhere]">
        <a
          href={repo.url}
          aria-describedby="github-new-tab"
          className="after:absolute after:inset-0"
          {...newTab}
        >
          {repo.name}
        </a>
      </h3>
      <p className="max-sm:empty:hidden sm:order-last sm:col-span-2 lg:order-none lg:col-span-1">
        {repo.description}
      </p>
      <p className="font-semibold max-sm:empty:hidden sm:max-lg:hidden">
        {repo.language}
      </p>
      <p className="text-sm">
        <span className="sr-only">Updated </span>
        <time dateTime={repo.pushedAt}>
          {shortMonth.format(new Date(repo.pushedAt))}
        </time>
      </p>
    </article>
  );
}

function ProfileLine({
  profile,
  repos,
}: {
  profile: GitHubProfile;
  repos: readonly Repo[];
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
      <p className="max-w-[62ch] text-xl">
        {repos.length} public{" "}
        {repos.length === 1 ? "repository" : "repositories"} as @{profile.login}
        , on GitHub since{" "}
        <time dateTime={profile.createdAt}>
          {longMonth.format(new Date(profile.createdAt))}
        </time>
        . Read live from the GitHub API.
      </p>
      <ButtonLink href={profile.url} variant="outline" {...newTab}>
        View profile
        <span className="sr-only"> on GitHub (opens in a new tab)</span>
      </ButtonLink>
    </div>
  );
}

/** The failure and empty states: say what happened, keep a way forward. */
function Notice({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Panel className="max-w-[62ch]">
      <h3 className="font-display text-2xl">{title}</h3>
      <p className="mt-2">{children}</p>
      <ButtonLink
        href={site.githubUrl}
        variant="outline"
        size="sm"
        className="mt-4"
        {...newTab}
      >
        View GitHub profile
        <span className="sr-only"> (opens in a new tab)</span>
      </ButtonLink>
    </Panel>
  );
}
