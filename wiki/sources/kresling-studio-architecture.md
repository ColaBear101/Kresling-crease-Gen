---
type: source
title: "Kresling Studio: architecture and code rules"
tags: [app, code]
authors: ["Kresling Studio project"]
raw: "raw/kresling-studio-architecture.md"
ingested: 2026-12-23
entities: [kresling-studio]
concepts: [module-rules, snap-energy-model, vibration-and-buckling, tube-stl-shell, tube-3d-view]
created: 2026-12-23
updated: 2026-12-23
---

# Kresling Studio: architecture and code rules

The developer contract of [[kresling-studio]]: units and frames, module map, physics and export APIs, view mount protocol, visual direction. Snapshot of `docs/ARCHITECTURE.md` on 2026-12-23. It says the header comment of each source file is the authoritative API doc for that file, so check there before relying on a signature.

## Key claims

- No dependencies and no network; only a few import and export forms are allowed ([[module-rules]]).
- Lengths in mm, angles in radians, moduli in MPa, energy in mJ. Pattern y points up, page y points down, the tube axis is +z.
- Invalid designs are normal input: views show `design.errors[0]` and never throw.
- Physics functions memoise on the design parameters and return `{ ok: false, reason }` instead of throwing.

## Contradictions

It names Node 23 as the runtime; [[kresling-studio-readme]] says Node 20 or newer, and so does `package.json` (`engines`). Treat 20 as the supported minimum.

## Where this fits

[[kresling-studio]], [[module-rules]], [[snap-energy-model]], [[vibration-and-buckling]], [[tube-stl-shell]], [[tube-3d-view]].
