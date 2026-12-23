// 3-D mesh of the folded tube (whole stack), shared by the 3-D view and STL export.
//
// Ring k (0..N) has n vertices at height z_k and angle offset theta_k:
//   z_{k+1} = z_k + H_k,  theta_{k+1} = theta_k + sigma_k * phi_k
// sigma_k = +1 for a right-handed floor, -1 for a mirrored one (alternating
// stacking mirrors every odd floor). Left-handed designs mirror the result.
//
// End rings (opts.endRings: one band height in mm for both ends, or { bottom, top };
// 0 = none): round whatever the number of sides. Each is an upright cylinder on the
// circle through the polygon corners (radius R), touching every corner: below ring 0
// (z from -bottom to 0) and above ring N (z from height to height + top). A flat lip in
// the end plane fills the gaps between that circle and the straight polygon sides. The
// circle has circleSteps(n) points per side, one of them on each corner. A ring that is
// not 0 adds two rings of vertices after ring N: the circle of its lip, without the
// polygon corners (those are the vertices of ring 0 / ring N), then its rim (index
// rimBottom / rimTop); the bottom ring comes first. Ring 0 / ring N is then an end-ring
// fold (family 'end', kind design.folds.end) and the rim the cut edge (family 'rim'); an
// end without a ring is itself the cut edge (family 'end', kind 'cut'). With a stack
// count the rings are at the two ends of the whole tube only.
//
//   buildTube(design, Hs, phis, { endRings = 0 } = {}) -> {
//     n, N, rings: [[x,y,z], ...] per ring: N+1 polygons of n, then lip and rim per end ring
//     faces: [{ v: [[ring, i], [ring, i], [ring, i]], floor, lip? }]   CCW seen from outside;
//                         floor -1 / N: end rings; lip: true on their flat lips
//     edges: [{ a: [ring, i], b: [ring, i], family, kind }]   family: ring|end|rim|long|short, and on
//                         the end rings lip (the round corner of lip and wall; kind 'lip') and
//                         facet (uprights between two flats of the round wall; kind 'facet')
//     height (ring N above ring 0), radius, endRings { bottom, top } (mm),
//     rimBottom, rimTop (ring index, or null without that ring), zMin, zMax (whole mesh)
//   }
//   circleSteps(n) -> points of an end ring's circle per polygon side
//   ringStarts(tube) -> index of each ring's first vertex when the rings are listed one after another
//   ringHeights(spec) -> { bottom, top }   spec: one height for both rings, or { bottom, top }
//   foldStates(design, compress, mode, phiOfH) -> { Hs, phis }   per-floor heights and twists
//   point(tube, [ring, i]) -> [x, y, z]

const TAU = Math.PI * 2;
const CIRCLE_POINTS = 96;            // an end ring's circle has at least this many points

