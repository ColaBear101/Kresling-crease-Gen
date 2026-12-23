---
type: concept
title: "Snap energy model"
tags: [mechanics]
sources: [kresling-studio-readme, kresling-studio-architecture]
created: 2026-12-23
updated: 2026-12-23
---

# Snap energy model

How [[kresling-studio]] computes the energy, snap force and panel strain of one floor between its two rigid states ([[rigid-fold-geometry]]).

## Model

- Panels: constant-strain triangles, plane-stress St Venant–Kirchhoff, strain taken exactly from the three side lengths.
- Thin panels (default): compression beyond the plate-buckling strain kπ²t²/(12(1−ν²)w²) is carried at constant stress. The "stiff" option leaves buckling out and gives an upper bound.
- Creases: torsion springs, k = E·t³/(12(1−ν²)·w) per unit length, attributed to Filipov et al. (2015). The rest angle is adjustable between deployed and folded (`restPct`).
- The twist relaxes at every height, with the ends free to rotate.

## Outputs

`energyAnalysis(design)` samples 241 heights from 0 to 1.15 × the deployed height ([[kresling-studio-architecture]]). F = dE/dH, so the load that holds a height is P = −F. The snap force is the compressive peak between the deployed well and the barrier; the release force is the tensile counterpart. Results are per floor.

## Limits

Deformation is symmetric and forces are idealised: real creases vary with how sharply they are scored. The snap force feeds the check in [[vibration-and-buckling]].
