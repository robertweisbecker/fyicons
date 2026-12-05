# Icon sources

## Edit and generate

The editable artwork is in [`icons/`](../icons/). Each icon has one SVG file and one entry in [`icons/manifest.json`](../icons/manifest.json). Category rules are in [`apps/site/public/icon-categories.json`](../apps/site/public/icon-categories.json).

Normalize visible foreground paint to `currentColor` before import. The importer applies `normalizeSvgExport` from `scripts/lib/svg-export.mjs`. Keep the raw export and its checksum in local staging. This function applies the foreground color policy, repairs supported fill/stroke combinations, removes clips that only repeat the 16 × 16 canvas, and runs SVGO at three decimal places. Keep the 16 × 16 viewBox, other clips, and transparency. React output gives each rendered instance its own SVG definition IDs.

Generation adds `fy-icon` and `fy-{icon-name}` classes to the root of exported SVGs. The website catalog, copied SVGs, ZIP downloads, and npm package SVGs use these same exports. Their artwork, paint, reference IDs, and other source bytes stay unchanged. Existing root classes are retained without duplicating the defaults. Catalog and ZIP checksums describe the exported bytes. The editable `icons/*.svg` files and import timestamps stay unchanged.

After an artwork or metadata edit, run:

```sh
npm run generate:icons
```

This writes `packages/fyicons/src/`, `apps/site/src/data/catalog-runtime.json`, and the category schema. The compact catalog stores public metadata as plain JSON. It does not contain SVG data. Each icon row lists its values in `iconFields` order. The shared decoder restores the icon records for the site and release tools.

`npm run check:icons` checks source validity and generated file freshness without writing files.

