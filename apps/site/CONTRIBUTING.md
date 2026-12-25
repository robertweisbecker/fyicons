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

`npm run build` generates the icons, builds the icon package, checks TypeScript, and builds the Next.js site in `apps/site/.next/`. `npm run preview` starts its production server at http://127.0.0.1:4173. For a TypeScript check without a full site build, use `npm run typecheck`.

Website dependencies and Next.js settings stay in `apps/site`. The site imports the built icon package through its public exports. Its generated catalog lookup registry is `apps/site/src/icons/registry.ts`; do not edit it by hand.

## Check website changes

For website behavior, run `npm run test:site`, `npm run build`, and `npm run lint`. The lint step uses type information after `npm run build:package`. Check affected screen widths, keyboard controls, accessible names, and browser errors. Run `npm run verify:site` after the build to check routes and assets over HTTP.

`tests/site/` protects finding and inspecting icons, copying SVGs, downloading individual icons and selections, working links, saved preferences, and catalog integrity. Its DOM helpers are in `tests/site/helpers/`. `npm run test:site` builds the icon package first because the site imports it. Category source validation and release-history generation tests live in `tests/package/`. Run `npm test` for both suites when changing shared behavior.

Add a test when a failure would block a core user task or damage saved data, downloads, or private-source boundaries. Extend existing coverage when possible. A UI fix does not need a new regression test by default. Check scroll highlighting, gesture details, animation, and layout in the browser. Do not copy current category assignments or historical release IDs into expected results.

The DOM tests exercise production controls and capture clipboard and download output. They do not verify browser layout, native keyboard activation, or Next.js route transitions. Keep the production build checks and browser checks below; a passing DOM test is not evidence that those behaviors work.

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

`npm run lint` runs oxlint with type-aware rules from `.oxlintrc.json`. It rejects `any` flows, type assertions other than `as const`, non-null assertions, unhandled promises, nested ternaries, and incorrect hook dependencies. Narrow types with guards or `satisfies` instead of an assertion. Model exclusive states as a discriminated union, not as optional flags. Vendored code, prototypes, and generated files are excluded. Do not add a disable comment unless the rule is wrong for that line; explain the reason in the comment.

Use the shared controls in `apps/site/src/components/ui/`. Keep Tailwind utilities with their components. When a server-rendered placeholder must match the layout of a client component, put the classes that they share in a module without client code, such as `components/layout-classes.ts` or `components/browser/browser-layout.ts`. Keep conditional class names complete so Tailwind can detect them. `apps/site/src/styles.css` contains theme tokens and base rules. The root layout loads it through `site.css`, which does not scan the prototypes. The development-only prototypes layout loads `styles.css` directly, so prototype classes stay out of the website CSS.

Use the shared Badge as a button or link for interactive category badges. Keep accessible names and keyboard behavior when changing controls.

A visible control does not need to be 44 × 44 px. WCAG defines a target as the area that accepts pointer input, and that area can include padding or invisible space around the visible element. On touch screens, make sure each control has enough tappable area and spacing from its neighbors. Do not enlarge a control's visible box only to reach 44 px, and do not report a smaller visible button as an accessibility failure.

Routes live in `apps/site/src/app/`. The public pages are `/`, `/icons/`, `/examples/`, and `/docs/`. Add a docs page as `apps/site/src/app/docs/topic/page.mdx`; nesting another folder creates a subpage. Set its exported `metadata` title and description, then add its link to `apps/site/src/lib/docs-navigation.ts`. The shared docs layout keeps the sidebar mounted between pages. The Sidebar components also render the icon category filters.

Use the Prototypes link in the local development header, or open `/prototypes/` directly, to review internal studies. The link and `page.dev.tsx` routes are included only in development.

Keep browser APIs inside Client Components and effects. Docs content renders as static HTML. Icon filters use query parameters (`category`, `q`, and `icon`), and Next.js handles page navigation. Test direct entry, refresh, and Back/Forward for nested pages in the production preview.

The website uses local font files. Keep their notices in `apps/site/public/licenses/`. The icon package uses the root MIT license; the fonts have separate licenses.

