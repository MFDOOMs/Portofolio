# Portfolio — Tristan Bonardo Silalahi

Personal portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Project Overview

A single-page personal portfolio that presents Tristan Bonardo Silalahi's
background, technical skills, projects, and leadership experience in one place,
with a public GitHub presence linked throughout.

The purpose of the portfolio is to serve as a professional, self-hosted
introduction — a stable link that can be shared with recruiters, collaborators,
and organizations, and that is kept accurate rather than exhaustive.

### Preview

![The home page on desktop in light mode: Tristan's name in huge stacked lettering over a halftone map of Indonesia with the cells that burned most in red, beside a caption box with the GitHub and CV buttons](docs/screenshots/desktop-light.png)

| KarhutlaGuard                                                                                                                                                       | Leadership, dark mode                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![The KarhutlaGuard spread on black: the model's 100 flagged cells on a map of Indonesia, with a play button and a day slider](docs/screenshots/projects-light.png) | ![The leadership strip in dark mode: three frames, each starting higher than the last, for staff, mentor, and head](docs/screenshots/leadership-dark.png) |

![The medical chatbot spread on black: recorded questions on the left, the answer claim by claim in the middle, and the cited paper page with the quote marked on the right](docs/screenshots/chatbot-light.png)

<img src="docs/screenshots/mobile-light.png" alt="The home page on a 390px-wide phone: the map above the stacked name and the caption box" width="300" />

Screenshots are captured from the production build.

## About

Tristan Bonardo Silalahi is a third-year Informatics Engineering student at
**Universitas Padjadjaran**, concentrating in computer networks with artificial
intelligence as his minor, and currently **Head of the Cadre Department at
HIMATIF** (February 2026 – present). He is based in Sumedang, West Java,
Indonesia.

His hands-on work sits in machine learning and software development: building
small tools end to end, and leading student teams that ship real programs on a
deadline.

Section content is sourced from his CV and his own description of his work. No
biographical details are invented.

## Skills

The skills section is a wall of type grouped by purpose, with no proficiency
bars or ratings. Solid words were used in a project on the page and hollow ones
were not, worked out from each project's `tech` list. Pointing at a skill marks
the projects that used it, and pointing at a project marks its skills; keyboard
focus and a tap do the same.

Entries come from Tristan's CV, plus a few verified from his public GitHub
repositories: LightGBM, DuckDB, pytest, and GitHub Actions from
`KarhutlaGemastik2026`, FastAPI and PostgreSQL from `ChatBotRAGMedical`, and HTML and CSS from his frontend role on the
`Tugas-UAS-AI-kelompok-API` group project. Each entry's source is noted inline
in `lib/skills.ts`.

## Projects

Content lives in `lib/projects.ts`. It comes from the READMEs of Tristan's
public repositories, and every figure appears in its linked repository. Team
projects state his part, taken from the team section of the project's own
README. None of the projects is deployed yet, so each one shows a working piece
of itself instead:

- **KarhutlaGuard** leads as a full-bleed spread. Its map plays the model's 100
  highest-ranked cells for every day of the 2025 test year and marks the ones
  where fire did escalate. It opens on the model's best day and says so.
- **AI-Based Learning Style Report** has six of its fifteen statements, scored
  live. The demo picks the highest average; the real app runs a Random Forest,
  and the page says that too.
- **Medical RAG Chatbot** is the second black spread. It replays six real runs of
  the chatbot: three answers with the cited paper page behind every claim, a
  question its papers don't cover, a dose question it turns down, and an
  emergency. Claims the checks cut are shown with the reason. The page says the
  runs are recorded and that no clinician has reviewed them.
- **Dominant Color Picker** runs K-Means in the browser on any image the visitor
  chooses. The image never leaves the device.

A new project without a demo renders as text at full width, so adding one is
still a data change only.

### Chatbot recordings

`lib/chat-demo.json` and `public/chat/` hold the recorded runs. To record again,
run `python -m scripts.record_demo <dir>` in the `ChatBotRAGMedical` repository,
which spends Gemini quota, then `python scripts/build-chat-demo.py <dir>` here.
Read every answer before publishing it. The page images are from open-access
papers under CC BY, credited under each one.

### Map data

`scripts/build-fire-map.py` turns the model's 2025 test predictions into
`public/indonesia.svg`, `public/karhutla-2025.bin`, and `lib/fire-peak.json`,
and stops if the data no longer reproduces the 14,838 cells and the 36% the page
quotes. The predictions file is not in this repository. The outputs are
committed, so the script only runs again when the predictions change.

The 14,838 cells cover all of Indonesia. The KarhutlaGuard repository's own
documents still describe the area as Sumatra and Kalimantan.

Not shown yet: the face-spoof detection model from the Find IT competition,
which has no public repository, and the `KelompokSorting` C++ coursework, which
is left to the GitHub section.

## Leadership

The leadership section shows Tristan's roles at HIMATIF, the Informatics
Engineering Student Association at Universitas Padjadjaran, as a three-frame
strip that climbs from staff to mentor to head. The figures count the real
people in each role, with him in red. The organization, the orientation program,
and the soft skills from his CV sit below it.

Content comes from his CV, and role bullets keep its wording. Where the CV and
the original project specification differ, the CV is used: the department has
six people including Tristan, the orientation program is the Character Building
Season (CBS), and no attendance figure is claimed, since none is documented.

## GitHub

The GitHub section lists every public, non-fork repository on
`github.com/MFDOOMs` as one line of an index, read from the GitHub REST API,
under the account's age and a profile link. Star and follower
counts are left out on purpose.

The request runs in a Server Component, never in the browser. Responses are
cached for an hour: the page is prerendered with them and rebuilt in the
background at most once an hour, so visitors never wait on GitHub and traffic
never spends its rate limit. Only public repositories are requested, and only
the fields the page shows are kept.

Every state is handled:

- **Loading** — there is no loading moment for a visitor to see. The data is
  fetched while the page is prerendered, and during the hourly refresh
  visitors keep getting the previous page until the new one is ready. A
  `<Suspense>` placeholder was tried and removed: in a prerendered page it
  ships the placeholder in place and moves the real list behind a script, so
  anything that doesn't run JavaScript would see only the placeholder.
- **Failure** — a GitHub outage, rate limit, or malformed response renders a
  short notice with a link to the profile instead of breaking the page, and the
  reason is logged on the server.
- **Empty** — an account with no public repositories gets a notice rather than
  an empty grid.

## Contact

The contact section closes the page in black with Tristan's email address as
large as the screen allows, a button to send an email and one to copy the
address, and his CV, LinkedIn and GitHub profiles, location, and time zone.

Only channels he has provided are listed, and he chose to show his email
address publicly. The page itself doesn't show his phone number. The CV, linked
from here and from the hero, is a PDF on his Google Drive; it does include the
phone number, so to keep that private, replace the file with a version without
it (Google Drive's "Manage versions" keeps the same link). Contact details and
the CV link live in `lib/site.ts` beside the rest of the site's identity.

Copying uses the Clipboard API in a small Client Component. The result is
announced to screen readers, and if the browser refuses, the button says so
while the address stays selectable on the page.

## Responsive & Accessibility

The page was audited at 375, 768, 1024, and 1440px, in both light and dark
mode, using the locally installed Chrome driven by Playwright. Each run applied
axe-core's WCAG 2.2 AA rules plus best practices, checked for horizontal
overflow, captured every section, dumped the heading outline, and walked the
tab order with the keyboard.

What the audit found, and what changed:

- **Header at 768px** — six section links and the GitHub button squeezed the
  name onto three lines, which spilled out of the fixed-height bar. The inline
  section list now starts at `lg` (1024px), with the menu below it, and the
  name never wraps.
- **Header at 375px** — the name wrapped beside two buttons. Below `sm` the
  GitHub button moves into the menu.
- **Mobile menu** — Escape closed the panel but left keyboard focus on a link
  that had just been hidden. Focus now returns to the Menu button.
- **GitHub headings** — a screen reader's heading list read each repository as
  "Portofolio (opens in a new tab)". The new-tab notice is now a description
  on the link rather than part of its name.
- **Contact** — the email address could break at any character on narrow
  screens and now breaks before the `@`; the LinkedIn and GitHub links, 17px
  tall, now have a larger hit area.

Verified after the changes, at every width in both color schemes: no axe
violations and no horizontal overflow. The page has one `h1` and no skipped
heading levels. Every stop in the tab order shows a focus outline and scrolls
clear of the sticky header, the skip link moves focus to the main content, and
`prefers-reduced-motion` turns smooth scrolling off.

The redesign was checked the same way at 320, 375, 768, 1024, and 1440px:
no axe violations and no horizontal overflow. Automated contrast checking can't
measure lettering that sits over the map; the name is ink with a border of page
stock around it, far above 4.5:1 in both schemes.

## SEO & Performance

**Metadata.** The root layout sets the title (58 characters) and description
(154), a canonical link, Open Graph `profile` tags, and a large-image Twitter
card; Next.js fills the Twitter title, description, and image in from the Open
Graph fields. `metadataBase` comes from `lib/site-url.ts` — `SITE_URL` when set,
otherwise Vercel's production domain, otherwise localhost — so no domain is
hard-coded before the site is deployed. The viewport sets `theme-color` for each
color scheme, and telephone detection is off so iOS doesn't turn figures like
"14,838" into phone links.

**Generated files**, all prerendered at build:

- `opengraph-image.tsx` — a 1200×630 link preview with the hero's name over its map, set in
  Anton and Archivo fetched from Google Fonts at build time. If that fetch
  fails, the image falls back to a built-in font instead of failing the build.
- `icon.svg` — a "T" monogram that inverts in dark mode, replacing the stock
  create-next-app favicon. `apple-icon.tsx` draws the same mark at 180px.
- `robots.ts` and `sitemap.ts` — the whole site is crawlable, and the sitemap
  lists its one page.
- Schema.org `Person` JSON-LD in the page, repeating only facts already shown,
  with `<` escaped as the Next.js JSON-LD guide recommends.

**Headings** were already correct: one `h1` and no skipped levels. **Images:**
the map and the color picker's sample are SVG; the only raster images are the
generated preview and touch icon.

**Performance.** The page is prerendered and refreshed at most hourly, and fonts
are self-hosted through `next/font` and preloaded. The map is one 67 KB SVG
(19 KB gzipped) that every section reuses, and the 110 KB with the other days of
the year is fetched only when a visitor uses the slider or the play button.
After the redesign, Lighthouse on mobile, run against a local production build,
scores 99 for performance and 100 for accessibility, best practices, and SEO.

## Quality Checks

This section records the final pass on the first version, before the redesign.
The redesign was checked separately; see the two sections above.

The final pass audited functionality, code quality, performance,
accessibility, and the build, and fixed what it found.

**Functionality.** An automated browser run, Playwright driving the installed
Chrome, clicks through the site at 1440, 768, and 375px. Every header and menu
link lands on its section clear of the sticky header without reloading the
page. The menu opens, closes on Escape, and closes after a choice. Both hero
buttons, Send an email, and Copy address work; the copy is checked against the
real clipboard, along with its visible and announced confirmation. Every
repository and contact link points where it should, the GitHub section renders
the live repositories, the robots, sitemap, preview-image, and icon routes
respond, and no page logs a console error or a failed request. All 46 checks
pass.

External links were also requested directly. Every GitHub URL returns 200.
LinkedIn answers automated requests with its bot-blocking status 999, so that
link was checked against the one embedded in Tristan's CV instead.

**Fixed in this pass:**

- Header links on the 404 page were bare `#section` fragments that resolved
  against the missing URL and went nowhere. They now link to `/#section`, and
  the 404 page is a styled page with a way back instead of Next.js's default.
- With every section built, the per-section `ready` flags, the hero's fallback
  link, and the guards around an empty menu could no longer take effect, so
  they were removed.
- The `target` and `rel` pair for new-tab links, repeated across six components,
  now comes from `lib/links.ts`, and exports that nothing imported are no
  longer exported.
- Header and menu links skip prefetching, since they point at the page that is
  already open.

**Code quality.** TypeScript, ESLint, and Prettier pass. knip finds no unused
files, exports, or dependencies; its one remaining note, an "unlisted"
`postcss`, is a false positive, since the PostCSS config only names the
Tailwind plugin. `npm audit` reports no vulnerabilities. The project has three
runtime dependencies (`next`, `react`, and `react-dom`) and two Client
Components, the mobile menu and the copy button.

**Performance.** The page loads 14.6 KB of compressed HTML, 136 KB of
compressed JavaScript across eight framework chunks, 5.3 KB of CSS, and two
preloaded fonts totalling 46 KB. It has no `<img>` elements; the only raster
images are the generated link preview and touch icon.

**Accessibility.** Re-audited at four widths in both color schemes: no axe
violations, no horizontal overflow, a visible focus outline on every tab stop,
a working skip link, and one `h1` with no skipped heading levels.

**Build.** `next build` succeeds, with every route prerendered as static
content.

## Tech Stack

| Layer      | Technology                                     |
| ---------- | ---------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org) (App Router)  |
| Language   | [TypeScript 5](https://www.typescriptlang.org) |
| UI runtime | [React 19](https://react.dev)                  |
| Styling    | [Tailwind CSS 4](https://tailwindcss.com)      |
| Fonts      | Anton & Archivo via `next/font`                |
| Linting    | ESLint 9 with `eslint-config-next`             |
| Formatting | Prettier with `prettier-plugin-tailwindcss`    |
| Hosting    | [Vercel](https://vercel.com)                   |

## Features

- Next.js App Router project with TypeScript in strict mode
- Tailwind CSS 4 styling pipeline via PostCSS
- Self-hosted Anton and Archivo font loading through `next/font`
- Centralized site identity values in `lib/site.ts`
- ESLint and Prettier configured with npm scripts for both
- Design system with role-based color tokens, a modular type scale, and
  reusable UI primitives (see [Design System](#design-system))
- Light and dark palettes driven by `prefers-color-scheme`
- Reduced-motion support and a visible keyboard focus style
- Sticky page header with the name, section anchors, and a GitHub call to action
- Mobile section menu as a keyboard-accessible disclosure below `lg`
- Skip-to-content link as the first focusable element on the page
- Hero section introducing Tristan's identity, with GitHub, CV, and project
  links
- About section pairing a large prose introduction with a ledger of facts
- Skills wall that links each skill to the projects that used it, without
  proficiency ratings
- Project showcase with a featured spread, stated team roles, and repository
  links
- Leadership strip that climbs through Tristan's HIMATIF roles
- GitHub section listing public repositories from the GitHub API, fetched on
  the server with hourly revalidation and loading, failure, and empty states
- Contact section with the email address, send and copy actions, and links to
  the CV, LinkedIn, and GitHub
- Search and sharing metadata: title, description, canonical link, Open Graph
  and Twitter tags, a generated link-preview image, and theme colors
- Custom favicon and Apple touch icon, `robots.txt`, `sitemap.xml`, and
  schema.org Person structured data
- Halftone map of Indonesia drawn from KarhutlaGuard's data, with a playable year
  of the model's predictions
- Working in-page demos of the learning style questionnaire and the color picker
- Styled 404 page inside the site layout, with navigation that still works

The order they were built in is recorded in
[Development Progress](#development-progress).

## Design System

The visual direction is a printed comic page: true black ink on yellowed pulp
stock, content divided into bordered panels separated by gutters, halftone dots
as the only texture, and one spot color, fire red. Square corners throughout,
hard unblurred shadows, no gradients. Black spreads fade in and out through a
halftone edge.

All tokens are declared in the Tailwind `@theme` block in `app/globals.css`.

### Color

Tokens are named by role rather than hue, so dark mode reassigns five variables
and every utility built on them follows.

| Token       | Light     | Dark      | Use                                             |
| ----------- | --------- | --------- | ----------------------------------------------- |
| `ink`       | `#000000` | `#ece3cf` | Text, borders, halftone dots                    |
| `paper`     | `#e9e0cc` | `#12100e` | Page stock                                      |
| `plate`     | `#f4eddb` | `#1c1916` | Raised panel fill                               |
| `fire`      | `#d13a1e` | `#ff5533` | Graphics and large text (3.7:1 light)           |
| `fire-deep` | `#a82713` | `#ff7355` | Accents at body size, button fill (5.4:1 light) |
| `night`     | `#000000` | `#000000` | Ground of the inked spreads                     |

`fire` clears the 3:1 threshold for large text and graphics but not the 4.5:1
body-text threshold in light mode; use `fire-deep` for accent text at body size.

The `inked` utility reassigns the same tokens for a black spread, so components
inside it need no variants.

### Typography

Two families with deliberately different jobs:

- **Anton** — ultra-condensed poster face, display sizes only, via the
  `font-display` utility.
- **Archivo** — variable grotesk, every line intended to be read.

The scale is roughly a 1.25 ratio through body sizes and widens at display
sizes, where display steps are fluid via `clamp()`.

| Token       | Size                           | Use                  |
| ----------- | ------------------------------ | -------------------- |
| `text-xs`   | 0.8125rem                      | Fine print           |
| `text-sm`   | 0.9375rem                      | Secondary labels     |
| `text-base` | 1.0625rem                      | Body copy            |
| `text-lg`   | 1.25rem                        | Emphasised body      |
| `text-xl`   | 1.5625rem                      | Lead paragraphs      |
| `text-2xl`  | 2rem                           | Panel headings       |
| `text-3xl`  | 2.625rem                       | Spare step           |
| `text-4xl`  | `clamp(2.75rem, 6vw, 4.25rem)` | Page-level statement |
| `text-5xl`  | `clamp(3.25rem, 11vw, 8.5rem)` | Section headings     |

Reading measure is capped near 62 characters.

### Spacing

Semantic names layered over the default 4px scale:

| Token     | Value                     | Use                                                |
| --------- | ------------------------- | -------------------------------------------------- |
| `gutter`  | 1.25rem                   | Gap between panels, and page margin                |
| `panel`   | 1.75rem                   | Panel inner padding                                |
| `section` | `clamp(4rem, 10vw, 8rem)` | Vertical rhythm between sections                   |
| `header`  | 3.5rem                    | Sticky header height, and the anchor scroll offset |

`gutter` doubles as the page margin so panels align with the page edge.

### Breakpoints

Tailwind's defaults are kept, since they already line up with the widths the
project targets:

| Breakpoint | Min width      |
| ---------- | -------------- |
| _(base)_   | 375px and up   |
| `sm`       | 40rem / 640px  |
| `md`       | 48rem / 768px  |
| `lg`       | 64rem / 1024px |
| `xl`       | 80rem / 1280px |

### Primitives

| Component      | Purpose                                                         |
| -------------- | --------------------------------------------------------------- |
| `Container`    | Page-width constraint; padding matches the panel gutter         |
| `Panel`        | Comic panel — `plate`, `paper`, or `ink` tone; optional padding |
| `Section`      | Vertical rhythm plus the section heading and its rule           |
| `Button`       | `<button>` in `solid`, `outline`, or `quiet` variant            |
| `ButtonLink`   | `<a>` styled as a control, for navigation and external links    |
| `TagList`      | Wrapping row of bordered labels, for skills and project tech    |
| `CopyButton`   | Copies a value to the clipboard and announces whether it worked |
| `HalftoneEdge` | Dots that close into black, the seam around an inked spread     |
| `IndonesiaMap` | One printing plate, `ink` or `fire`, of the dot map             |

Custom utilities: `halftone` and `halftone-coarse` apply the dot field,
`lettering` cuts text out of the art behind it, `hollow` draws outlined letters,
and `inked` makes a black spread.

### Animation

Motion is printing. In the hero the black plate wipes on from the left and the
red plate lands last; headings and the leadership frames ink on the same way as
they scroll into view, using CSS scroll-driven animations. Browsers without
those, and visitors who ask for reduced motion, get the finished page at once.

Controls model a
physical press: at rest they cast a 3px printed shadow, hover lifts them 2px off
the page and deepens the shadow to 5px, and pressing pushes them flat into the
shadow's place. The default transition is 120ms. `prefers-reduced-motion:
reduce` collapses all transitions and animations.

## Navigation

The portfolio is a single page, so navigation is a set of in-page anchors
rather than routes. `lib/nav.ts` declares the six sections once, in page order,
and the header and the mobile menu both render from that list.

While the page was built one section per phase, each entry carried a `ready`
flag so the navigation never linked to a section that didn't exist yet. With
every section built, that gate was removed in the final quality pass.

Section links are `next/link` links to `/#section` rather than bare `#section`
fragments. On the home page they jump in place without reloading; from any other
URL, such as the 404 page, they return to the home page at that section, where
a bare fragment would have scrolled nowhere.

The section list hides below `lg` with `max-lg:hidden` — one utility stating
the intent — rather than `hidden lg:block`, which sets a default and then
overrides it. Below `sm` the header's GitHub button moves into the menu too, so
the name always fits on one line.

Anchor targets clear the sticky header via `scroll-padding-top` on the scroll
container, sized from the same `--spacing-header` token the header uses.

## Project Structure

```text
.
├── app/                  # Next.js App Router routes and layouts
│   ├── apple-icon.tsx    # 180px home-screen icon, generated at build
│   ├── globals.css       # Tailwind entry point, design tokens, base styles
│   ├── icon.svg          # Favicon: "T" monogram with a dark-mode variant
│   ├── layout.tsx        # Root layout: fonts, metadata, viewport, page shell
│   ├── not-found.tsx     # 404 page inside the site layout
│   ├── opengraph-image.tsx # Link-preview image, generated at build
│   ├── page.tsx          # Home page and its structured data
│   ├── robots.ts         # robots.txt, pointing at the sitemap
│   └── sitemap.ts        # sitemap.xml for the single page
├── components/
│   ├── projects/         # Project showcase and its demos
│   │   ├── FireMap.tsx   # A year of model output on the map (Client Component)
│   │   ├── KarhutlaSpread.tsx # The featured project, full bleed
│   │   ├── LearningStyleQuiz.tsx # Questionnaire demo (Client Component)
│   │   ├── PalettePicker.tsx # Color picker demo (Client Component)
│   │   ├── ProjectRow.tsx # Any other project, beside its demo
│   │   └── ProjectText.tsx # Title, highlights, and links they share
│   ├── sections/         # Page sections, in page order
│   │   ├── About.tsx     # Prose introduction and the detail panel
│   │   ├── Contact.tsx   # Email, send and copy actions, other channels
│   │   ├── GitHub.tsx    # Public repositories from the GitHub API
│   │   ├── Hero.tsx      # Name, role, and the primary calls to action
│   │   ├── Leadership.tsx # HIMATIF roles and the context they share
│   │   ├── Projects.tsx  # Featured project, then the rest
│   │   ├── SkillWall.tsx # Skills linked to projects (Client Component)
│   │   └── Skills.tsx    # Technical skills, grouped by purpose
│   ├── site/             # Page shell
│   │   ├── MobileNav.tsx # Section menu below `lg` (Client Component)
│   │   └── SiteHeader.tsx # Sticky header: name, section links, GitHub button
│   └── ui/               # Design system primitives
│       ├── Button.tsx    # Button and ButtonLink
│       ├── Container.tsx # Page-width constraint
│       ├── CopyButton.tsx # Copy to clipboard with an announced result (Client Component)
│       ├── HalftoneEdge.tsx # Halftone seam around a black spread
│       ├── IndonesiaMap.tsx # Dot map, one plate at a time
│       ├── Panel.tsx     # Comic panel
│       ├── Section.tsx   # Section rhythm and heading
│       └── TagList.tsx   # Row of bordered labels
├── docs/
│   └── screenshots/      # README preview images, from the production build
├── lib/                  # Framework-agnostic helpers and shared data
│   ├── about.ts          # About-section prose and reference details
│   ├── cn.ts             # Class name joiner
│   ├── demos.test.ts    # Checks for the map data and both demos
│   ├── fire.ts          # Reads a day of the packed map data
│   ├── fire-peak.json   # The day the map opens on, generated
│   ├── github.ts         # Server-side GitHub API client, cached hourly
│   ├── google-font.ts    # TrueType Google Fonts for generated images
│   ├── leadership.ts     # Roles, organization context, and soft skills
│   ├── links.ts          # Shared attributes for links that open a new tab
│   ├── nav.ts            # Section list shared by the header and the menu
│   ├── palette.ts       # K-Means for the color picker
│   ├── projects.ts       # Project content, each figure from its repository
│   ├── site.ts           # Site identity: name, GitHub, email, LinkedIn, location
│   ├── site-url.ts       # Absolute site origin, from SITE_URL or Vercel
│   ├── skills.ts         # Skill groups, each entry with its source
│   └── vak.ts           # Questionnaire statements and scoring
├── public/               # Dot map, packed map data, and the picker's sample
├── scripts/
│   └── build-fire-map.py # Generates the map files from the predictions
├── eslint.config.mjs     # ESLint flat config
├── next.config.ts        # Next.js configuration
├── postcss.config.mjs    # PostCSS pipeline (Tailwind CSS)
├── tsconfig.json         # TypeScript configuration, `@/*` path alias
├── .prettierrc.json      # Prettier configuration
├── AGENTS.md             # Next.js-generated guidance for AI coding agents
├── CLAUDE.md             # Points Claude Code at AGENTS.md
└── Development Workflow & Progress Tracking.md # The 13-phase build plan
```

Each page section lives in `components/sections/`, and its anchor is listed in
`lib/nav.ts`. The icons and the link-preview image are
generated from files in `app/`.

## Getting Started

Requires Node.js 20.9 or later, the minimum for Next.js 16.

```bash
npm install
npm run dev
```

The development server runs at [http://localhost:3000](http://localhost:3000).

### Available Scripts

| Command                | Description                                        |
| ---------------------- | -------------------------------------------------- |
| `npm run dev`          | Start the development server                       |
| `npm run build`        | Create a production build                          |
| `npm run start`        | Serve the production build locally                 |
| `npm run lint`         | Run ESLint                                         |
| `npm run lint:fix`     | Run ESLint and apply fixable corrections           |
| `npm run typecheck`    | Type-check the project without emitting files      |
| `npm test`             | Check the map data and demo logic (Node.js 22.18+) |
| `npm run format`       | Format the project with Prettier                   |
| `npm run format:check` | Verify formatting without writing changes          |

## Environment Variables

The site builds and runs with **no environment variables**; both below are
optional.

| Variable       | Required | Purpose                                                                                                                                                                                                                                                                   |
| -------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GITHUB_TOKEN` | No       | Authenticates the GitHub section's API requests, raising GitHub's rate limit from 60 to 5,000 requests an hour. Recommended on Vercel, whose build machines share IP addresses.                                                                                           |
| `SITE_URL`     | No       | The site's absolute origin, e.g. `https://example.com`, used for the canonical link, Open Graph image, sitemap, and robots file. Defaults to Vercel's production domain on Vercel builds and to `http://localhost:3000` locally; set it once a custom domain is attached. |

Only public data is read, so a fine-grained token with read-only access to
public repositories is enough. Neither variable has a `NEXT_PUBLIC_` prefix, so
Next.js keeps both on the server and never bundles them into browser
JavaScript.

`lib/site-url.ts` also reads `VERCEL_PROJECT_PRODUCTION_URL`, which Vercel sets
on every build by itself; it is never added by hand.

Real secrets and API keys are never committed to this repository or written into
this README; `.env*` files are excluded via `.gitignore`.

## Deployment

The project deploys to [Vercel](https://vercel.com) without a configuration
file: Vercel detects Next.js and uses its default build.

1. **Create a GitHub token** (recommended). Vercel's build machines share IP
   addresses, and GitHub allows only 60 unauthenticated API requests an hour per
   address. A rate-limited build makes the GitHub section show its failure
   notice until the next hourly refresh. At
   `github.com/settings/personal-access-tokens`, generate a fine-grained token
   with repository access set to _Public repositories (read-only)_ and no other
   permissions.
2. **Import the repository.** In the Vercel dashboard, choose **Add New →
   Project** and import `MFDOOMs/Portofolio`. The project name becomes the
   default address, `<project-name>.vercel.app`, so choose the name you want in
   the URL. Leave the framework preset (Next.js), root directory, and build
   settings at their defaults.
3. **Add the environment variable.** Under **Environment Variables**, add
   `GITHUB_TOKEN` with the token as its value. `SITE_URL` isn't needed: Vercel
   supplies the production domain at build time.
4. **Deploy.** Afterwards, every push to `main` redeploys production, and
   pushes to other branches get their own preview URLs.
5. **Attach a custom domain** (optional) under **Settings → Domains**, then set
   `SITE_URL` to it and redeploy so the canonical link, sitemap, and link
   preview use it.

After the first deployment, check the live site:

- The GitHub section lists the repositories rather than its failure notice.
- `/robots.txt` and `/sitemap.xml` show the production domain, not `localhost`.
- `/opengraph-image` renders, and a link shared in a messaging app shows it.
- The header links, the Menu button, and Copy address work.

A production build can be verified locally first:

```bash
npm run build
npm run start
```

## Development Progress

- [x] Phase 1 — Project setup
- [x] Phase 2 — Design system
- [x] Phase 3 — Hero & navigation
- [x] Phase 4 — About section
- [x] Phase 5 — Skills section
- [x] Phase 6 — Projects section
- [x] Phase 7 — Leadership & experience
- [x] Phase 8 — GitHub integration
- [x] Phase 9 — Contact section
- [x] Phase 10 — Responsive & accessibility
- [x] Phase 11 — SEO & performance
- [x] Phase 12 — Final testing
- [x] Phase 13 — Vercel deployment preparation
- [x] Redesign, December 2026
