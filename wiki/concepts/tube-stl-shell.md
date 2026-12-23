---
type: concept
title: "Tube STL shell"
tags: [fabrication, code]
sources: [round-end-rings-session-2026-12-23, kresling-studio-architecture]
created: 2026-12-23
updated: 2026-12-23
---

# Tube STL shell

How `js/export/stl.js` turns the tube surface into a closed solid with a wall ([[round-end-rings-session-2026-12-23]], [[kresling-studio-architecture]]).

## Folding part

Each inner vertex is a least-squares fit that puts every neighbouring face about one wall behind the outer surface. The offset is capped, among other limits, at half the shortest edge at the vertex. At the two end planes it stays in the plane.

## End rings

The [[round-end-rings]] do not use the fit. Their inner surface is exact: a cylinder one wall inside, a plane one wall behind the lip, and a band joining the body's inner edge.

**Lesson:** a cap based on edge length breaks down on finely divided curves. The short segments of a 96-point circle would limit the offset to less than the wall. Build known shapes directly and keep the fit for irregular vertices.

## Edge cases

- A ring no taller than the wall becomes a solid plate with a polygon-shaped opening; its thickness is the ring height.
- Printed upright, the lip under the top ring is a flat overhang.

## Status

Tests confirm watertight meshes for every preset. No file has been checked in a slicer or printed.
