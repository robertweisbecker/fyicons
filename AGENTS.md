# Agent guidance

FYIcons is an MIT-licensed 16 × 16 SVG icon library: the npm package `packages/fyicons`, the shadcn source registry `registry.json`, and the website `apps/site`. The root package is private.

## Sources and generated files

- Edit artwork in `icons/*.svg`, icon metadata in `icons/manifest.json`, and category rules in `apps/site/public/icon-categories.json`.
- Regenerate these files instead of editing them: `packages/fyicons/src/`, `registry.json`, `apps/site/src/icons/registry.ts`, `apps/site/src/data/{catalog-runtime,catalog-summary,icon-releases,search-synonyms,similar-icons}.json`, and `apps/site/public/icon-categories.schema.json`. The pre-edit hook names the command that rebuilds each one. Builds also rewrite them, so inspect the diff after a build.

Read [Icon sources](docs/icon-sources.md) before you change icons, imports, or generation scripts. It holds the rules that protect the published output. In short: keep SVG bytes, geometry, the viewBox, and instance-safe ID references unless the task changes artwork; import only through the shared normalizer, never with per-icon settings; turn visible foreground paint into `currentColor` but keep mask and clip paint; and leave every file unchanged when an import rejects its input.

## Private data

The repository is public, and so is anything committed under a dot-directory such as `.agents/`. Keep personal machine paths, private chat links, credentials, account procedures, and Figma file links or keys out of commits, release attachments, and CI artifacts. Put sync reports, release preparation notes, audits, plans, and website investigation notes under the ignored `artifacts/` directory (for example `artifacts/icon-sync-YYYY-MM-DD.md` and `artifacts/plans/`), and do not force-add them. Those files record past work; they are not instructions for new work.

## Guides

Read a guide when the task needs it:

- [Contributing](CONTRIBUTING.md): package setup, checks, commit and PR conventions.
- [Website contributions](apps/site/CONTRIBUTING.md): website setup, checks, lint rules, UI conventions, and deployment.
- [Icon naming](docs/naming.md): names for new or renamed icons.
- [Artwork conventions](docs/artwork.md): pixel snap, styles, mirrored pairs, and optical adjustments.
- [Icon sources](docs/icon-sources.md): generation, imports, identity, dates, and categories.
- [Releases](docs/releases.md): package boundaries, changesets, diff reports, and publication.

## Making changes

Use Conventional Commits for commit subjects and PR titles. Changesets, not commit messages, set package versions and release notes, so consumer-facing changes and migration steps go in a changeset.

Give exactly one release-impact label to a PR that can change the package's SVG or React output: icons, package source and its registry copies, and the scripts that import, optimize, generate, or build them. During `0.x`, use `minor` for additions and breaking changes and `patch` for fixes. Other PRs, such as website, hook, test, CI, and documentation changes, need no label, changeset, or version. Label a version PR with its planned bump, and keep the label in step with the PR's scope.

Add a test only when it would catch a plausible bug that the existing tests miss. Redundant tests slow CI and review without protecting behavior; [Contributing](CONTRIBUTING.md#choose-checks-for-the-change) describes what the suites cover.

Run the checks that the contributing guides list for the behavior you changed. Documentation-only changes need no build or tests, and a passing check needs no rerun unless something changed after it. Other agents can share the machine, so do not run several installs, builds, test suites, or dev servers at the same time. The root `test`, `typecheck`, `build`, and `verify:release` scripts wait for each other across worktrees. When one prints `Waiting for another command`, let it wait or run it in the background; do not bypass the queue. If you notice a real problem or duplicated logic near your change, you can fix it or combine the logic. List those cleanups apart from the requested change in the final report. Before you finish, stop the dev servers and background jobs that you started, delete the temporary files that you created, and run `git diff --check`.

In a new worktree, install with `npm run setup:worktree`, not `npm ci`. You can edit files, build artifacts, and create disposable test fixtures without asking. Publishing, changing remote settings, and destructive Git operations need the user's explicit go-ahead. In the final report, say what changed, which checks ran, and what is still open.

## Documentation

Keep the READMEs and `apps/site/src/data/README.txt` for library users, `CONTRIBUTING.md` and `docs/` for the library and icon pipeline, and website development in `apps/site/CONTRIBUTING.md`. Document the installation methods and behavior that exist. Write roughly 75% [ASD-STE100 Simplified Technical English](https://www.asd-ste100.org/): short active sentences, direct instructions, and one term for one concept. Natural phrasing and examples are fine where they read better; this is a writing target, so do not claim formal STE compliance.

## Accessibility

A visible control does not need to be 44 × 44 px; its tappable area can include padding and surrounding space. Do not report a smaller visible button as an accessibility failure.
