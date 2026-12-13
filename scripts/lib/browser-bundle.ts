type BrowserIcon = {
  name: string;
  svg: string;
  aliases?: readonly string[];
};

const open =
  '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16">';
const close = '</svg>';

/** Store the common root only once. Keep other roots and their attributes intact. */
function artwork({ name, svg }: BrowserIcon) {
  const source = svg.trim();
  if (!/^<svg[\s>]/.test(source) || !source.endsWith(close))
    throw new Error(`Unexpected SVG root for the browser bundle: ${name}`);
  return source.startsWith(open)
    ? source.slice(open.length, -close.length)
    : { svg: source };
}

function aliasHints(icons: readonly BrowserIcon[]) {
  const current = new Set(icons.map(({ name }) => name));
  const hints = new Map<string, string[]>();
  for (const { name, aliases } of icons) {
    for (const alias of new Set(aliases)) {
      if (alias.endsWith('.svg') || current.has(alias)) continue;
      const matches = hints.get(alias);
      if (matches) matches.push(name);
      else hints.set(alias, [name]);
    }
  }
  return Object.fromEntries(hints);
}

// Parse data as JSON so all names, including "__proto__", stay data.
const embed = (value: unknown) =>
  `JSON.parse(${JSON.stringify(JSON.stringify(value))})`;

/** Build one standalone classic script from prepared or checksum-verified icons. */
export function createBrowserBundle(
  icons: readonly BrowserIcon[],
  version: string,
  runtime: string,
  license: string,
) {
  const markup = Object.fromEntries(
    icons.map((icon) => [icon.name, artwork(icon)]),
  );
  const bundle =
    `/*! fyicons ${version} | https://fyicons.com/\n${license.trim()}\n*/\n` +
    '(() => {\n' +
    `const VERSION = ${JSON.stringify(version)};\n` +
    `const OPEN = ${JSON.stringify(open)};\n` +
    `const ICONS = ${embed(markup)};\n` +
    `const ALIASES = ${embed(aliasHints(icons))};\n` +
    runtime +
    '\n})();\n';
  // An author can paste the bundle into an inline script.
  if (/<\/script/i.test(bundle))
    throw new Error('The browser bundle cannot contain a script end tag.');
  return bundle;
}
