---
type: concept
title: "Round end rings"
tags: [geometry, fabrication]
sources: [round-end-rings-session-2026-12-23, kresling-studio-readme]
created: 2026-12-23
updated: 2026-12-23
---

# Round end rings

The end rings of [[kresling-studio]] are always circles in the 3-D view and the tube STL, whatever the number of sides. The user asked for this on 2026-12-23; before that each ring was a prism with the polygon's n flat sides ([[round-end-rings-session-2026-12-23]]).

## Shape

- An upright cylinder of radius R through every polygon corner, so its diameter equals the design diameter ([[rigid-fold-geometry]]).
- A flat lip in the end plane fills the gap to each straight side. Its width at mid-side is R(1 − cos(π/n)).
- At least 96 points round the circle, one on each corner.

| D = 40 mm | Lip width | Paper ring vs D |
|---|---|---|
| n = 3 | 10 mm | 17.3 % narrower |
| n = 6 | 2.7 mm | 4.5 % narrower |

## Choices open to revision

The radius and the flat lip were Claude's decisions, reported to the user but not discussed. A tapered transition would avoid the overhang under the top ring, but part of the ring would no longer be a circle.

## Related

Solid mesh: [[tube-stl-shell]]. Drawing: [[tube-3d-view]]. Paper band: [[pattern-sheet-layout]]. Comparison: [[paper-tube-vs-printed-tube]].