export function buildTube(design, Hs, phis, opts = {}) {
  const { n, R, totalFloors: N } = design;
  const { bottom: eB, top: eT } = ringHeights(opts.endRings);
  const alt = design.stacking !== 'helical';
  const mirror = design.chirEff < 0 ? -1 : 1;
  const rings = [];
  let z = 0, theta = 0;
  const sig = [];
  for (let k = 0; k <= N; k++) {
    const ring = [];
    for (let i = 0; i < n; i++) {
      const t = mirror * (i * TAU / n + theta);
      ring.push([R * Math.cos(t), R * Math.sin(t), z]);
    }
    rings.push(ring);
    if (k < N) {
      const s = alt && k % 2 === 1 ? -1 : 1;
      sig.push(s);
      z += Hs[k];
      theta += s * phis[k];
    }
  }
  const mod = (i) => ((i % n) + n) % n;
  const faces = [];
  const edges = [];
  const folds = design.folds || { ring: 'mountain', long: 'valley', short: 'mountain', end: 'mountain' };
  for (let k = 0; k < N; k++) {
    const P = (i) => [k, mod(i)], Q = (i) => [k + 1, mod(i)];
    for (let i = 0; i < n; i++) {
      if (sig[k] > 0) {
        faces.push({ v: [P(i), P(i + 1), Q(i)], floor: k });
        faces.push({ v: [P(i), Q(i), Q(i - 1)], floor: k });
        edges.push({ a: P(i), b: Q(i), family: 'long', kind: folds.long });
        edges.push({ a: P(i), b: Q(i - 1), family: 'short', kind: folds.short });
      } else {
        faces.push({ v: [P(i), P(i + 1), Q(i + 1)], floor: k });
        faces.push({ v: [P(i), Q(i + 1), Q(i)], floor: k });
        edges.push({ a: P(i), b: Q(i), family: 'long', kind: folds.long });
        edges.push({ a: P(i), b: Q(i + 1), family: 'short', kind: folds.short });
      }
    }
  }
  for (let k = 0; k <= N; k++) {
    const end = k === 0 || k === N;
    const ringed = (k === 0 ? eB : eT) > 0;               // this end carries an end ring
    for (let i = 0; i < n; i++) {
      edges.push({ a: [k, i], b: [k, mod(i + 1)], family: end ? 'end' : 'ring', kind: end ? (ringed ? folds.end : 'cut') : folds.ring });
    }
  }
  // end rings: lip and upright wall, each only when that ring is not 0
  const m = circleSteps(n), M = n * m;
  const endRing = (k, e, side) => {                       // side -1: bottom, +1: top
    if (!e) return null;
    const [x0, y0, z0] = rings[k][0];
    const t0 = Math.atan2(y0, x0);
    const circle = Array.from({ length: M }, (_, j) => {
      const t = t0 + mirror * j * TAU / M;
      return [R * Math.cos(t), R * Math.sin(t)];
    });
    const lip = rings.push(circle.filter((_, j) => j % m).map(([x, y]) => [x, y, z0])) - 1;
    const rim = rings.push(circle.map(([x, y]) => [x, y, z0 + side * e])) - 1;
    const floor = side < 0 ? -1 : N;
    // point j of the circle in the end plane: a polygon corner, or one of the lip's own points
    const C = (j) => { const q = j % M, i = Math.floor(q / m); return q % m ? [lip, q - i - 1] : [k, i]; };
    const E = (j) => [rim, j % M];
    // written for the bottom ring in the unmirrored frame, where j runs anticlockwise seen
    // from above (left to right seen from outside); the top ring is its reflection
    const face = (a, b, c, more) => faces.push({ v: side < 0 ? [a, b, c] : [a, c, b], floor, ...more });
    for (let j = 0; j < M; j++) {
      face(E(j), E(j + 1), C(j + 1));
      face(E(j), C(j + 1), C(j));
      edges.push({ a: E(j), b: E(j + 1), family: 'rim', kind: 'cut' });
      edges.push({ a: C(j), b: C(j + 1), family: 'lip', kind: 'lip' });
      edges.push({ a: C(j), b: E(j), family: 'facet', kind: 'facet' });
    }
    for (let i = 0; i < n; i++) {
      for (let q = 1; q < m; q++) face(C(i * m), C(i * m + q), C(i * m + q + 1), { lip: true });
    }
    return rim;
  };
  const B = endRing(0, eB, -1);
  const T = endRing(N, eT, 1);
  if (mirror < 0) for (const f of faces) f.v = [f.v[0], f.v[2], f.v[1]];   // keep CCW from outside
  return {
    n, N, rings, faces, edges, height: z, radius: R,
    endRings: { bottom: eB, top: eT }, rimBottom: B, rimTop: T, zMin: -eB, zMax: z + eT,
  };
}

/** Points of an end ring's circle per side of an n-gon (each corner is one of them). */
export function circleSteps(n) {
  return Math.max(4, Math.ceil(CIRCLE_POINTS / n));
}

/** Index of the first vertex of each ring when all rings are listed one after another. */
export function ringStarts(tube) {
  let next = 0;
  return tube.rings.map((r) => { const at = next; next += r.length; return at; });
}

/** End-ring heights { bottom, top } (mm, 0 = none) from one height for both, or { bottom, top }. */
export function ringHeights(spec) {
  const pos = (x) => { const v = Number(x); return Number.isFinite(v) && v > 0 ? v : 0; };
  if (spec && typeof spec === 'object') return { bottom: pos(spec.bottom), top: pos(spec.top) };
  const v = pos(spec);
  return { bottom: v, top: v };
}

export function point(tube, [ring, i]) {
  return tube.rings[ring][i];
}

/**
 * Per-floor heights/twists for a fold progress `compress` in [0, 1].
 *   mode 'uniform': every floor at the same height, from deployed (0) to folded (1)
 *   mode 'sequential': floors collapse one after another, top floor first
 *   phiOfH(H): relaxed twist at floor height H (from the energy analysis). If
 *   omitted, the twist is interpolated linearly between the two states.
 * Monostable designs (no folded state) compress to 40% of the deployed height.
 */
export function foldStates(design, compress, mode = 'uniform', phiOfH = null) {
  const N = design.totalFloors;
  const dep = design.states.deployed;
  const fol = design.states.folded;
  const H0 = dep.H;
  const H1 = fol && fol.ok ? fol.H : 0.4 * H0;
  const phi1 = fol && fol.ok ? fol.phi : dep.phi;
  const at = (u) => {
    const H = H0 + (H1 - H0) * u;
    const phi = phiOfH ? phiOfH(H) : dep.phi + (phi1 - dep.phi) * u;
    return [H, phi];
  };
  const c = Math.min(1, Math.max(0, compress));
  const Hs = [], phis = [];
  for (let k = 0; k < N; k++) {
    let u = c;
    if (mode === 'sequential') {
      const order = N - 1 - k;                  // top floor folds first
      u = Math.min(1, Math.max(0, c * N - order));
    }
    const [H, phi] = at(u);
    Hs.push(H); phis.push(phi);
  }
  return { Hs, phis };
}
