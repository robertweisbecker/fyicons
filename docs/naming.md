# Icon naming

These rules name every FYIcons icon. The name is the public API: it becomes the React export, the `fyicons/icons/*` path, the SVG file name, the `fy-*` class, and the shadcn item. Figma component names are the source, and the importer derives the public name from them.

## Grammar

Every name uses one grammar. The head is free and descriptive. The last three slots use short closed lists in a fixed order, so a consumer can predict a variant name without a search.

```text
{family}-{descriptors}-{state}-{size}-{style}

calendar                                   calendar
circle-arrow-up                    -fill   circle-arrow-up-fill
lightbulb-simple        -on                lightbulb-simple-on
settings                     -sm   -fill   settings-sm-fill
folder-badge-plus                          folder-badge-plus
volume                  -slash     -fill   volume-slash-fill
```

## Rules

1. **Family first; a container comes before its contents.** Start with the main object. When the drawing is a container that holds one glyph, the container comes first (`circle-check`, `square-plus`). A badge is a small container at a corner, so `badge` comes right before the glyph that it holds (`folder-badge-check`). Keep a natural compound as one family (`credit-card`, `top-hat`).
2. **Descriptors next.** Write the glyph or subject (`check`, `code`, `user`), then its direction, then any form variant that changes the drawing (`simple`, `round`, `square`, `wide`, `narrow`, `tilt`, `landscape`, `side` for a profile view, `alt`). A form token applies to everything before it.
3. **State, size, and style come last, in that order.** Each slot has a closed list (see [Tokens](#tokens)). The style token is always the last token.
4. **Directions are physical.** Use `up`, `down`, `left`, `right`, and diagonals such as `up-left`. A two-way glyph takes `-x` or `-y`: both directions on that axis (`arrow-x`, `carets-y`). An orientation takes `-h` or `-v`: rightward or downward (`grip-h`, `ellipsis-v`). A slanted drawing takes `tilt` (`airplane-tilt`).
5. **Alignment words.** On the x axis, alignment is logical, as in CSS: `start`, `center`, `end`. On the y axis, it uses `top`, `middle`, `bottom`. So `center` always means the horizontal center, and `middle` always means the vertical middle: `arrange-center` and `arrange-middle`; `arrows-to-center` (the arrows move along x to a vertical bar) and `arrows-to-middle` (the arrows move along y to a horizontal bar). `arrange-*` aligns flex or grid children, and `text-align-*` aligns text. A position or a direction stays physical (`grid-position-left`, `layout-row-top`, `arrow-to-left`).
6. **Digits are separate tokens.** A digit always means a digit or a value: `square-number-0`, `heading-1`, `seek-15`, `progress-task-50`. Use a word only for a count of drawn objects (`users-three`, `layout-columns-four`).
7. **One token, one meaning.** `x` is the close glyph, except as the axis suffix `-x`. `check` is the check glyph (not `checkmark`). `alert` is the `!` glyph in a composite (`shield-alert`, `square-alert`). `dot` is a notification dot (`bell-dot`, `comment-dot`).
8. **Alternates get a descriptor.** A drawn alternate gets a descriptor; if no descriptor fits, it gets `-alt`. A third drawing needs a descriptor, because there is no `-alt-2`. The base name has no number. Never use `-1` or an ordinal digit.
9. **Dictionary spelling.** A term that the dictionary writes as one word is one token: `ladybug`, `notepad`. A modifier can stay a separate token when that makes the name easier to type: `arrow-counter-clockwise`.
10. **Overlapping terms are allowed.** Do not restrict a name because English terms overlap: `sign`, `at-sign`, and `sign-in` are all valid.
11. **Actions use verbs.** Rays or other motion marks show an action, so the name uses a verb (`plugs-unplug`, `link-unlink`). A static state uses an adjective or a past participle (`plugs-plugged`, `spelling-checked`).

## Tokens

| Slot | Token | Meaning | Example |
| --- | --- | --- | --- |
| Container | `circle`, `square` | A shape that holds one glyph. It comes first | `circle-check`, `square-plus` |
| Placement | `badge` | A small container at a corner (a cutout circle) that holds a glyph. It comes right before that glyph | `folder-badge-check` |
| State | `open`, `closed` | Physical object, or a side panel. The base name of a panel means open | `lock-open`, `eye-closed`, `panel-left-closed` |
| State | `expanded`, `collapsed` | Header or footer region | `header-collapsed` |
| State | `on`, `off` | Gives light or sound, or a toggle. The base name means off | `lightbulb-on`, `switch-off` |
| State | `slash` | Disabled, muted, or hidden. A fill variant is optional: add one only when the artwork and the UI need it (`volume-slash-fill`, `eye-slash-fill`) | `bell-slash` |
| State | `min`, `low`, `medium`, `high`, `max` | Level on a scale | `gauge-low` |
| State | `empty`, `full` | Contents of a container | `battery-empty` |
| State | `todo`, `done`, or a value | Task progress | `progress-task-done`, `progress-task-50` |
| Weight | `thick` | Heavier stroke. It comes before size | `check-thick-sm` |
| Size | `xs`, `sm`, `lg` | Glyph drawn smaller or larger on the 16 px canvas | `x-lg`, `chevron-down-sm` |
| Style | `fill` | Whole silhouette filled | `home-fill` |
| Style | `solid` | Mostly outline, with some filled parts for legibility or accent | `clock-solid`, `edit-solid` |
| Style | `duo` | Second layer at 20–30% opacity | `pen-tip-duo` |

Glyph tokens in composites: `plus`, `minus`, `check`, `x`, `dot`, `alert`, `question`, `edit` (pencil), `search` (magnifier), `code`, `text`, `sparkles`.

The frequent tokens are short (`sm`, `lg`, `fill`, `-h`, `-x`). The lists are extensible: a new style, size, or state adds one token to one list, and no other name changes.

Do not use `icon` as an icon name, because `fy-icon` is the class that every exported SVG has.

## Names and drawings

- The name is the icon, and its drawing is its current form. A name can move to a better drawing at any time. List that change in the changeset under updated artwork, the same as a redraw.
- Aliases are only search hints. An alias never blocks a name, and it does not keep an old React export available. Do not add file names or Figma node IDs as aliases.
- A published name disappears only by decision: a rename with migration steps in a changeset, or a major release. See [Releases](releases.md#names-and-renames).

## Figma source

- Component and variant set names are lowercase kebab-case, with no spaces or capitals.
- A variant set uses the Boolean property `fill`. The importer adds `-fill` to the name of the `fill=true` variant.

## Known exceptions until 1.0

These placeholder names break rule 8. Rename them before 1.0: `book-open-2`, `book-open-3`, `scissors-2`, `scissors-3`, `toolbox-2`.
