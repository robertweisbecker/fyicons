# Website contributions

This guide covers the private website workspace in `apps/site`. For icon artwork, the React package, or the shadcn registry, use the root [Contributing guide](../../CONTRIBUTING.md). Follow its commit, PR, formatting, and test conventions for website changes too. Website-only changes do not need a package changeset.

All paths and commands below are relative to the repository root.

## Set up the website

Use Node 24, as specified in [`.nvmrc`](../../.nvmrc):

```sh
npm ci
npm run dev
```

`dev` generates the icons, builds the icon package, and starts Next.js at http://localhost:3000. Next.js also prints a network address. Use it to open the site on another device on the same network. After an SVG edit during a running development session, run `npm run generate:icons` again.

`npm run build` generates the icons, builds the icon package, checks TypeScript, and exports the static website to `apps/site/out/`. `npm run preview` serves that export at http://127.0.0.1:4173. For a TypeScript check without a full site build, use `npm run typecheck`.

Website dependencies and Next.js settings stay in `apps/site`. The site imports the built icon package through its public exports. Its generated catalog lookup registry is `apps/site/src/icons/registry.ts`; do not edit it by hand.

## Check website changes

For website behavior, run `npm run test:site` and `npm run build`. Check affected screen widths, keyboard controls, accessible names, and browser errors. Use the static preview to check exported routes.

`tests/site/` protects finding and inspecting icons, copying SVGs, downloading individual icons and selections, working links, saved preferences, and catalog integrity. Its DOM helpers are in `tests/site/helpers/`. `npm run test:site` builds the icon package first because the site imports it. Category source validation and release-history generation tests live in `tests/package/`. Run `npm test` for both suites when changing shared behavior.

Add a test when a failure would block a core user task or damage saved data, downloads, or private-source boundaries. Extend existing coverage when possible. A UI fix does not need a new regression test by default. Check scroll highlighting, gesture details, animation, and layout in the browser. Do not copy current category assignments or historical release IDs into expected results.

The DOM tests exercise production controls and capture clipboard and download output. They do not verify browser layout, native keyboard activation, or Next.js route transitions. Keep the static build checks and browser checks below; a passing DOM test is not evidence that those behaviors work.

For changes to the ZIP README or archive contents, run `node --test tests/site/icon-archive.test.mjs`. Tests use temporary fixtures and in-memory archives. Verify ZIP contents with tests; do not use browser download controls or Save As dialogs for verification.

Documentation-only changes need formatting, relative-link, and source checks. They do not need a build or full test run.

## Change the website

### Source layout

All paths in this list are in `apps/site/src/`.

- `app/`: routes. A `page.dev.tsx` file is a development-only route.
- `components/ui/`: the shared controls.
- `components/browser/`: the icon browser at `/icons/`, including the inspector.
- `components/site/`: the header, footer, shell, and global search.
- `components/docs/`: documentation navigation and examples.
- `components/`: components that more than one of these areas uses.
- `home/`: the homepage. `examples/`: the `/examples/` page.
- `prototypes/`: internal studies for the development-only routes. Each study is in a folder with the name of its route, `/prototypes/<name>/`.
- `lib/`: logic without markup. A file that exports only hooks has the `use-` prefix.
- `vendor/`: third-party source with its license.

Use PascalCase file names for components and kebab-case for other modules. Import site source with the `@/` alias, also from the same folder, so that a file can move without changes to its own imports. Use a relative path only for a file outside `apps/site/src/`. Vendored source in `vendor/` keeps its own imports.

Use the shared controls in `apps/site/src/components/ui/`. Keep Tailwind utilities with their components. Keep conditional class names complete so Tailwind can detect them. `apps/site/src/styles.css` contains theme tokens and base rules. The root layout loads it through `site.css`, which does not scan the prototypes. The development-only prototypes layout loads `styles.css` directly, so prototype classes stay out of the website CSS.

