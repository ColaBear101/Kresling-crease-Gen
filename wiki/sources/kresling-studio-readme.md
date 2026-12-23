---
type: source
title: "Kresling Studio README"
tags: [app, geometry, mechanics, fabrication]
authors: ["Kresling Studio project"]
raw: "raw/kresling-studio-readme.md"
ingested: 2026-12-23
entities: [kresling-studio, kresling-crease-generator]
concepts: [rigid-fold-geometry, snap-energy-model, vibration-and-buckling, pattern-sheet-layout, round-end-rings]
created: 2026-12-23
updated: 2026-12-23
---

# Kresling Studio README

The user-facing description of [[kresling-studio]]: what it does, the files it makes, and a compact statement of its geometry and mechanics. Snapshot of the repository's `README.md` on 2026-12-23, including the uncommitted end-ring paragraph.

## Key claims

- Both rigid states of a floor are solved in closed form, so a design can start from two floor heights or from the flat strip ([[rigid-fold-geometry]]).
- Panels are constant-strain triangles that buckle when thin; creases are torsion springs ([[snap-energy-model]]).
- The sheet, DXF and press molds follow the print scale; the tube STL stays at design size ([[paper-tube-vs-printed-tube]]).
- Several presets of the earlier app have no strain-free folded shape, or only one stable state ([[kresling-crease-generator]]).

## Stated limits

Rings are rigid polygons, deformation is symmetric, and interior rings act as rigid plates in the buckling check, so that load is an upper bound. "Rings" here means the polygon folds between floors, not the round end rings.

## Literature it cites, not yet ingested

- Guest & Pellegrino (1994), doi:10.1115/1.2901553: the two-state geometry.
- Cai et al. (2015), doi:10.1115/1.4030158: bistability of the Kresling pattern.
- Reid et al. (2017), doi:10.1103/PhysRevE.95.013002: bellows geometry.
- Kidambi & Wang (2020), doi:10.1103/PhysRevE.101.063003: deployment dynamics.
- Filipov et al. (2015), doi:10.1073/pnas.1509465112, and (2017), doi:10.1016/j.ijsolstr.2017.05.028: hinge stiffness; bar-and-hinge models.
- Schenk & Guest (2011), doi:10.1201/b10971-27. Timoshenko & Gere (1961). DuPont Kapton HN data sheet.

## Where this fits

[[kresling-studio]], [[kresling-crease-generator]], [[rigid-fold-geometry]], [[snap-energy-model]], [[vibration-and-buckling]], [[pattern-sheet-layout]], [[round-end-rings]].
