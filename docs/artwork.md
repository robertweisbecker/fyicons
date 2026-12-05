# Artwork conventions

These rules describe how icons are drawn. Use them when you review or audit artwork, so that intended adjustments are not reported as defects. The [naming rules](naming.md) cover names.

## Grid and pixel snap

Icons use a 16 × 16 canvas with a 1-unit stroke. An independent 1-unit line snaps to a pixel row (for example, it runs from 8 to 9). A line that connects to other parts, or a line whose meaning depends on the center (as in `plus`), is centered on the canvas instead.

## Styles

- **Outline:** the base style.
- **Fill:** the whole silhouette is filled. A fill stays inside the outer edge of its outline, with more inset for organic shapes such as people and hands, and less for geometric shapes. A fill can redraw details (`home-fill`, `thumbs-*-fill`).
- **Solid:** mostly outline, with some filled parts for legibility or accent (`clock-solid`, `edit-solid`).
- **Duo:** a second layer at 20–30% opacity (`pen-tip-duo`).

An open shape has no fill variant (for example, the `squarrow` icons). A `slash` icon gets a fill variant only when the artwork and the UI need it.

## Mirrored pairs

Directional pairs (`left` and `right`, `start` and `end`, `top` and `bottom`) are exact mirrors, unless an intended optical adjustment below applies.

## Intended optical adjustments

These differences are intentional. Do not report them as parity defects:

- Fills are drawn smaller than their outlines.
- `chevron-up-sm`.
- `caret-left` and `caret-right`.
- The bar in `circle-minus`.
- The gaps in the `squarrow` icons.
- The heads of `arrow-up` and `arrow-down`.
