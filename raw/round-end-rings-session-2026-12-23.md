# Round end rings: working session, 2026-12-23

Notes by Claude from the session that changed the end rings of Kresling Studio. Base commit
369c54e on feature/share-links-and-tidy; the change was uncommitted when this was written.

## Request

User: "make the rings always be circle not belong to the side of kresling".

## Before

buildTube() (js/core/tube.js) made each end ring an upright prism on the end polygon, so its
outline had n flat sides. Only the 3-D view (js/render/view3d.js) and the tube STL
(js/export/stl.js) use buildTube().

## Decisions (made by Claude, reported to the user; the user has not commented on them)

- Ring = cylinder of radius R through the polygon corners, so its diameter is the design's
  "Diameter" parameter for every n.
- A flat lip in the end plane closes the gap between the circle and each straight polygon side.
- The flat paper pattern is unchanged: the ring there is a straight band of length n*a.

## Geometry

- circleSteps(n) = max(4, ceil(96/n)) points per side, so at least 96 round the circle, one on
  every polygon corner. The lip shares the corner vertices with the polygon.
- Lip width at mid-side: R(1 - cos(pi/n)). D = 40 mm: 2.7 mm for n = 6, 10 mm for n = 3.
- Paper band rolled round: diameter n*a/pi = D * n*sin(pi/n)/pi, i.e. 4.5 % under D for n = 6
  and 17.3 % for n = 3.

## Tube STL

- The folding part is offset as if it had no end rings: least-squares inner vertices, kept in
  the end plane at ring 0 and ring N.
- The ring's inner surface is exact, not fitted: a cylinder one wall inside the outer one and a
  plane one wall behind the lip, joined to the body's inner edge by a band of triangles.
- Reason: the general offset is capped at half the shortest edge at a vertex. The short
  segments of a fine circle would make that cap thinner than the wall.
- A ring no taller than the wall (within 0.001 mm) becomes a solid plate with the lip's
  polygon-shaped opening; its thickness is the ring height.
- The lip under the top ring is a flat overhang when printed upright.

## 3-D view (canvas 2-D, painter's algorithm)

- Neighbouring small flats show hairline seams. Fix: stroke each ring face in its own fill
  colour, 1.25 px (0.7 px still left faint stripes).
- Those strokes nick the outlines of flats already drawn. Fix: hold a ring's lines until all
  its faces seen from the same side are painted; such faces never hide one another.
- Many short translucent segments with round caps look dotted. Fix: butt caps on ring edges.
- A smooth wall has no creases to mark its silhouette. Fix: draw a facet's upright edge only
  where one neighbour faces the eye and the other does not.

## Checked

- 105/105 tests pass (96 before): rims on the circle for n = 3, 6, 20, both hands, both
  stackings, three fold states; watertight STLs for every preset; round inside and outside.
- Seen in the app with n = 3 and n = 6, light and dark.

## Not checked

- No STL was opened in a slicer or printed. No paper ring was rolled and measured.
