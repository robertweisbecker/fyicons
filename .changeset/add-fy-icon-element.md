---
'fyicons': minor
---

Add a browser bundle for pages without React or a build step. Load `dist/fyicons.js` with a deferred script tag, then write `<fy-icon name="sun"></fy-icon>`. The script includes every icon and draws an SVG in each icon’s shadow root. It inherits the text color. Set the size with the `size` attribute, the `--fy-icon-size` custom property, or CSS on the element. Use `fy-icon::part(svg)` to style the SVG. An unknown name shows a placeholder and a console warning. React imports do not change.
