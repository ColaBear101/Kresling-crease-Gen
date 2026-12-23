---
type: source
title: "Round end rings: working session, 2026-12-23"
tags: [geometry, fabrication, code, lesson]
authors: ["Claude"]
raw: "raw/round-end-rings-session-2026-12-23.md"
ingested: 2026-12-23
entities: [kresling-studio]
concepts: [round-end-rings, tube-stl-shell, tube-3d-view]
created: 2026-12-23
updated: 2026-12-23
---

# Round end rings: working session, 2026-12-23

Claude's notes from the session that made the end rings round. They cover the request, the decisions taken, the geometry, and the mesh and drawing problems met on the way.

## Key claims

- End rings are cylinders through the polygon corners with a flat lip, for any number of sides ([[round-end-rings]]).
- The ring's inner STL surface is built exactly rather than fitted ([[tube-stl-shell]]).
- Drawing a finely faceted surface on a 2-D canvas needed four fixes ([[tube-3d-view]]).
- A paper ring comes out narrower than the printed one ([[paper-tube-vs-printed-tube]]).

## Evidence and gaps

Automated tests and a visual check in the app support the mesh claims. No STL was sliced or printed and no paper ring was measured, so the fabrication remarks are calculated, not observed.

## Where this fits

[[kresling-studio]], [[round-end-rings]], [[tube-stl-shell]], [[tube-3d-view]], [[paper-tube-vs-printed-tube]].
