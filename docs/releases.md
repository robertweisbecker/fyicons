# Releases

## Package boundaries

The release line starts at `fyicons@0.1.0` under MIT. The root workspace stays private. The publishable package is [`packages/fyicons`](../packages/fyicons/).

React is the package's only runtime peer dependency. The tarball contains ESM modules, TypeScript declarations, a browser bundle, SVG files, metadata, documentation, and the MIT license. Website code, fonts, catalogs, and the dynamic icon registry stay outside it.

Generated React sources are in `packages/fyicons/src/`. The package builder uses the same prepared source as the website generator. Each icon has a module and declaration in `dist/icons/`. `dist/index.js` supplies named exports. Icon modules have no `use client` directive. They can render on the server, including under an async parent. Keep `useId` for instance-safe references. Consumers use their own Client Components for event handlers or refs.

Package `dist/`, `svg/`, `manifest.json`, and the copied `LICENSE` are generated and ignored by Git. Package metadata keeps the source date version and adds `packageVersion`. The root [`LICENSE`](../LICENSE) is also included in SVG ZIP downloads.

The optional `fyicons/client` entry exports `FyiProvider` and provider-aware wrappers around the same icons. In the npm package, `dist/client.js` re-exports each wrapper from its own module in `dist/client/`. This lets bundlers load the artwork for the imported icons. The public client entry and the provider carry the `use client` directive. The regular entry and shadcn items remain context-free and do not import the provider runtime.

`dist/fyicons.js` is the browser bundle. It is one classic script for pages without React or a build step. It contains the artwork of every icon and defines the `fy-icon` element. The package builder writes it from the same prepared icons and from the element source in `scripts/lib/browser-element-runtime.js`. CDNs that mirror npm serve the file by its path, so it is not in `exports`. The package declares no side effects, and this file defines a global element.

The script keeps each SVG in a separate shadow root. This scopes masks, clips, and local references to the icon that owns them. The builder stores the common root once and keeps other SVG roots intact. The element exposes the SVG as `part="svg"`. Manifest aliases supply search hints for missing names. Only current names draw an icon.

## Build artifacts

```sh
npm run build:package
npm run generate:registry
npm run check:registry
npm run pack:package
```

`pack:package` builds first, then writes a tarball and `pack.json` file list to `artifacts/package/`. A direct `npm pack --workspace=fyicons` builds through `prepack`.

The generated root [`registry.json`](../registry.json) defines the shadcn source registry. Each item includes its icon, `base.tsx`, `types.ts`, and `LICENSE`. Targets use the consumer's `@components` placeholder. A pinned Git revision keeps these files together.