Interface text uses [Allo 1.1.1 by Josh Puckett](https://allo.joshpuckett.me/). The files are subsets with the characters that the website uses. `AlloVariable.woff2` is the upright font, with variable weight (400–800) and automatic optical sizing. The obliques use one file for each weight. Maximum roundness, the single-storey a, and open 4, 6, and 9 are built in. The files have no roundness axis, ligatures, or accented letters. Elements that must not use a round typeface use `font-system`. Code uses Paper Mono.

Configure fonts with `next/font/local` in `src/app/fonts.ts` and apply their classes in the root layout. Upright Allo is preloaded. Until it loads, text uses Allo Fallback, which `styles.css` declares as Arial scaled to the width of Allo on the website's text. This keeps lines from wrapping differently when Allo arrives. Measure the size again when the Allo subset or the body text changes. Oblique styles and Paper Mono load when used. The wordmarks use the shared `public/brand-wordmarks.svg` symbols; their lettering inherits the current text color in both themes.

Development startup and production builds generate `public/downloads/fyicons.zip` from the current catalog and package SVGs. Full-library downloads use this static file. Custom selections are packaged in the browser. The generated ZIP is ignored by Git. After icon edits during a running development session, run `node scripts/build-site-archive.mjs` from the repository root to refresh it. Verify archive contents with `node --test tests/site/icon-archive.test.mjs`.

## Edit category rules

Follow [Icon sources](../../docs/icon-sources.md#category-rules) for rule syntax and generation. The site applies the category rules when it builds; the browser does not request them. A running dev server shows saved rules without a restart. Build again to use updated rules in the production preview. The public rules file is also available at its original URL.

## Search synonyms and similar icons

`npm run generate:search` writes two files in `apps/site/src/data/`. Development startup and the build run it after `generate:icons`. Commit the changed files, also after an icon is added, renamed, or redrawn. `npm run check:search` checks that they are current without writing files, and CI runs it before the build.

- `search-synonyms.json` maps a query word to words from FYIcons names. With it, a search for `email` finds the `envelope` icons. The pinned `gpu-icons-search` model proposes the words when the script runs. The script keeps at most five words for a query. Each one is a word of an icon name. It drops words that are in more than 24 icons, and direction and size words such as `left` and `sm`.
- `similar-icons.json` lists up to six related icons for each icon. The inspector shows them as Similar icons. The score of two icons is a weighted sum of four parts: shared name words (0.3), words that the synonym tables relate (0.3), shared categories (0.2), and outline similarity from the pinned `sketch-svg-match` package (0.2). At most three results repeat a word of the inspected icon's name, so the other places go to related icons with other names. A filled twin of a result is not listed. The weights and limits are in the `similarity` object at the top of `scripts/generate-search-data.mjs`. To see the scores for one icon, run `DEBUG_SIMILAR=envelope npm run check:search`.

Both packages are development dependencies. The website bundle contains only the two JSON files.

To correct the synonyms, edit [`apps/site/search-synonyms.json`](search-synonyms.json), then run `npm run generate:search`. `add` gives a query your own words, and `remove` deletes generated words:

```json
{
  "add": { "robot": ["agent", "bot"] },
  "remove": { "share": ["keyboard"] }
}
```

A query is one lowercase word. Each word in `add` is a complete word of an icon name: `agent` finds `agent`, `agent-sub`, and the other names with that word. A word with a hyphen is the start of icon names: `sign-in` finds `sign-in` but not `at-sign`. You can add words for any query, also one that the model does not know.

Search ranks the icons for each query word in this order:

1. The word is a complete word of the name. An icon with the whole query as its name is first.
2. A word from `add` is in the name.
3. The word is the start of a name word: `pho` finds `phone`.
4. The word is a complete word of a category name.
5. A generated synonym is in the name.
6. The word is inside a name word, or is the start of a category word: `pho` finds `microphone`. This needs three letters or more.

Groups 1 to 3 are strong matches. Groups 4 to 6 are guesses. For a query of more than one word, the weakest word sets the group of the icon. Thus `bot` lists `user-bot`, then the agent icons, then the `bottom` icons.

The search dialog uses this order. In a group, names that start with the query come first. In the icon browser, a search starts with the sort option Relevance, which uses the same order. The option is available only while a search has results. The other sort options list all matches by name or by release, and stay selected until the search is cleared.

When a query finds nothing, the search runs again with corrected words. A word that is not in an icon name or a synonym table loses a plural or verb ending (`stars`, `filled`), or becomes the nearest known word with the same first letter (`calender` becomes `calendar`). Words of fewer than four letters are not corrected.

Search matches the hyphenated name only. It does not match text across words (`bells` is not in `bell-slash`), the Figma layer name, or parts of an ID. A complete ID finds its icon.

The synonym tables also relate icons for Similar icons, so an edit here can change those lists.

The model's [training data](https://github.com/antfu/gpu-icons-search/blob/main/THIRD_PARTY_NOTICES.md) contains names and search terms of other icon sets, but no artwork.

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

Use Vercel’s Next.js preset with Node 24, the project root set to `apps/site`, and access to files outside that directory. Install dependencies from the repository root with `npm ci`. Run `npm run build` from the site workspace so its prebuild hooks prepare the local icon package, SVG sources, and ZIP. Vercel creates Git previews. [GitHub Actions](../../.github/workflows/pages.yml) builds and verifies the site and runs the tests.

Public pages are prerendered with trailing slashes. To serve them under a prefix, set `NEXT_PUBLIC_BASE_PATH` at build time and use the same value for preview and verification. The size report totals the uncompressed bytes in `public/`, `.next/static/`, and the prerendered HTML and RSC files in `.next/server/app/`, including segment payloads. The total is for information; it has no budget, because most of it is the ZIP and the per-icon files that a page does not load.

The report also lists the first load of each page: the gzip-compressed size of the HTML, its style sheets, its scripts, and the preloaded font. It does not count the scripts for old browsers, code that loads after the page is interactive, or fonts that load on use. It warns when a page is above its budget: 550 KiB for `/`, 500 KiB for the `/docs/` pages, 600 KiB for `/examples/`, and 950 KiB for `/icons/`. The budgets are in `scripts/lib/site-size.mjs`. Lower a budget when a page becomes smaller, so that the warning continues to show regressions.

On pull requests that can change the website, the [website page size workflow](../../.github/workflows/site-size.yml) builds the PR merge-base and the PR head and measures both. Later pushes with the same merge-base reuse its saved sizes. A [separate publisher](../../.github/workflows/site-size-comment.yml) then keeps one bot comment up to date with each page's first load before and after, the change, and the budget.

Enable Web Analytics and free Speed Insights in the Vercel project. The production layout loads both collectors. Both collectors send the page origin and pathname. They omit query parameters and fragments. The site sends `Referrer-Policy: strict-origin` so the browser sends only the origin in the `Referer` header on HTTPS collector requests. Check the request header and the reported URL on a filtered production visit and after client-side navigation.

Keep host credentials, DNS account details, and personal setup notes outside the repository. Use the host's documentation for domain setup.

## Performance loading boundaries

The generated runtime catalog contains metadata only. `src/data/catalog-summary.json` supplies counts without loading the catalog. Build and development startup generate checksum-addressed `public/icon-sources/` files and the full ZIP from the canonical package SVG exports. Copy actions fetch and verify an individual source; single downloads use its URL. Custom ZIPs resolve at most six sources concurrently and are created only after every source succeeds. These generated public files are ignored by Git. A source file has the checksum of its SVG as its name, so an edited icon leaves its old file in `public/icon-sources/`. The production build deletes those old files after it writes the current ones. Development startup keeps them, because an open tab can still request one.

The **HTML** tab in **Saved** loads the script generator on demand. It uses the same verified SVG sources as the selected ZIP and the same runtime and builder as the package. Import the runtime as text with `?raw` so the website does not register the element or load the full browser bundle. When the selection changes, discard the previous script before users can copy it.

Use named React imports from `fyicons` for fixed interface icons. The icon inspector loads after `/icons/` becomes interactive; its Suspense placeholder keeps the inspector's layout gap. Keep the full dynamic icon registry in browsing and search code. Disable automatic prefetch for heavy routes, including the React documentation examples. Keep shared clipboard controls independent of the catalog. Global search mounts its input during the opening gesture, then loads its data and results. Heavy homepage demos load within 600 px of the viewport, on focus, or when targeted by an anchor. Their outer layout and meaningful headings stay rendered. Preserve these boundaries when adding demonstrations or navigation links. Use `SiteLink` or `IconsLink` for links to `/icons/`, so they preload on intent.

The `/icons/` HTML contains the filters and the first 96 tiles. Keep `useSearchParams` in `IconFilterParams`, inside its own Suspense boundary. In any other place it removes the page from the static HTML. Do not put the page content in a Suspense boundary: React sends a large boundary hidden, and visitors see the fallback first. `NavigationBoundary` adds the boundary and the skeleton only for navigation within the site. It is in the route layout because the page waits for its own code. The build checks that the tiles are visible in the initial HTML.

The other tiles mount in batches after hydration and replace placeholders of the same height. Placeholder keys are grid positions, which keep the scroll position stable. Tile select buttons mount after hydration. Keep the tile props and handlers stable so that `IconTile` can skip renders. The page includes the category filters, which the site resolves from the rules when it builds. The root layout marks links with a category or a search, and the grid shows placeholders until their filters apply. `IconsLink` starts to load the route on mouse hover or keyboard focus.

Next.js sets immutable cache headers on its hashed framework assets. Files served from `public/`, including the full-library ZIP, use the default public-file cache policy.
