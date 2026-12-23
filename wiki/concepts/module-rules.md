---
type: concept
title: "Module rules of the code base"
tags: [code]
sources: [kresling-studio-architecture, kresling-studio-readme]
created: 2026-12-23
updated: 2026-12-23
---

# Module rules of the code base

Constraints every source file of [[kresling-studio]] follows ([[kresling-studio-architecture]]).

- Plain ES modules: no dependencies, no CDN, no network.
- Only named imports and exports. The bundler rejects default exports, dynamic `import()`, `import.meta` and circular imports.
- No DOM access at import time. `js/core`, `js/physics` and `js/export` never touch the DOM, except `png.js` and `save.js`.
- No `alert`, `confirm`, `prompt` or `window.print`; use `app.toast()`.
- `localStorage` only through `storage` in `js/app/util.js`.
- Colours come from CSS tokens; on-paper colours from `PRINT` and `DASH`.
- Files stay focused, under about 700 lines.
- Pure modules have tests in `test/<area>.test.mjs`, and `node tools/build.mjs` must succeed.
