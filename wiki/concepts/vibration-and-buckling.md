---
type: concept
title: "Vibration modes and column buckling"
tags: [mechanics]
sources: [kresling-studio-readme, kresling-studio-architecture]
created: 2026-12-23
updated: 2026-12-23
---

# Vibration modes and column buckling

Two checks in [[kresling-studio]] built on the stiffness from [[snap-energy-model]].

## Vibration

One floor, bottom ring clamped, rigid top ring with 6 degrees of freedom, in the style of Kidambi & Wang (2020). The top ring carries the payload as a thin disc of radius R plus half of one floor's sheet mass as a thin ring. Stiffness and mass are converted to SI before the eigenproblem; the code uses N, mm and g elsewhere ([[kresling-studio-architecture]]).

## Buckling

A Timoshenko column is fitted to the lateral–rocking flexibility of one deployed floor, giving EI and GA. Then Pe = π²EI/(KL)² and Pcr = Pe/(1 + Pe/GA), with K = 2 (fixed-free), 1 (pinned), 0.7 (fixed-pinned) or 0.5 (fixed-fixed). Safety is Pcr divided by the snap force.

Interior rings are treated as rigid plates, so the buckling load is an upper bound ([[kresling-studio-readme]]).

Neither source describes the [[round-end-rings]] as part of these models.
