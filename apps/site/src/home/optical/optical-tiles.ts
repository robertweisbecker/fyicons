/** Tile copy shared by the optical study and its loading placeholder. */
export const opticalTiles = {
  centering: {
    title: 'Optical centering',
    description:
      "Alignment baked into icons, so you don't have to think about it.",
  },
  overshoots: {
    title: 'Ovals & overshoots',
    description:
      'Dots and terminals with added weight for legibility at small sizes.',
  },
  shapes: {
    title: 'Balanced shapes',
    description: 'Round and pointed shapes extend past square bounds.',
  },
  curves: {
    title: 'Curves and ink traps',
    description:
      'Weight varies in typographic bowls, with thinning at intersections.',
  },
} as const;
