import { JSDOM } from 'jsdom';

/** Load a classic script into its own window, without executing scripts in the HTML. */
export function browserPage(body = '', ...bundles) {
  const { window } = new JSDOM(`<!doctype html><body>${body}</body>`, {
    runScripts: 'outside-only',
    pretendToBeVisual: true,
  });
  // jsdom has no constructed stylesheets. Check sizing in a browser.
  window.CSSStyleSheet.prototype.replaceSync = () => {};
  const warnings = [];
  window.console.warn = (message) => warnings.push(message);
  for (const bundle of bundles) window.eval(bundle);
  return { window, document: window.document, warnings };
}
