# Wiki Log

Append-only chronological record of operations on the wiki. Each entry begins with `## [YYYY-MM-DD] <op> | <description>` so it's parseable with `grep "^## \[" log.md | tail -N`.

Operations:
- `ingest` — a source was processed into the wiki.
- `query` — a question was answered against the wiki (typically only logged when the answer was filed back as synthesis).
- `lint` — a health check was run.
- `schema` — the schema was modified.
- `shard` — an index was sharded.

---

## [2026-12-23] schema | Tags, living-document rule and search path added
## [2026-12-23] ingest | Kresling Studio README
   pages: kresling-studio, kresling-crease-generator, rigid-fold-geometry, snap-energy-model, vibration-and-buckling, pattern-sheet-layout
## [2026-12-23] ingest | Kresling Studio: architecture and code rules
   pages: module-rules, snap-energy-model, vibration-and-buckling; flagged: Node 23 here, Node 20 in the README
## [2026-12-23] ingest | Round end rings: working session, 2026-12-23
   pages: round-end-rings, tube-stl-shell, tube-3d-view, paper-tube-vs-printed-tube
