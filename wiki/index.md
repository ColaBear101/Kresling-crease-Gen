# Wiki Index

The catalog of all pages in this wiki. Each entry: a wikilink to the page and a one-line summary. The LLM reads this first when answering queries to identify candidate pages.

Keep summaries tight — one line each. The index is engineered to be cheap to read; a fat index defeats its purpose.

When this file exceeds ~300 lines or the wiki passes ~150 pages, shard into `wiki/indexes/<type>.md` and replace this file with a directory of shards. See the `scaling-playbook.md` reference in the `llm-wiki` skill for the migration procedure.

---

## Sources

- [[kresling-studio-readme]] — user-facing description: features, files, geometry and mechanics in brief, literature list.
- [[kresling-studio-architecture]] — developer contract: units, module map, physics and export APIs, view protocol.
- [[round-end-rings-session-2026-12-23]] — how and why the end rings became round, with the problems met.

## Entities

- [[kresling-studio]] — the app: its parts and how to run, test and build it.
- [[kresling-crease-generator]] — the earlier app (v24/v25), how it differs, and its presets.

## Concepts

- [[rigid-fold-geometry]] — formulas for the two rigid states of a floor.
- [[snap-energy-model]] — panel and crease energy, snap and release force.
- [[vibration-and-buckling]] — 6-DOF modes and the Timoshenko column check.
- [[pattern-sheet-layout]] — the flat sheet: creases, seam, end-ring bands, tiling.
- [[round-end-rings]] — circular end rings: shape, lip width, open choices.
- [[tube-stl-shell]] — how the STL wall is built, short rings, overhang.
- [[tube-3d-view]] — canvas drawing of the tube; fixes for finely faceted surfaces.
- [[module-rules]] — coding constraints of the code base.

## Synthesis

- [[paper-tube-vs-printed-tube]] — where the paper tube and the STL differ in size and ring shape.
