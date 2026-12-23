---
type: synthesis
title: "Paper tube and 3-D printed tube: what differs"
tags: [fabrication, geometry]
question: "How do the folded paper tube and the tube STL of one design differ?"
sources: [kresling-studio-readme, round-end-rings-session-2026-12-23]
sources_consulted: [kresling-studio-readme, round-end-rings-session-2026-12-23]
created: 2026-12-23
updated: 2026-12-23
---

# Paper tube and 3-D printed tube: what differs

One design gives two physical tubes that do not match in every dimension.

| | Paper sheet | Tube STL |
|---|---|---|
| Size | follows the print scale | always design size |
| End rings | straight band of length n·a | cylinder of the design diameter D |
| Ring diameter, rolled round | D · n·sin(π/n)/π | D |
| Join to the folding part | a fold along the polygon | a flat lip, one wall thick |

## What follows

- An end cap that fits the printed ring is too large for a round paper ring, which is 4.5 % narrower with 6 sides and 17.3 % narrower with 3. The difference shrinks as sides are added.
- At a print scale other than 100 %, the paper tube and the STL differ in overall size too. The DXF and press molds follow the paper.

The diameters are calculated for an unstretched band rolled into a perfect circle. Nobody has measured one yet.

## Sources consulted

[[kresling-studio-readme]], [[round-end-rings-session-2026-12-23]]. Background: [[round-end-rings]], [[pattern-sheet-layout]].
