---
type: entity
title: "Kresling Studio"
tags: [app]
kind: product
aliases: [Kresling-crease-Gen]
sources: [kresling-studio-readme, kresling-studio-architecture, round-end-rings-session-2026-12-23]
created: 2026-12-23
updated: 2026-12-23
---

# Kresling Studio

A browser app for designing Kresling origami tubes: an exact crease pattern, a 3-D fold preview, a mechanics model of the snap, and fabrication files. The repository keeps the older name Kresling-crease-Gen, after [[kresling-crease-generator]], which it replaced ([[kresling-studio-readme]]).

## Parts

| Area | Folder | Page |
|---|---|---|
| Geometry and sheet | `js/core` | [[rigid-fold-geometry]], [[pattern-sheet-layout]], [[round-end-rings]] |
| Mechanics | `js/physics` | [[snap-energy-model]], [[vibration-and-buckling]] |
| Views | `js/render`, `js/ui` | [[tube-3d-view]] |
| Files | `js/export` | [[tube-stl-shell]] |

## Working on it

- `npm start` serves the source at localhost:8765, `npm test` runs all tests, `npm run build` makes `dist/kresling.html`. No install step.
- Rebuild `dist/` after changing the source; the offline file is committed.
- Coding constraints: [[module-rules]].
- Live at kreslinggen.vercel.app. Share links store only the values that differ from a frozen base, so later default changes do not alter old links.
