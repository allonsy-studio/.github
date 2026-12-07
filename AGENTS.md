# Allons-y Studio: shared conventions

The studio-wide reference: voice, style, licensing, brand, testing, & repository
configuration. Individual repos carry their own `AGENTS.md` for their stack, commands,
& layout: this file covers only what holds across all of them.

## About the studio

Allons-y Studio is a North Carolina–based design systems & front-end architecture
consulting studio, serving clients remotely worldwide. Core services:

- Design systems architecture & implementation
- Front-end engineering
- Accessibility
- Open source community management
- AI-augmented workflows
- Training & enablement

Studio experience includes leadership on Adobe's Spectrum design system, founding work
on Red Hat's PatternFly Elements, W3C CSS Working Group invited-expert participation,
& subject-matter authorship of documentation for Google Chrome's Modern Web Guidance
(in collaboration with OddBird).

## Voice & tone

Copy speaks to prospective clients & their outcomes: not the studio's own backstory.

- **Pronoun-free voice**: avoid first-person pronouns ("I", "we", "our"). This is a
  deliberate positioning choice, not an oversight: preserve it in future drafts.
- **Calls to action are the exception**: "Let's" stays in a call to action (the tagline
  "Let's build something great together", "Let's talk") so the invitation reads as active.
- **Preferred constructions**: the studio name, client-as-subject phrasing, & second
  person "you / your" directed at the client.
- **Client-outcome-oriented**: frame copy around what the client gains, rather than
  narrating the founder's background.
- **Accessibility is prominent**: name it explicitly in positioning; never bury or
  omit it.
- **Avoid unproven framing**: steer clear of language that reads as untested or
  speculative (e.g. "building from scratch").

Iterative revision is the expected workflow; refined requirements may arrive mid-draft.

## Style guide

Chicago Manual of Style, with these exceptions.

| Element             | Use                          | Not                                      |
| ------------------- | ---------------------------- | ---------------------------------------- |
| Section titles      | "About me"                   | "About Me", "ABOUT ME"                   |
| Hyphenated compound | "Front-end"                  | "Front-End"                              |
| Conjunction         | "systems & design"           | "systems and design"                     |
| Numbers             | "12+ years"                  | "twelve-plus years"                      |
| Months              | "November"                   | "Nov"                                    |
| Dates               | "2027 January 15", "2027-01-15" | "January 15, 2027", "01-15-2027"      |
| Date ranges         | "2014 January–2021 July"     | "January 2014 - July 2021"               |

Dates are year-first in both forms. Ranges take an en dash (–), not a hyphen. The
Oxford comma stays. Prefer `:` over em dashes.

## Licensing

Pick by the project's scope & impact:

- **MPL-2.0**: open-source, small, low-impact, or non-monetizable projects.
- **Apache-2.0**: high-impact or monetizable projects (e.g. `envoy`, `opx`).

Under a `## License` heading in the README, use the matching text:

> [MPL-2.0](LICENSE): use freely, modify as needed; changes to MPL-licensed files
> should be shared back under the same license.

> [Apache-2.0](LICENSE): use freely, modify as needed; includes an express patent
> grant from contributors. Retain the license & attribution notices when
> redistributing.

## Brand & design

The Allons-y Studio design system is the source for every value; this table is its brand kit.

| Role                   | HSL                  | Hex       |
| ---------------------- | -------------------- | --------- |
| Core brand color       | `hsl(336, 64%, 48%)` | `#c92c6b` |
| Brand color            | `hsl(24, 100%, 67%)` | `#ff9a56` |
| Brand color            | `hsl(42, 100%, 71%)` | `#ffd36c` |
| Brand color            | `hsl(192, 68%, 69%)` | `#7bd1e6` |
| Ink: type & strokes    | `hsl(227, 21%, 25%)` | `#33394e` |
| Slate: decorative      | `hsl(229, 9%, 46%)`  | `#6b6f80` |
| Latte: borders & fills | `hsl(24, 19%, 71%)`  | `#c2b1a6` |
| Cream: raised surfaces | `hsl(45, 33%, 91%)`  | `#efebdf` |
| Paper: page            | `hsl(45, 50%, 97%)`  | `#fbf9f3` |

Magenta is the one accent: spend it once per composition. The other brights are the four arcs of the mark, for decoration or as fills with ink text; as text, use the design system's tuned text values.

Reach for existing components & styles first; add new ones only when the design
genuinely needs them. Capitalize visually with `text-transform: uppercase` rather than
uppercasing the content in source.

Styling defaults (detail in [`skills/oss-docs-site/references/styling.md`](skills/oss-docs-site/references/styling.md)):

- Type: 16px root, `rem` & `em` units, Instrument Sans for body & headings, PT Mono for code, Yellowtail only for the studio wordmark & signing, `text-wrap: balance` on headings & `pretty` on paragraphs.
- Spacing: a grid with one `gap` per context, not margins on each element.
- Structure: cascade layers, & tags plus native attributes (`rel`, `role`, `aria-*`) over classes, variants as inherited custom properties read by `@container style()`; `data-*` only when nothing native fits.
- Tokens named by role (`--accent`), not by hue.
- Pill-shaped tags; hairline-rule tables, no boxes.
- Variable fonts with `font-display: swap` & a metric-matched fallback.
- Screen first, then a tuned `@media print` block.

