# FYIcons

FYIcons is a collection of SVG icons for websites, applications, and design files. Every icon uses a 16 × 16 px canvas, making the library a good fit for compact controls, menus, and toolbars.

Use an SVG wherever you need it, import a typed React component, or add editable source files through shadcn. Icons use `currentColor`, so inline SVGs and React components can follow the color of the surrounding text.

[Browse the icons](https://fyicons.com/icons/) · [See them in use](https://fyicons.com/examples/) · [Read the changelog](packages/fyicons/CHANGELOG.md)

## Choose how to use the icons

| Method                                    | Best for                                                                      |
| ----------------------------------------- | ----------------------------------------------------------------------------- |
| [npm package](#use-with-react)            | React projects that want package updates, TypeScript types, and tree shaking. |
| [shadcn registry](#add-icons-with-shadcn) | Projects that want selected icons as editable source files.                   |
| [Script tag](#use-in-plain-html)          | Plain HTML pages and prototypes without a build step.                         |
| [SVG downloads](#download-svg-icons)      | Other frameworks, plain HTML, and design tools.                               |

## Use with React

Install the package in a project with React 18.2+ or React 19:

```sh
npm install fyicons
```

Import an icon by name and use it like any other React component:

```tsx
import { IconSun } from 'fyicons';

export function LightButton() {
  return (
    <button type="button" aria-label="Light mode">
      <IconSun />
    </button>
  );
}
```

Icons render at 16 px by default. The package uses ESM and supports tree shaking, so a compatible bundler can remove unused icons. You can also import an icon directly:

```tsx
import IconSun from 'fyicons/icons/IconSun';
```

### Size and color

Use `size` to set both dimensions, or set `width` and `height` separately. The original 16 × 16 viewBox stays the same when the icon scales.

```tsx
<IconSun size={24} color="#2563eb" />
```

Leave `color` unset to inherit the surrounding text color. You can style icons with CSS classes, inline styles, or your existing theme styles.

| Prop              | What it does                                                           |
| ----------------- | ---------------------------------------------------------------------- |
| `size`            | Sets width and height. Accepts a number or a string; defaults to `16`. |
| `width`, `height` | Override the corresponding dimension from `size`.                      |
| `color`           | Sets the icon color. Otherwise, the icon inherits the text color.      |
| `className`       | Adds your classes after the default icon classes.                      |
| `style`           | Applies inline CSS styles.                                             |
| `children`        | Adds SVG content after the icon artwork.                               |
| `title`           | Adds an SVG title.                                                     |
| `aria-label`      | Names the icon and sets `role="img"` by default.                       |
| `aria-labelledby` | Passes through an external label reference.                            |
| `ref`             | Gives access to the SVG element.                                       |

Components also accept standard React SVG props and event handlers. Many icons use filled paths, so `strokeWidth` does not change their visual weight.

Every icon has `fy-icon` and `fy-{icon-name}` classes. The icon name matches the catalog, including variant suffixes. Your `className` adds to these defaults:

```tsx
<IconSun className="toolbar-icon" />
// Renders class="fy-icon fy-sun toolbar-icon"
```

### Compose icons

Compose icons with nested icons or SVG elements. Children render after the built-in artwork, so they paint on top:

```tsx
import { IconCircle, IconCheck } from 'fyicons';

<IconCircle size={32} aria-label="Complete">
  <IconCheck x={4} y={4} size={8} />
</IconCircle>;
```

Each icon keeps its own SVG element and 16 × 16 viewBox. The child's numeric `x`, `y`, and `size` values use the parent's coordinate system: an 8-unit child fills half of a 16-unit parent. Scaling the outer icon scales the whole composition. Set the child size explicitly when using provider defaults.

SVG children such as `<circle>`, `<g>`, and `<defs>` also work, as do fragments and components that return SVG content. Normal SVG clipping applies; set `overflow="visible"` on any SVG whose content should extend beyond its viewport. For backgrounds or full control of layer order, arrange the icons inside your own `<svg>`.

Label the outer icon when the composition conveys information; leave the nested icons decorative. Generated icon IDs stay unique. For IDs you add in custom definitions, use React's `useId()` and pass the matching references yourself.

### Shared defaults with FyiProvider

Import `FyiProvider` and the icons that should use its defaults from `fyicons/client`:

```tsx
import { FyiProvider, IconSun, IconMoon } from 'fyicons/client';

export function Toolbar() {
  return (
    <FyiProvider size={20} className="toolbar-icon">
      <IconSun />
      <IconMoon size={16} />
    </FyiProvider>
  );
}
```

The provider accepts `size`, `color`, `className`, `style`, and `children`. It adds no DOM element. Nested providers inherit unspecified defaults. Icon props override inherited size and color; explicit `width` and `height` still override the corresponding dimension. Classes combine in outer-provider, inner-provider, then icon order. Styles merge in the same order, with later values winning. CSS rules still follow the normal cascade.

Without a provider, client icons keep the same 16 px size, inherited text color, and decorative accessibility defaults. Set accessible names, IDs, refs, and event handlers on individual icons.

The regular `fyicons` entry, direct `fyicons/icons/*` imports, and shadcn source icons stay context-free. They do not read provider defaults, even when placed inside a provider. In Next.js, `fyicons/client` supplies Client Components; a Server Component can render the provider, but only icons from the client entry consume its defaults. Use regular imports for static Server Component icons.

### Accessibility

Icons without a non-empty `aria-label` are decorative and render with `aria-hidden="true"`. Add `aria-label` when an icon communicates information on its own. The component passes the label to the SVG and sets `role="img"`:

```tsx
<IconSun aria-label="Light mode" />
```

A `title` or `aria-labelledby` alone does not change the decorative default. Use `aria-label` for automatic accessible naming. Explicit `role` and `aria-hidden` props override the defaults; for an external label, set `aria-labelledby`, `role="img"`, and `aria-hidden={false}` together. Empty or whitespace-only labels remain decorative.

For an icon-only button, name the button instead, as in the example above. The icon can remain decorative because the button already describes the action.

### Next.js and Server Components

Icons work in both Server Components and Client Components. Static icons do not need a `use client` directive. If you need an event handler or ref, use the icon inside your own Client Component.

The [package README](packages/fyicons/README.md) has a focused reference for React projects.

## Add icons with shadcn

The GitHub registry lets you copy only the icons you need into your project. This is useful when you want to edit the component source or keep it alongside your other UI components.

Start with a React and TypeScript project that has a shadcn `components.json` file, then run:

```sh
npx shadcn@latest add 'robertweisbecker/fyicons/sun#fyicons@0.1.0'
```

Replace `sun` with the icon name from the library. The command adds the icon, shared helpers, and MIT license under `fyicons/` in your configured components directory. It does not require the `fyicons` npm package.

With the components alias set to `@/components`, the import looks like this:

```tsx
import IconSun from '@/components/fyicons/IconSun';
```

Keep the release tag in the command so the icon and its helpers come from the same version. You can use a full commit SHA instead when you need a specific revision.

## Use in plain HTML

Copy `dist/fyicons.js` from the package to your site. Load the file once. It includes every icon and works without React or a build step.

For a smaller script, bookmark icons in the [icon library](https://fyicons.com/icons/) on a desktop screen. Open **Saved** and select **HTML**. Copy the JavaScript into `fyicons.js` next to your HTML file. Copy the matching HTML into your page.

```html
<script defer src="./fyicons.js"></script>

<button type="button" aria-label="Light mode">
  <fy-icon name="sun"></fy-icon>
</button>
```

To load the script from jsDelivr, use `https://cdn.jsdelivr.net/npm/fyicons@VERSION/dist/fyicons.js`. Replace `VERSION` with the exact [published version](https://www.npmjs.com/package/fyicons?activeTab=versions) that contains the script.

- **Name.** Use an icon name from the [library](https://fyicons.com/icons/). An unknown name shows a dashed box. The console warns once per unknown name and suggests matches when available.
- **Size.** Icons are 16 px. Set `size="24"` for another size in pixels. Set `--fy-icon-size` on a parent for a group of icons, or set CSS `width` and `height` on `fy-icon`.
- **Color.** An icon inherits the text color. The SVG is in a shadow root. Use `fy-icon::part(svg)` to style the SVG directly.
- **Accessibility.** Icons are decorative by default. Give an icon-only button an accessible name, as in the example. For a meaningful standalone icon, add `aria-label` or `aria-labelledby` to `fy-icon`.
- **Changes.** Set the `name` or `size` attribute or property to update an icon. You can set these properties before the script loads.

`window.FYIcons` gives the loaded `version`, the list of `names`, and `has(name)`.

The full script is about 170 kB with Brotli compression. In React, import the components so your bundler can include only the icons you use. A page that enforces Trusted Types must allow the `fyicons` policy.

## Download SVG icons

Browse the [icon library](https://fyicons.com/icons/) to search by name or explore categories. Select an icon to open its details, then use **Copy SVG** to copy its markup or **Download** to save its SVG file.

For quick actions, right-click an icon in the grid, or long-press it on mobile. The context menu shows the icon's name and offers **Copy name**, **Copy SVG**, and **Download**.

Use **Download** in the homepage's **Quick start** section to get the complete collection as a ZIP. On a desktop screen, you can also save icons with the bookmark button on their tiles, open **Saved**, and choose **Download ZIP** to get a smaller collection. Each saved row also has an individual download button.

Each ZIP includes the SVG files, a README, the MIT license, and a `manifest.json` file with icon names, filenames, and SHA-256 checksums. It does not include React components. The site's size control changes the preview only; downloaded SVG files keep their original canvas. To group downloaded icons by category, match their names against the [category rules](apps/site/public/icon-categories.json).

Copied and downloaded SVGs include the same `fy-icon` and `fy-{icon-name}` classes as React components. Style inline SVGs with CSS `color`, `width`, and `height`. The classes do not apply any styles on their own. ZIP checksums match the exported files, including their classes.

The source SVGs are also available in the [icons folder](icons/).

### Use an SVG in HTML

Copy a file into your project and reference it as an image:

```html
<img src="./icons/sun-16.svg" width="16" height="16" alt="Light mode" />
```

Use `alt=""` for a decorative image. To make the icon inherit your page's text color, put the SVG markup directly in the HTML. An SVG loaded through an `<img>` element does not inherit the page's `color` value.

## Copy React source manually

If you prefer a manual setup, copy the [React source folder](packages/fyicons/src/) into your project. Keep the icon files, `base.tsx`, `types.ts`, and `index.ts` together, and include the [MIT license](LICENSE). Your project needs TypeScript and TSX support.

For a source folder named `icons/` beside your component:

```tsx
import { IconSun, IconArrowUpRight } from './icons';
```

The components have the same props as the npm package. To copy selected icons with their required helpers, use the shadcn registry instead of assembling the files manually.

For provider defaults with manually copied source, import `FyiProvider` and icons from `./icons/client`. Keep `client.tsx` and `provider.tsx` with the icon files and shared helpers.

## Updates and icon names

FYIcons is in initial development. Icon names and React exports can change before version 1.0, so check the [changelog](packages/fyicons/CHANGELOG.md) before updating.

Some source icons share a name. Numeric suffixes distinguish them, but those suffixes can change as the collection changes. The manifest keeps previous names as lookup aliases for the website; these aliases do not preserve old React export names.

## License and contributions

FYIcons is available under the [MIT license](LICENSE). Keep the license with copies of the icons.

To report a problem or suggest an improvement, [open an issue](https://github.com/robertweisbecker/fyicons/issues). See [Contributing](CONTRIBUTING.md) for local setup and the checks to run before submitting changes.
