/**
 * `IconArrowUp` becomes `ArrowUp`. This module stays independent of the
 * catalog so that the search dialog can name an icon before the catalog loads.
 */
export function getIconDisplayName(icon: { componentName: string }) {
  return icon.componentName.slice('Icon'.length);
}

// Examples reads the canonical name from the SVG class. The site prebuild
// checks this conversion against every export, including preserved names.
export function getIconComponentName(name: string) {
  const suffix = name
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');
  return 'Icon' + suffix;
}