Use the shared Badge as a button or link for interactive category badges. Keep accessible names and keyboard behavior when changing controls.

Routes live in `apps/site/src/app/`. The public pages are `/`, `/icons/`, `/examples/`, and `/docs/`. Add a docs page as `apps/site/src/app/docs/topic/page.mdx`; nesting another folder creates a subpage. Set its exported `metadata` title and description, then add its link to `apps/site/src/lib/docs-navigation.ts`. The shared docs layout keeps the sidebar mounted between pages. The Sidebar components also render the icon category filters.

Use the Prototypes link in the local development header, or open `/prototypes/` directly, to review internal studies. The link and `page.dev.tsx` routes are included only in development.

Keep browser APIs inside Client Components and effects. Docs content renders as static HTML. Icon filters use query parameters (`category`, `q`, and `icon`), and Next.js handles page navigation. Test direct entry, refresh, and Back/Forward for nested pages in the static preview, not only in the dev server.

The website uses local font files. Keep their notices in `apps/site/public/licenses/`. The icon package uses the root MIT license; the fonts have separate licenses.

Interface text uses [Allo 1.1.1 by Josh Puckett](https://allo.joshpuckett.me/). The files are subsets with the characters that the website uses. `AlloVariable.woff2` is the upright font, with variable weight (400–800) and automatic optical sizing. The obliques use one file for each weight. Maximum roundness, the single-storey a, and open 4, 6, and 9 are built in. The files have no roundness axis, ligatures, or accented letters. Elements that must not use a round typeface use `font-system`. Code uses Paper Mono.

Configure fonts with `next/font/local` in `src/app/fonts.ts` and apply their classes in the root layout. Upright Allo is preloaded. Until it loads, text uses Allo Fallback, which `styles.css` declares as Arial scaled to the width of Allo on the website's text. This keeps lines from wrapping differently when Allo arrives. Measure the size again when the Allo subset or the body text changes. Oblique styles and Paper Mono load when used. The wordmarks use the shared `public/brand-wordmarks.svg` symbols; their lettering inherits the current text color in both themes.

Development startup and production builds generate `public/downloads/fyicons.zip` from the current catalog and package SVGs. Full-library downloads use this static file. Custom selections are packaged in the browser. The generated ZIP is ignored by Git. After icon edits during a running development session, run `node scripts/build-site-archive.mjs` from the repository root to refresh it. Verify archive contents with `node --test tests/site/icon-archive.test.mjs`.

## Edit category rules

Follow [Icon sources](../../docs/icon-sources.md#category-rules) for rule syntax and generation. The browser fetches category rules on page load without caching. Save and refresh to use edited rules; a running dev or preview server needs no restart. If category loading fails, the library keeps all icons available and shows a notice. Production builds minify the category JSON without changing its data.

## Icon release history

`npm run version:packages` updates the inspector's Added and Updated versions when it prepares a release. It compares canonical artwork and names by collection and component ID across the `fyicons@*` tags. For the version being prepared, it uses the current icon inventory until its tag exists. Fetch the release tags before running the version command locally.

The version PR includes the generated `apps/site/src/data/icon-releases.json`. After the site build, `npm run verify:site-release` checks the rendered release notes, release link, and Added/Updated coverage for every current icon. Version-PR verification and the publishing job both run this check before publication. Release verification checks the saved history for drift. Website builds read the saved file. An icon shows Added for its first release and Updated only for a later change. A rename keeps the original Added version. Changes to export formatting, import dates, or categories do not advance either version.

Newest and Last updated sort the matching icons by Added and Updated release, respectively, with the most recent release first. Icons without the selected release information appear last. The recent-addition indicators mark icons added in the latest two minor release lines, including their patch versions. The site tests check sort order, indicators, and inspector release links.

After a GitHub release is published, add its `published_at` timestamp to `apps/site/src/data/release-dates.json` so the changelog link shows the release date.

To verify the saved history after publication, run:

```sh
node scripts/generate-icon-releases.mjs --check
```

## Deploy the website

[The Pages workflow](../../.github/workflows/pages.yml) builds, tests, and deploys `apps/site/out/` from `main`. Pull requests run checks without deployment. Root documentation changes do not trigger a site build. Files under `apps/site/`, including this guide, match the workflow’s build paths. Changes to the ZIP README do trigger a build because downloads include that file.

For a new GitHub Pages deployment, select **GitHub Actions** as the deployment source in the repository settings. The Next.js app uses static export with trailing slashes. For a project subpath, set `NEXT_PUBLIC_BASE_PATH=/project-name` when building and previewing. All routes must be known at build time; server actions and runtime API routes are not available. The build checks exported routes and docs links. It reports the total export size and warns above 7.25 MiB, including pre-rendered HTML and Next.js route payloads. This warning does not block deployment. Demo backdrops use static CSS gradients and make no image requests. Release artifacts stay outside `apps/site/out/`.

Keep host credentials, DNS account details, and personal setup notes outside the repository. Use the host's documentation for domain setup.

## Performance loading boundaries

The generated runtime catalog contains metadata only. `src/data/catalog-summary.json` supplies counts without loading the catalog. Build and development startup generate checksum-addressed `public/icon-sources/` files and the full ZIP from the canonical package SVG exports. Copy actions fetch and verify an individual source; single downloads use its URL. Custom ZIPs resolve at most six sources concurrently and are created only after every source succeeds. These generated public files are ignored by Git.

Use named React imports from `fyicons` for fixed interface icons. The sound engine loads when sound is turned on, or earlier on hover, focus, or press on the Sound toggle, so the click can start audio. The icon inspector loads after `/icons/` becomes interactive; its Suspense placeholder keeps the inspector's layout gap. Keep the full dynamic icon registry in browsing and search code. Disable automatic prefetch for heavy routes, including the React documentation examples. Keep shared clipboard controls independent of the catalog. Global search dialog code is not part of the initial page load. When the code is ready, the dialog mounts its input during the opening gesture, then loads its data and results. It loads when the page is idle, or earlier on hover, focus, or press on the search trigger, or on the Command or Control key. If search opens before the code is ready, the dialog opens when it loads, and Escape cancels the wait. A failed load closes search with a notification; the next open tries again. `notify()` and `toastManager` stay small. The first notification loads Base UI's toast manager and viewport. Calls made before then replay in order after the Base UI provider subscribes. Heavy homepage demos load within 600 px of the viewport, on focus, or when targeted by an anchor. Their outer layout and meaningful headings stay rendered. Share one import for code that loads on first use with `lazyModule` from `src/lib/lazy-module.ts`. Preserve these boundaries when adding demonstrations or navigation links. Use `SiteLink` or `IconsLink` for links to `/icons/`, so they preload on intent.

The `/icons/` HTML contains the filters and the first 96 tiles. Keep `useSearchParams` in `IconFilterParams`, inside its own Suspense boundary. In any other place it removes the page from the static HTML. Do not put the page content in a Suspense boundary: React sends a large boundary hidden, and visitors see the fallback first. `NavigationBoundary` adds the boundary and the skeleton only for navigation within the site. It is in the route layout because the page waits for its own code. The build checks that the tiles are visible in the exported HTML.

The other tiles mount in batches after hydration and replace placeholders of the same height. Placeholder keys are grid positions, which keep the scroll position stable. Tile checkboxes mount after hydration. Keep the tile props and handlers stable so that `IconTile` can skip renders. The page includes category filters from build time, then the browser fetches the current rules. The root layout marks links with a category or a search, and the grid shows placeholders until their filters apply. `IconsLink` starts to load the route on mouse hover or keyboard focus.

GitHub Pages controls HTTP cache headers. Its current asset responses use `max-age=600`. Next.js response-header configuration does not apply to a static export, so it cannot remove the remaining cache-lifetime warning.
