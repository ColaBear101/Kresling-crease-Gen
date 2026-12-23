---
type: entity
title: "Kresling Crease Generator"
tags: [app, history]
kind: product
aliases: [v24, v25]
sources: [kresling-studio-readme, kresling-studio-architecture]
created: 2026-12-23
updated: 2026-12-23
---

# Kresling Crease Generator

The first app in this repository, replaced by [[kresling-studio]], which was written from scratch. Its last version, v25, is commit `fb4f988` ([[kresling-studio-readme]]).

## Differences that matter when comparing designs

| | v24 | Kresling Studio |
|---|---|---|
| Polygon side | arc length πD/n, so the tube is 2.6–7 % wider than entered | chord 2R·sin(π/n) |
| Stable states | a ratio criterion | both states solved exactly ([[rigid-fold-geometry]]) |
| Ring folds | valley | mountain, from the folded shape |
| Left-handed | switches one diagonal, changing crease lengths | true mirror image |

v25 already used the exact two-state solution and showed the true diameter; its creases and fold directions stayed as in v24.

## Its presets under the exact solver

"Bistable n=6", "Monostable" and "Compact unit" have no strain-free folded shape. "Bistable n=8" and "Tall tower" have one stable state. Kresling Studio opens these presets, converting cm to mm, arc to chord, and entered to drawn angle.