See [Contributing](../CONTRIBUTING.md#choose-checks-for-the-change) for verification. See [Releases](releases.md) when a source change also affects the package or registry.

## Fill and stroke exports

Keep `svgSimplifyStroke: false` for Figma exports. The simplify option can approximate inside and outside strokes. It does not always remove masks or combine fill and stroke geometry.

After foreground color normalization, the importer joins an expanded outside stroke with its matching opaque fill when it can verify the redundant inverse-mask structure. Paper.js computes one filled outline. This removes the internal compositing seam and duplicate path data. The operation preserves holes and shared group opacity. It leaves unsupported masks, alpha-bearing paint, layer transparency, transformed layers, and clipped bounds unchanged. It does not edit the Figma document.

When a solid half-disc exactly meets the inner edge of a ring of the same opaque color, the importer combines them into one filled path. Separate layers can show a hairline at the shared edge. A gap, transparency, or dashed stroke keeps the shapes separate.

For a mitered stroke, a relative Bézier curve can reach its starting point with a small rounding error. The importer writes matching start and end coordinates in absolute form when that curve closes the subpath. This prevents a visible spur in GPU rendering.

Review the generated PNG comparison after an import, using an existing browser for SVG spot checks when needed. A vector union can change edge antialiasing and numeric path representation. A smaller file alone does not establish visual correctness. Paper.js and SVGO are development dependencies; neither is included in the icon package or website bundle.

After the repair, the pinned SVGO version runs its default preset with multiple passes and three-decimal precision. ID cleanup and color conversion are disabled. This reduces path data while keeping the viewBox, reference IDs, and paint policy. It can slightly change curves and edge antialiasing, so review the 16 px and 64 px comparisons when the optimizer or its settings change. Use the same normalizer for all imported icons; do not optimize generated React files separately.

## Full-canvas clips

Figma can wrap artwork in a group that is clipped to the full 16 × 16 frame. That clip removes nothing, because the root viewport already clips to the same rectangle. The importer removes the clip and its definition, and unwraps the group if no other attributes remain. The children keep their order.

The removal applies only when all of these conditions are true:

- The root has a `0 0 16 16` viewBox, equal width and height, and no `filter`, `overflow`, `preserveAspectRatio`, `transform`, or `style` attribute.
- The `clipPath` uses user-space units and has one child: a rectangle or a straight-edged path that covers exactly `0 0 16 16`.
- Exactly one attribute refers to the clip ID: the `clip-path` attribute of a group.
- That group and its ancestor groups have no transform or filter, and no other element refers to their IDs. For example, a `<use>` element can draw the group again at another position.
- The SVG has no CSS and no escaped references.

The importer keeps all other clips, including partial clips and clips that more than one element uses.

Prefer plain paths for new artwork. Inline copies of an SVG with a mask, clip, or `use` element share definition IDs. `npm run generate:icons` and `npm run check:icons` print a warning that lists these source SVGs. To remove an inside-stroke mask, outline the stroke in Figma, or center the stroke and adjust the geometry. Then import the icon again.

## Identity and names

Use Figma file keys and component IDs to identify icons through private imports. The public manifest stores `source.id` as `sha256:` followed by the SHA-256 hash of the file key. This opaque identity and the component ID keep rename comparisons stable without exposing the file link. Current Figma names determine library names and React exports; follow the [naming rules](naming.md). Keep previous names as lookup aliases. Aliases are only search hints: a current name takes precedence over an alias, and an alias never blocks a name.

Keep raw file keys, source URLs, and export scope in ignored local files, such as `artifacts/figma-source.json`. Do not commit or attach these files to public releases. The importer removes private source details before writing the tracked manifest, catalog, and package metadata. Generation checks reject private source fields in the tracked manifest. Diff reports also remove them when reading older commits.

Numeric suffixes resolve duplicate names in the current inventory. They can change when the inventory changes. An alias does not keep an old named React export available. Review name reassignments as well as renames when preparing release notes. A reassigned name is updated artwork, not a rename; see [Names and renames](releases.md#names-and-renames).

## Import a complete inventory

```sh
npm run sync-icons -- /path/to/export
```

This command replaces the editable inventory and regenerates its outputs. Save any artwork edits that must survive the import before running it. For a partial export, combine it with the retained inventory before using this command. An icon omitted from a complete import is removed.

The importer uses current source names for known IDs and keeps old lookup aliases. Use `--preserve-names` only when the task requires the earlier names. Repository category rules remain authoritative; incoming category assignments are ignored. Sidebar icon references follow known IDs through renames and use a fallback when their source is removed.

The importer checks supplied hashes against raw input bytes before normalization. It computes output hashes from the normalized SVGs. It validates metadata, viewBoxes, names, collisions, and paths before writing. It prepares source files, React output, the catalog, and the category schema together. Invalid input must leave all existing files unchanged. Publication uses ordinary file writes; a crash or filesystem error can leave partial output.

Local import input can supply `source.fileKey` or the existing opaque `source.id`. If both are supplied, they must match. Missing source identity stays unknown. Legacy input can omit `originalName` and aliases; the defaults are the imported name and an empty alias list. Supplied `sourceUrl` values are discarded, and missing URLs are not reconstructed.

## Import dates

`addedAt` and `updatedAt` are optional UTC ISO timestamps. They describe library imports, not Figma edit history.

- A new ID gets both dates.
- Known dates follow the ID through renames.
- Changes to SVG bytes, the source name, or variant labels advance `updatedAt`.
- A no-op import, duplicate-suffix change, category edit, or build does not advance dates.
- Unknown history stays absent. A later update can add `updatedAt` without adding `addedAt`.

Supplied dates must be valid, and `addedAt` must not follow `updatedAt`. Catalogs and ZIP manifests keep these dates.

## Category rules

Each category has an `id`, display `name`, sidebar `icon`, and `keywords`. The site lists categories alphabetically by display name after All. An icon can match more than one category.

A keyword matches complete, consecutive name segments. Matching ignores case and treats hyphens, underscores, and spaces as separators. `file` matches `file-badge-plus`, but not `profile` or `files`. List singular and plural forms separately. `arrow-up` matches `circle-arrow-up-fill`, but not `arrow-right-up`.

For a narrow exception, use `exactNames`. These entries match a complete normalized name. They do not include variants automatically. A keyword match or an exact-name match adds the icon to the category. Aliases and Figma IDs do not affect category membership. The IDs `all` and `uncategorized` are reserved.

Choose rules for the icon's meaning. For example, a `circle` keyword would collect unrelated controls and alerts. Use exact names for standalone shapes when a keyword would match too much.

Use `npm run generate:category-schema` after an inventory change to refresh editor suggestions.

To categorize icons from a ZIP, apply the repository's category rules to the icon names in its manifest. See the [website guide](../apps/site/CONTRIBUTING.md#edit-category-rules) for previewing category changes.
