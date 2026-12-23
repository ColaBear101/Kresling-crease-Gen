---
type: concept
title: "Rigid fold geometry of a Kresling floor"
tags: [geometry]
sources: [kresling-studio-readme]
created: 2026-12-23
updated: 2026-12-23
---

# Rigid fold geometry of a Kresling floor

A floor joins two regular n-gons of circumradius R; the top one is raised by H and twisted by φ. Requiring that no crease changes length leaves exactly two rigid states ([[kresling-studio-readme]], after Guest & Pellegrino 1994, not yet ingested).

## Formulas

- Polygon side: a = 2R·sin(π/n), the chord and not the arc.
- Flat strip of height h and shift s: b² = s² + h² (long diagonal), c² = (s − a)² + h² (short diagonal).
- Folded: b² = H² + 4R²sin²(φ/2), c² = H² + 4R²sin²((φ − 2π/n)/2).
- Together: sin(φ − π/n) = (2s − a)/(2R).
- The twists of the two states add up to π + 2π/n.

## Consequences

- A design can be given as two floor heights or as the flat strip.
- With the printed side outside and a crease angle above 90°, polygon rings and short diagonals are mountain folds and long diagonals are valley folds.
- Shapes between the two states are not rigid: panels must strain, which is what [[snap-energy-model]] computes.

"Diameter" in the app is the circle through the polygon corners, which is why [[round-end-rings]] use radius R.