The [GitHub registry format](https://ui.shadcn.com/docs/registry/github) reads this file and its source files directly. It needs no server, `/r/` endpoint, or separate item JSON files. Keep one item per icon for selective installation. Each item lists explicit file paths; the CLI does not expand a `*` in a file path.

`generate:registry` updates the source registry. `check:registry` checks generated content and runs the pinned CLI's `registry validate` command. Both commands validate all items and source paths without building item JSON files.

Use `npm run build:registry` only when you need standalone JSON artifacts. It runs the official `shadcn build` command and writes `artifacts/registry/`. These artifacts are optional. Versioning and release checks do not build or upload the full JSON registry. The website build stays separate.

After publishing the registry source, replace `<ref>` with its release tag or full commit SHA. Run these commands from a separate React consumer project:

```sh
npx shadcn@latest registry validate 'robertweisbecker/fyicons#<ref>'
npx shadcn@latest view 'robertweisbecker/fyicons/sun#<ref>'
npx shadcn@latest add 'robertweisbecker/fyicons/sun#<ref>'
```

Test that GitHub install before documenting the release as available. Local source validation does not test GitHub access or prove that the files were committed and pushed. Keep shared files in each icon item so they use the same revision; refs do not carry over to separate registry dependencies.

## Compare icons

```sh
npm run diff:icons -- --base <base-commit-or-tag> --head <head-commit-or-tag>
```

Use the PR merge-base for a review and the previous release tag for release notes. For the first-release inventory, use:

```sh
npm run diff:icons -- --base empty --head HEAD --output artifacts/initial-release
```

The command resolves refs to full commit SHAs. Reports exclude working-tree edits. Prepare the final comparison from the approved source commit.

Each report includes standalone HTML, `changes.json`, and `summary.md`. It tracks additions, removals, names, exports, aliases, metadata, name reassignments, category rules, and generator hashes. An opaque source identity and component IDs establish identity. Older file keys are converted to the same identity before comparison. Reports omit private source links and export scope, including data from older commits. Similar geometry does not establish a rename.

SVG-byte changes and pixel changes are separate results. The pinned Sharp renderer creates PNGs at 16 and 64 px on light and dark backgrounds. `npm ci` installs the renderer; no browser download is required. Each report records the Sharp, libvips, and librsvg versions. Both sides use the same renderer. Preview foreground colors follow the background theme, with the same paint conversion as React icons. Masks, gradients, and transparent paint keep their source values. Source byte checks keep the original colors. This does not compare React output or promise identical antialiasing in Figma or every browser. The HTML embeds PNG images; it does not execute raw SVG. External SVG resources, scripts, animation, and text are rejected.

Pixel counts and the `pixels-changed` flag remain exact. A separate review priority groups subtle raster differences and SVG-only edits for review. It marks a view as significant when at least one pixel per 16 × 16 area changes by 64 or more, or four pixels per area change by 32 or more, on the 0–255 channel scale. The report uses the highest priority from all four views and records the exact counts. This heuristic cannot prove why an icon changed: rounding, antialiasing, optimization, and small intentional edits can appear in the same group. Review the SVG diff and previews, including borderline changes.

Each icon card shows both sizes in one view, with the overlay first. On a narrow screen, the 16 px render shows at 2× and the 64 px render at 1×; on a wide screen, both show at 2×. Pixels are not smoothed. Filter chips select the visual change type or the approval state. The overlay uses pink for the old icon and blue for the new icon, each at 50% opacity. Each card has an Approve checkbox. Approvals stay in the browser for one base and head pair; they are not part of the report files. Copy approved puts a plain-text list of approved and not-approved icons on the clipboard for handoff to an agent. Added and removed icons have no pixel comparison. Keep reports outside the website build and package tarball.

### Review icons in a pull request

The [icon preview workflow](../.github/workflows/icon-preview.yml) produces before-and-after PNGs after each push to a pull request that changes icon sources, category rules, the package, or the scripts that build or compare them. Website-only pull requests skip it and get no icon comments; the workflow's `paths` list sets the scope. For branches in this repository, a [separate publisher](../.github/workflows/icon-preview-comment.yml) updates a summary and separate bot comments for additions, updated artwork, subtle rendering or SVG-only changes, renames, removals, and metadata changes. New icons and both visual-change groups show images at 16 and 64 px on light and dark backgrounds. Each artwork preview puts the overlay first when pixels differ, then the 16 px before/after pair, then the 64 px before/after pair. The overlay uses 64 px where available; pink shows the old icon and blue shows the new icon, each at 50% opacity. Comments keep only names, counts, and a summary with revision and artifact links. Renames without artwork changes, metadata-only changes, and removals appear as text lists. Renamed exports appear together. Large groups span numbered comments to stay below GitHub’s size limit. Every icon remains included. Existing comments update in place; unused bot pages are removed after an update. Each comment compares the PR merge-base with its current head; outdated runs do not replace a newer report.

Images live on the separate `codex/icon-previews` branch and use immutable commit URLs. They do not enter the website or npm package. No HTML hosting or artifact download is needed to view the comment. The interactive HTML report remains in the release-check artifact.

Rendering has read-only permissions. The publisher runs trusted default-branch code, validates the report and PNGs as data, and installs no dependencies. Only it can write preview images and PR comments. Fork PRs still produce a read-only artifact but do not publish a comment. No personal token or additional repository settings are needed. The publisher workflow must be on the default branch before it can run.

For a local preview bundle, add `--pr-preview` to `diff:icons`. This writes PNGs and a public manifest under `artifacts/icon-diff/pr-preview/` without publishing them.

### Compare bundle sizes in a pull request

The [bundle-size workflow](../.github/workflows/bundle-size.yml) compares the PR merge-base with its current head. A [separate publisher](../.github/workflows/bundle-size-comment.yml) updates one bot comment with before-and-after sizes, gzip sizes, and percentage changes. Values above 1 KB use decimal KB (1 KB = 1,000 bytes) with two decimal places, including size changes. The JSON report keeps exact byte counts. It runs for open PRs in this repository after each push that can change the package: icon sources, `packages/fyicons`, the root `package.json` or `package-lock.json`, or the scripts that build or measure the package. Website-only PRs get the [website page size report](../apps/site/CONTRIBUTING.md#deploy-the-website) instead. To measure an existing PR, run **Bundle size** from the Actions tab on `main` and enter its PR number.

The SVG row sums the published SVG files, with each file compressed separately at gzip level 9. It is not the ZIP download size. The React rows measure separate minified ESM bundles for all exports of `fyicons` and `fyicons/client`. React and its JSX runtime remain external. These totals exclude declarations, source maps, metadata, and documentation. Consumers that import a subset of icons can receive smaller bundles through tree shaking.

The `dist/fyicons.js` row measures the standalone browser script as shipped and with gzip level 9. A revision without the script has a size of 0 B. The script adds no bytes to the React entry points.

Both revisions use the same Node and Rolldown versions. Each revision builds with its own lockfile. The workflow summary and downloadable JSON report record the fixed revisions and exact measurements. The comment is informational; size growth does not fail a PR.

Measurement has read-only permissions. The publisher runs default-branch code without installing packages, validates the downloaded JSON, and checks that the PR still has the measured head and base. It does not execute code from the PR or artifact. Fork PRs do not publish size comments.

## Prepare release notes

```sh
npm run changeset:icons -- --report artifacts/icon-diff/changes.json
npm run changeset
npm run version:packages
```

Use `changeset:icons` to draft notes from a fixed comparison. It selects a minor release for additions, removals, or name and export changes. Other changes use a patch release. Review the version type, text, and migration steps. Use `changeset` for API or generator changes that need separate notes. The report command does not overwrite an existing changeset.

Keep changelogs and release notes focused on user-visible changes. Use neutral, high-level wording for security and privacy maintenance. Leave internal incident details, private identifiers, and unnecessary implementation specifics in ignored local reports. Keep breaking changes, migration steps, and required upgrade actions explicit.

Use normal `0.x` versions. Use patch changesets for fixes and minor changesets for additions or breaking changes during initial development. State breaking name changes and migration steps explicitly. `version:packages` runs Changesets, then updates the lockfile and source registry.

Prerelease mode is off. A commit does not require a release. Keep pending changesets until you are ready to publish, then run `npm run changeset -- status` to review them. Run `version:packages` once for that release. If a check or upload fails after versioning, fix the problem and resume the same candidate; do not increment the version just to retry.

## Names and renames

An icon name is public API. It becomes the React export, the `fyicons/icons/*` path, the SVG file name, the `fy-*` class, and the shadcn item. The [naming rules](naming.md) define new names.

- Ship renames in one batch per release, so consumers migrate once. Map each old name directly to its final name; do not chain renames across releases.
- When a rename affects a category rule that names the icon, update the rule in the same change.
- A name that moves to a new drawing is not a rename. List it in the changeset under updated artwork, the same as a redraw.
- Before 1.0, a minor release can remove or rename a name when its changeset gives migration examples. After 1.0, keep the old name as a deprecated export of the new icon for one major version, or rename it only in a major release.
- After 1.0, do not change the `FyiProvider`, `fy-`, and `fyicons` spellings.

## Release checks

```sh
npm run check:icons
npm run check:registry
npm test
npm run typecheck
npm run verify:release
```

`verify:release` builds and packs the package, validates the source registry, and installs the tarball in temporary consumer projects. It checks that SVG exports add the default classes and otherwise preserve the source bytes, and that the license text is exact. It tests React 18 and 19, server rendering, hydration, refs, event handlers, and accessible names. It runs the browser bundle and checks that each icon draws the markup of its SVG file. It also tests NodeNext and Bundler declarations, Vite tree shaking, shadcn installs with a custom alias, and a production Next.js build.

The registry fixture uses shadcn's source loader for two icons. It writes two temporary payloads for the CLI install test. This checks source resolution, shared files, license text, and installation without building all item JSON files. A real GitHub install remains a separate publication check.

The Next.js fixture covers an async Server Component and a Client Component. Its tests make sure that title IDs are unique and static icons create no client references. These checks need network access for public dependencies. They do not need an account and do not publish. `artifacts/verification.json` records the tarball integrity and consumer results.

After generating the icon report, open its HTML file in an existing browser. Review the 16 px and 64 px images, before/after overlays, and light/dark backgrounds. For report UI changes, also check search, filters, approvals, the Copy approved action, keyboard access, and the layout on narrow and wide screens. Automated tests cover report data and image generation; browser review is a separate manual check.

[The verification workflow](../.github/workflows/release-prep.yml) runs these checks and uploads artifacts with 14-day retention. It has read-only repository permissions. Vercel deploys the website separately.

## Publish a release

Local preparation does not authorize publication. Obtain explicit approval to publish, or follow an existing instruction to publish when the checks pass. Use either manual publication or the configured release workflow for a given version.

For a manual release:

1. Review the pending changesets and run `npm run version:packages` once. Check the version, changelog, lockfile, and source registry.
2. Commit and push the intended release changes. Follow the branch rules and wait for checks on that exact commit.
3. Run the release checks and `npm run build`. Compare the previous published release tag with the release commit, then open the HTML report in an existing browser. Review the images, migration notes, package file list, and tarball integrity.
4. If a check changes tracked files, review and commit those changes. Repeat the affected checks on the final commit. Keep the checked tarball unchanged after this step.
5. Publish that tarball with `latest`. Replace `<version>` with the version you verified:

   ```sh
   npm publish ./artifacts/package/fyicons-<version>.tgz --access public --tag latest --ignore-scripts
   ```

6. Confirm that the exact version is public, `latest` points to it, and its `dist.integrity` matches the checked tarball. An accepted upload alone does not confirm public availability.
7. Create and push `fyicons@<version>` at the verified commit. Create its GitHub release from the reviewed notes. Attach the tarball and public icon comparison files. Review attachments for local paths and private information; upload selected files, not the whole `artifacts/` directory.
8. Install the public npm version in a fresh consumer project outside the workspace. Test the shadcn GitHub install from the same release tag, including shared files and the license.
9. Test the plain HTML example with the exact published version in the jsDelivr URL. Check that `window.FYIcons.version` matches that version and that the icon appears.

Never use publication as a readiness check. Keep existing published versions and tags unchanged. A correction to a published package needs a new version.

### Generated release history

`npm run version:packages` also updates `apps/site/src/data/icon-releases.json`. Include that generated file in the version PR; release verification checks it for drift. Version-PR verification and the publishing job also run `npm run verify:site-release` after building the site. This blocks publication if the current release notes or icon release metadata are missing. Fetch the `fyicons@*` release tags before preparing a version. The [website guide](../apps/site/CONTRIBUTING.md#icon-release-history) explains how the site uses and verifies this history.

## Release automation

[The release workflow](../.github/workflows/release.yml) uses the official Changesets actions. It runs from `main`. It stays disabled until the repository variable `RELEASE_AUTOMATION_ENABLED` is `true`.

The workflow has four jobs:

1. Select whether to create a version PR, publish, or stop. Normal versions use the npm `latest` tag.
2. Create or update a version PR with `version:packages`. This keeps the changelog, workspace dependencies, lockfile, and source registry together. Request the read-only verification workflow on that PR's exact commit.
3. Run the tests, site build, consumer checks, and visual comparison. Pack the library and upload the results. This job has read-only repository permissions.
4. Publish the packed files from the `npm` environment after the checks pass. This job has OIDC permission. It does not build packages or run install scripts. Changesets creates the release tags and GitHub releases.

Reviewing and merging the version PR is the release approval. Review the version, changelog, migration notes, and verification results before merging. After that merge, the workflow checks and packs the merged commit, then publishes automatically. The `npm` environment limits publication to `main`; it must not require another reviewer approval or a wait timer.

Preparation does not activate this flow. Keep `RELEASE_AUTOMATION_ENABLED` unset or `false` while preparing workflow changes. Do not version packages, dispatch the release workflow, or change remote settings as a readiness test.

Before enabling automation:

1. Complete and verify the approved first publication.
2. Create a GitHub environment named `npm`. Use **Selected branches and tags** with one **Branch** rule for `main`. Do not add a tag rule, required reviewers, a wait timer, or another approval rule. Keep the repository's PR review rules for `main`.
3. When an automated release is ready, add a GitHub Actions trusted publisher in the npm package settings. Select this repository, workflow `release.yml`, and environment `npm`. Allow direct publication with `npm publish` for the Changesets publish action. Use [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/). No npm token is stored in the repository.
4. Enable the repository setting that allows GitHub Actions to create and approve pull requests. Changesets uses it to create release PRs; the release workflow does not approve them.
5. Confirm the first four settings live. When activation is authorized, set `RELEASE_AUTOMATION_ENABLED` to `true`. The next push to `main`, or an explicitly authorized run from `main`, can create a version PR or publish an unpublished version.

Check npm's current trusted-publisher validation and expiry requirements before activation. A workflow run with no package to publish does not verify the trust relationship. Complete this setup when an approved automated release is ready. Check the npm version, tag, and provenance after that release.

The version action uses the short-lived `GITHUB_TOKEN`. GitHub can place the resulting PR workflows in an approval-required state. To avoid that extra decision, the version job explicitly dispatches only [the read-only verification workflow](../.github/workflows/release-prep.yml). It resolves the PR number returned by Changesets, checks that both branches belong to this repository and target `main`, and dispatches the Changesets version branch with its exact head and base SHAs. Verification fails before checkout if the branch has moved. No personal token or GitHub App credential is needed. See [GitHub's workflow triggering rules](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow).

Use the successful `verify` check on the current version-PR commit before merging. Other PR workflows, such as inline icon previews, can still wait for GitHub's workflow approval; the dispatched release verification includes the package checks, TypeScript, site build, consumer checks, and comparison artifact. If checks are required by a branch rule, confirm that the rule accepts this verification check. If the version branch moves before dispatch, rerun the release workflow from `main` to request checks on the current PR commit. That workflow can also publish in publish mode, so use it only after activation and within an approved release cycle.

Local checks cannot verify the npm trust relationship or GitHub environment rules. Confirm those settings before enabling the workflow. Account settings and the first publication require maintainer authorization.
