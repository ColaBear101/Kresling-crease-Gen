---
type: concept
title: "Drawing the tube in 3-D on a 2-D canvas"
tags: [code, lesson]
sources: [round-end-rings-session-2026-12-23, kresling-studio-architecture]
created: 2026-12-23
updated: 2026-12-23
---

# Drawing the tube in 3-D on a 2-D canvas

`js/render/view3d.js` draws the folded tube with the painter's algorithm on a 2-D canvas: faces far to near, each crease once its faces are drawn. The end planes separate the end rings from the body. Making the rings round ([[round-end-rings]]) added hundreds of tiny faces and exposed four drawing problems ([[round-end-rings-session-2026-12-23]]).

| Symptom | Cause | Fix |
|---|---|---|
| Faint stripes on a smooth wall | antialiased gaps between neighbouring faces | stroke each face in its own fill colour, 1.25 px; 0.7 px was not enough |
| Nicks in the outline | those strokes cover lines already drawn | draw the lines after all ring faces seen from the same side |
| Dotted-looking curves | overlapping round caps on translucent segments | butt caps on ring edges |
| No visible side edge | a smooth wall has no creases | draw a facet edge only where one side faces the eye and the other does not |

Holding the lines back is safe because faces of a convex ring seen from the same side never hide one another.

Colours come from CSS tokens so both themes work; see [[module-rules]].
