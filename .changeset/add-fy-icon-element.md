---
'fyicons': minor
---

Add a browser bundle for pages without React or a build step. Load `dist/fyicons.js` with one script tag, then write `<fy-icon name="sun"></fy-icon>`. The script includes every icon and draws inline SVG that takes the text color. Set the size with the `size` attribute, the `--fy-icon-size` custom property, or CSS on the element. An unknown name shows a placeholder and a console hint. React imports do not change.
