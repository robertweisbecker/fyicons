# Contributing to FYIcons

This guide covers the icon library, React package, and shadcn registry. Website development and deployment are documented in the [website contribution guide](apps/site/CONTRIBUTING.md).

## Set up the workspace

Use Node 24, as specified in [`.nvmrc`](.nvmrc). Run these commands from the repository root:

```sh
npm ci
npm run build:package
```

In a new Git worktree, run `npm run setup:worktree` instead of `npm ci`. It clones the dependencies of another worktree when they match `package-lock.json`, and runs `npm ci` when none match. A clone shares its disk space with the original on file systems with copy-on-write, such as APFS. When the work in a worktree is complete, delete its `node_modules` and `apps/site/.next`.

`build:package` compiles the React icons and TypeScript declarations and prepares the SVG files, metadata, and license in `packages/fyicons`. You do not need to start the website to work on the package.

The root package is private and manages the npm workspaces. The public library is in `packages/fyicons`; `registry.json` is the shadcn source registry. Vite is a development dependency for package consumer checks. For artwork and imports, see [Icon sources](docs/icon-sources.md). For package and registry builds and publication, see [Releases](docs/releases.md).

## Commits and pull requests

Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) for new commit subjects and PR titles:

```text
type(scope): describe the change
```

Use `feat` for additions, `fix` for corrections, and `docs` for documentation. Other supported types are `build`, `chore`, `ci`, `perf`, `refactor`, `revert`, `style`, and `test`. A scope is optional; useful scopes include `icons`, `package`, `registry`, and `release`.

```text
feat(icons): add navigation icons
fix(package): preserve SVG references
docs: explain color inheritance
chore(release): version packages
```

Mark a breaking change with `!`, such as `feat(icons)!: rename border icons`. Explain the migration in the commit body with a `BREAKING CHANGE:` footer and in the changeset.

The PR title check also accepts an optional leading `[codex] ` attribution marker for compatibility. New titles can use the plain format above. Existing commit history does not need to be rewritten.

Open a PR against `main` and describe the problem, result, and checks performed. Use the PR template's before-and-after section for visual changes. Prefer squash merging related work into one commit, with the reviewed PR title as its subject. The PR-title workflow checks titles; direct commits rely on this convention and review.

For changes to the published package or registry, add a changeset with `npm run changeset` and select `fyicons`. Contributor documentation does not need a package release. Changesets controls the version and changelog; commit prefixes do not publish packages. During `0.x`, use a patch for fixes and a minor for additions or breaking changes. See [Releases](docs/releases.md) for the release sequence.

Use the issue forms to report bugs, request icons, or suggest features. For bugs, include the affected version or source ref and a small reproduction when available.

## Coding agent hooks

The repository includes hooks for Claude Code (`.claude/settings.json`), Codex (`.codex/hooks.json`), and Cursor (`.cursor/hooks.json`). All three run the scripts in `scripts/agent-hooks/`. Keep rules in those scripts, not in the configuration files.

Before an edit or a shell command, the hooks block:

- Changes to generated files. The message names the command that rebuilds the file.
- Personal paths, Figma file URLs or keys, and private chat links in an edit or a `git commit`. Ignored files can contain this data. For reviewed public data, add `private-content: allow` to the line.

After an edit, the hooks format the file with Prettier if it is new or was already formatted at `HEAD`.

Install dependencies with `npm ci` to enable formatting. In Codex, trust the project, then review the hooks with `/hooks`. Codex skips new or changed hooks until you trust them. In Cursor, trust the workspace. Cursor can also import the Claude Code hooks and run them twice, which is safe.

The hooks help agents avoid mistakes, but they are not a security boundary. They do not check files that a shell command writes until a commit, or a file that one command both creates and commits. To scan complete files, run:

```sh
git ls-files -z | xargs -0 node scripts/agent-hooks/check-private-content.mjs
```

## Choose checks for the change

| Change                               | Checks                                                                                                                                                           |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Documentation                        | Check formatting, relative links, examples, and statements against the source. No build or full test run is needed.                                              |
| Icon sources, generation, or imports | Run `npm test`, `npm run check:icons`, and `npm run build`. These changes also affect generated website data. Commit the search data that the build regenerates. |
| Package or registry                  | Use the [release checks](docs/releases.md#release-checks).                                                                                                       |

Run `npm run test:package` for React icons, the browser element, SVG sources, import safety, generation, icon comparisons, and release notes. These tests are in `tests/package/`. Pipeline tests also check the generated catalog and preserved category rules.

Run `npm test` for both package and website tests when changing shared behavior. CI runs both suites. The [website contribution guide](apps/site/CONTRIBUTING.md#check-website-changes) covers site checks. Release consumer and icon-preview checks are documented in [Releases](docs/releases.md#release-checks).

`npm test`, `npm run test:site`, `npm run typecheck`, `npm run build`, `npm run build:package`, and `npm run verify:release` wait for each other, also when they run in different worktrees or clones on the same machine. A waiting command prints `Waiting for another command` and the command that runs. After 10 minutes it starts anyway. To start immediately, set `FYICONS_QUEUE=off`. CI does not use the queue.

For a focused icon check, use `npm run test:icons`. Those tests are also part of `npm test`; there is no need to run both for the same change. `npm run build:package` checks the package's TypeScript as part of compilation.

Icon comparison tests and PNG previews use the pinned Sharp dependency. `npm ci` installs its native renderer; no browser installation is required. This tooling is not included in the published package or website bundle. For visual review, open the HTML report in an existing browser. Browser antialiasing can differ from the generated PNGs.

Use temporary fixtures to test observable behavior and actual generated output. Do not duplicate production logic in tests.

Keep automated tests focused on data integrity, public behavior, and real regressions. Test shared behavior once with a small fixture. Avoid assertions that repeat static configuration, incidental class names, copy, or third-party behavior. Use build and browser checks for small presentation changes. Extend an existing test when it already covers the same contract.

Use Prettier on the files you edit. For example:

```sh
node_modules/.bin/prettier --check AGENTS.md CONTRIBUTING.md
git diff --check
```

Do not format generated TSX files by hand. Examine the working diff after a build because generation can change tracked files.
