// Source of the <fy-icon> element. The bundle builder wraps this file in a
// function and defines VERSION, ICONS (name -> inner SVG markup), and RENAMED
// (former name -> current name, or a list of current names).

if (customElements.get('fy-icon')) {
  // The first copy on a page stays in use.
  const loaded = window.FYIcons && window.FYIcons.version;
  if (loaded !== VERSION) {
    console.warn(
      `[fyicons] Version ${VERSION} loaded after ${loaded || 'another copy'}. The first copy stays in use.`,
    );
  }
} else {
  const OPEN =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" aria-hidden="true">';
  const names = Object.keys(ICONS);

  // The defaults are in each element's shadow root. Page styles are in an outer
  // context, so any page rule wins, including a rule in a cascade layer.
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(
    ':host{display:inline-block;width:var(--fy-icon-size,16px);height:var(--fy-icon-size,16px)}' +
      ':host([hidden]){display:none}' +
      '::slotted(svg){display:block;width:100%;height:100%}',
  );

  // Each distinct size becomes one rule, so the element needs no inline style.
  const sizes = new Set();
  const useSize = (value) => {
    if (!/^\d+(\.\d+)?$/.test(value)) return false;
    if (!sizes.has(value)) {
      sheet.insertRule(
        `:host([size="${value}"]){--fy-icon-size:${value}px}`,
        sheet.cssRules.length,
      );
      sizes.add(value);
    }
    return true;
  };

  // A page that enforces Trusted Types must allow the "fyicons" policy.
  let policy = null;
  try {
    policy = window.trustedTypes?.createPolicy('fyicons', {
      createHTML: (markup) => markup,
    });
  } catch {}
  const parse = (markup) => {
    const template = document.createElement('template');
    template.innerHTML = policy ? policy.createHTML(markup) : markup;
    return template.content.firstElementChild;
  };
  // Resolves after the page's own scripts had a chance to set a name.
  const settled = () =>
    new Promise((done) => {
      const next = () => requestAnimationFrame(() => done());
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', next, { once: true });
      } else next();
    });
  const cache = new Map();
  const artwork = (name) => {
    if (!cache.has(name)) cache.set(name, parse(OPEN + ICONS[name] + '</svg>'));
    return cache.get(name).cloneNode(true);
  };
  const missing = (name) => {
    const svg = parse(
      OPEN +
        '<title></title><rect x="1.5" y="1.5" width="13" height="13" rx="2" stroke="currentColor" stroke-dasharray="2 2"/></svg>',
    );
    svg.setAttribute('data-fy-missing', '');
    svg.firstElementChild.textContent = name
      ? `Unknown icon "${name}"`
      : 'No icon name';
    return svg;
  };

  const distance = (a, b) => {
    let row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) {
        next[j] = Math.min(
          row[j] + 1,
          next[j - 1] + 1,
          row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
      }
      row = next;
    }
    return row[b.length];
  };
  const quote = (list) => list.map((name) => `"${name}"`).join(' or ');
  const suggest = (name) => {
    if (Object.hasOwn(RENAMED, name)) {
      return `It was renamed to ${quote([].concat(RENAMED[name]))}.`;
    }
    let best = null;
    let bestScore = Infinity;
    for (const candidate of names) {
      const score = distance(name, candidate);
      if (score < bestScore) [best, bestScore] = [candidate, score];
    }
    if (bestScore <= Math.max(2, Math.floor(name.length / 3))) {
      return `Did you mean "${best}"?`;
    }
    const related = names
      .filter((candidate) => candidate.includes(name))
      .slice(0, 3);
    return related.length ? `Related names: ${related.join(', ')}.` : '';
  };
  const warned = new Set();
  const warn = (key, message) => {
    if (warned.has(key)) return;
    warned.add(key);
    console.warn('[fyicons] ' + message);
  };

  class FYIconElement extends HTMLElement {
    static observedAttributes = [
      'name',
      'size',
      'aria-label',
      'aria-labelledby',
    ];
    // A library that morphs the DOM removes children that its new markup does
    // not have. Draw again when that takes the artwork away.
    static #children = new MutationObserver((records) => {
      for (const element of new Set(records.map(({ target }) => target))) {
        if (element.isConnected) element.#sync();
      }
    });
    #internals = null;
    #drawn;
    #svg = null;
    #waiting = false;

    constructor() {
      super();
      // The artwork stays in the light DOM and shows through the slot.
      const root = this.attachShadow({ mode: 'open' });
      root.adoptedStyleSheets = [sheet];
      root.append(document.createElement('slot'));
      try {
        this.#internals = this.attachInternals();
      } catch {}
    }

    get name() {
      return this.getAttribute('name') ?? '';
    }
    set name(value) {
      this.setAttribute('name', value);
    }
    get size() {
      return this.getAttribute('size') ?? '';
    }
    set size(value) {
      this.setAttribute('size', value);
    }

    connectedCallback() {
      FYIconElement.#children.observe(this, { childList: true });
      this.#sync();
    }

    attributeChangedCallback(attribute, _old, value) {
      if (attribute === 'size') {
        if (value !== null && !useSize(value)) {
          warn(
            'size:' + value,
            `size="${value}" is not a number of pixels. Use CSS for other units.`,
          );
        }
        return;
      }
      if (this.isConnected) this.#sync();
    }

    #sync() {
      // The default role is in ElementInternals, so the element writes no attribute.
      if (this.#internals && 'role' in this.#internals) {
        const labeled =
          Boolean(this.getAttribute('aria-label')?.trim()) ||
          this.hasAttribute('aria-labelledby');
        this.#internals.role = labeled ? 'img' : null;
      }
      const name = this.name;
      if (!name && this.#drawn === undefined) {
        // Script can append the element first and set the name next.
        if (this.#waiting) return;
        this.#waiting = true;
        settled().then(() => {
          this.#waiting = false;
          if (this.isConnected && !this.name) this.#draw('');
        });
        return;
      }
      if (this.#drawn === name && this.#svg && this.#svg.parentNode === this) {
        return;
      }
      this.#draw(name);
    }

    #draw(name) {
      if (Object.hasOwn(ICONS, name)) {
        this.#svg = artwork(name);
      } else {
        this.#svg = missing(name);
        if (name) {
          warn(
            'name:' + name,
            `Unknown icon "${name}". ${suggest(name)}`.trim(),
          );
        } else warn('name:', '<fy-icon> has no name.');
      }
      this.#drawn = name;
      this.replaceChildren(this.#svg);
    }
  }

  customElements.define('fy-icon', FYIconElement);
  window.FYIcons = Object.freeze({
    version: VERSION,
    names: Object.freeze(names),
    has: (name) => Object.hasOwn(ICONS, name),
  });
}