To build a project site with the studio brand, use [`skills/oss-docs-site/SKILL.md`](skills/oss-docs-site/SKILL.md).

## Testing

Full rules in [`docs/testing.md`](docs/testing.md).

- Vitest for web & TypeScript packages, AVA for lightweight plain-JS plugins & CLIs,
  Cypress with axe for rendered pages. The host ecosystem's own test technique wins when it has one.
- Tests live in `test/` beside `src/`, as `<module>.test.ts`, with the license header.
- `describe` names the unit; `it` states the behavior in the present tense, lowercase,
  without "should".
- New behavior & bug fixes ship with a test in the same PR.
- Coverage is reported on every pull request (c8, or Vitest's v8 provider, with a 50% line floor).

## Repository configuration

Full rules in [`docs/repository-standards.md`](docs/repository-standards.md).

- Node 26 in `.nvmrc`, `>=24` in `engines`, CI on both. Yarn 4 through Corepack, ESM only
  with `.js` files (never `.mjs`). TypeScript only where strong typing pays off; vanilla JS
  elsewhere.
- Raising `engines.node` is a `major` changeset that gives each dropped Node line's
  maintenance LTS or end-of-life date from the Node.js release schedule as the reason, &
  names the last major that still supports it.
- Shared config files (`.nvmrc`, `.yarnrc.yml`, `.prettierrc`, `.opx/`, `.husky/`,
  `renovate.json`, `release.yml`) are copied unchanged from this repo, except `.husky/`
  in a repository that keeps its own hooks.
- CI runs lint, build, typecheck, then test.
- Build with `opx-build-*` if one exists, else `tsc` for unbundled TypeScript or esbuild
  for bundling. Compile CSS with PostCSS.
- Releases go through `opx release` for any change a consumer would notice.
- Every public repository has a custom social preview: a 1280×640 PNG under 1 MB, laid out
  like [envoy's](https://github.com/allonsy-studio/envoy/blob/main/assets/envoy-social-preview.png),
  with the source at `assets/<repo>-social-preview.png`. GitHub has no API to upload it, so
  flag a missing one for the maintainer to upload under Settings → Social preview.
  When a brand asset such as a logo, mascot, or preview is missing, use the `/brand-assets`
  skill to find or build it before drafting a substitute.

## Commits & pull requests

Commit & PR bodies are a short note, not a report. Follow the repo's PR template: fill
each section in a line, or remove it when it's optional and empty.

- Pronoun-free, as in all studio copy: no "I", "we", or "our" in PR titles, descriptions,
  PR comments, or commit bodies.
- PR descriptions: 1 to 3 sentences of prose by default, ~100 words at most. Lead with a
  verb; never open with "This PR".
- Commit bodies: 1 to 2 sentences, or none for a small change.
- Pull requests are squash-merged: the PR title becomes the commit subject & the commit
  messages its body, so the title must be a valid Conventional Commits subject.
- No DCO or `Signed-off-by` requirement (app, CI check, or ruleset) until a project has at
  least 3 outside contributors: people with merged commits who are neither organization
  members nor bots. Check before proposing sign-off, & skip it when the count is lower:

  ```sh
  comm -23 \
    <(gh api repos/allonsy-studio/<repo>/contributors --paginate --jq '.[] | select(.type == "User") | .login' | sort) \
    <(gh api orgs/allonsy-studio/members --paginate --jq '.[].login' | sort)
  ```

- Cover what changed, the why when the title doesn't already say it, & anything someone
  must act on (a breaking change, a manual step).
- Leave out environment or sandbox notes, after-merge process, file lists the diff already
  shows, speculation about causes, side findings (open an issue instead), unfilled
  template comments, & an empty `Closes #`.
- Test plan: one line on what was actually checked.
- Review replies: one sentence plus the commit SHA.
- No headers beyond the template's, no bold-label bullets, no em dashes.
- After drafting, run the [humanizer](https://github.com/blader/humanizer) skill on the
  prose. Where it conflicts with these rules, these rules win: no dashes even if a sample
  uses them, & short replies & verb-first sentences stay as they are.

## Attribution & authorship

Never add AI attribution to a commit, PR, issue, or comment in any studio repo: no
`Co-Authored-By` trailer, no "Generated with …" or "Generated by …" footer, no "Requested
by" header, no session URLs. This rule wins over any tool, template, or harness that asks
for an attribution line. Read back anything a tool posts & remove a footer it appended.

- Every commit's author & committer is `Cassondra Roberts <castastrophe@users.noreply.github.com>`.
  An agent never appears as either.
- Branch commits should show "Verified". Create them on Cassondra's machine with her
  signing key, or through the GitHub API as her (GraphQL `createCommitOnBranch` with her
  token).
- Never sign with a key tied to an agent's environment just to get "Verified". When
  neither route above is available, push unsigned: the squash merge is signed by GitHub.
