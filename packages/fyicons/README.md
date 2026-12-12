# FYIcons

FYIcons brings a collection of 16 × 16 SVG icons to React, with TypeScript types, accessible naming, and colors that follow your theme. Use them in compact controls, menus, toolbars, or anywhere your interface needs an icon.

[Browse the library](https://fyicons.com/icons/) · [See examples](https://fyicons.com/examples/) · [Changelog](https://github.com/robertweisbecker/fyicons/blob/main/packages/fyicons/CHANGELOG.md)

## Install

The package supports React 18.2+ and React 19.

```sh
npm install fyicons
```

## Your first icon

Import an icon by name and use it as a React component. Icons render at 16 px by default and inherit the surrounding text color.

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

The package uses ESM and supports tree shaking, so a compatible bundler can remove unused icons. Direct imports are also available:

```tsx
import IconSun from 'fyicons/icons/IconSun';
```

## Size and color

Set `size` to change both dimensions. All icons use `currentColor`; leave `color` unset to follow your text color, or supply a value for a specific icon.

```tsx
<IconSun size={24} color="#2563eb" />
```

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

Components accept standard React SVG props and event handlers. Many icons use filled paths, so `strokeWidth` does not change their visual weight.

Every icon has `fy-icon` and `fy-{icon-name}` classes. The icon name matches the catalog, including variant suffixes. Your `className` adds to these defaults:

```tsx
<IconSun className="toolbar-icon" />
// Renders class="fy-icon fy-sun toolbar-icon"
```

## Compose icons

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

## Shared defaults with FyiProvider

Use the optional `fyicons/client` entry to set defaults for an app or a section. Import both the provider and its icons from this entry:

```tsx
import { FyiProvider, IconSun, IconMoon } from 'fyicons/client';

export function Toolbar() {
  return (
    <FyiProvider size={20} className="toolbar-icon">
      <IconSun />
      <IconMoon size={16} />
      <FyiProvider size={24} color="#2563eb">
        <IconSun />
      </FyiProvider>
    </FyiProvider>
  );
}
```

The provider accepts `size`, `color`, `className`, `style`, and `children`. It adds no DOM element.

- Nested providers inherit unspecified defaults. Icon props override inherited size and color. Explicit `width` and `height` still override the corresponding dimension.
- Classes combine in outer-provider, inner-provider, then icon order, after the default icon classes.
- Styles merge in the same order. Later values win for the same CSS property. CSS rules still follow the normal cascade; an inline style can override an SVG presentation attribute such as `color`.
- Without a provider, client icons keep the same 16 px size, inherited text color, and decorative accessibility defaults.

Set accessible names, IDs, refs, and event handlers on individual icons. These are not provider defaults.

Regular `fyicons` imports, direct `fyicons/icons/*` imports, and shadcn source icons stay context-free. They do not consume provider defaults, even inside a provider. Only icons from `fyicons/client` read the context.

## Accessibility

Icons without a non-empty `aria-label` are decorative and render with `aria-hidden="true"`. Add `aria-label` when an icon conveys information on its own. The component passes the label to the SVG and sets `role="img"`:

```tsx
<IconSun aria-label="Light mode" />
```

A `title` or `aria-labelledby` alone does not change the decorative default. Use `aria-label` for automatic accessible naming. Explicit `role` and `aria-hidden` props override the defaults; for an external label, set `aria-labelledby`, `role="img"`, and `aria-hidden={false}` together. Empty or whitespace-only labels remain decorative.

For an icon-only button, name the button and leave the icon decorative, as in the first example. This gives the control a clear name without repeating it for the icon.

## Next.js and Server Components

Use icons in either Server Components or Client Components. Static icons do not need a `use client` directive. For event handlers or refs, place the icon inside your own Client Component.

The optional `fyicons/client` entry exports Client Components. A Server Component can render `FyiProvider` and pass serializable defaults to it. Icons from the client entry consume those defaults; icons rendered as Server Components keep their own props and defaults. Regular imports do not load the provider runtime.

## Use in plain HTML

A page without React or a build step can load one script. The script includes every icon and defines the `<fy-icon>` element.

```html
<script src="https://cdn.jsdelivr.net/npm/fyicons@0.9.0/dist/fyicons.js"></script>
```

```html
<button type="button" aria-label="Light mode">
  <fy-icon name="sun"></fy-icon>
</button>
```

Put the script in the document head and keep the exact version in its URL. Icons then draw while the page loads. The script also works with `defer`; icons draw when it runs.

- **Name.** Set `name` to an icon name from the [library](https://fyicons.com/icons/). An unknown name shows a dashed box. The browser console then suggests the closest name, or gives the new name of a renamed icon.
- **Size.** Icons are 16 px. Set `size="24"` for another size in pixels, or set CSS `width` and `height` on the element. The `--fy-icon-size` custom property sets the size of all icons inside an element. Size the `fy-icon` element, not the SVG inside it.
- **Color.** An icon takes the text color of the element around it.
- **Accessibility.** An icon is decorative by default. Add `aria-label` or `aria-labelledby` when the icon conveys meaning on its own. The icon is then an image with that name.
- **Changes.** Set the `name` attribute or property to show a different icon. Elements that a script or a library adds later draw automatically.

`window.FYIcons` gives the loaded `version`, the list of `names`, and `has(name)`.

The script is about 170 kB with Brotli compression because it includes every icon. In a React project, use the components; a bundler then includes only the icons that you import. A page that enforces Trusted Types must allow the `fyicons` policy.

## SVG files and editable source

The package includes SVG files in `svg/` and a `manifest.json` file with names, source IDs, and aliases. The SVG exports have the same `fy-icon` and `fy-{icon-name}` classes as React components, with the original artwork preserved. Style inline SVGs with CSS `color`, `width`, and `height`. You can also [browse and download SVGs](https://fyicons.com/icons/) without installing the package.

If you want editable React files in your project, use the [shadcn registry](https://github.com/robertweisbecker/fyicons#add-icons-with-shadcn). It copies selected icons and their shared helpers into your components directory.

## Updates

FYIcons is in initial development. Names and React exports can change before version 1.0; read the changelog before upgrading. Historical names in the manifest are lookup aliases and do not preserve old React exports.

## License

FYIcons uses the MIT license. Keep the supplied LICENSE file with copies of the icons.
