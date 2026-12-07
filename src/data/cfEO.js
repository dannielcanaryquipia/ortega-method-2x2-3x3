// Phase 3 of my corners-first method: edge orientation of the middle slice, in the position
// where the white (LEFT) and yellow (RIGHT) layers and all corners are done.
// With the middle centres lined up, a middle edge is FLIPPED when its red/orange sticker is
// not facing up or down. Flips always come in pairs (0, 2 — never 1, 3 or 4 with centres lined up).
// Computed by an exhaustive search on the site's simulator (scripts/analysis/eo-cases.mjs):
// the shortest M/U sequence for each flip pattern that keeps every corner and both side layers.
// After it, the edges are oriented and the Middle slices patterns finish the cube.
// Checked by `npm run verify:ortega`.

const eo = (id, name, flipped, alg) => ({ id: `cf-eo-${id}`, name, group: flipped[0][0] === flipped[1][0] || flipped[0][1] === flipped[1][1] ? "Same side" : "Diagonal", flipped, alg });

export const EO_CASES = [
  eo("ub-df", "Top-back + bottom-front", ["UB", "DF"], "U M U' M U2 M' U' M' U'"),
  eo("uf-db", "Top-front + bottom-back", ["UF", "DB"], "U' M' U M U2 M U' M' U'"),
  eo("uf-ub", "Both top", ["UF", "UB"], "U2 M U' M U' M U2 M' U' M' U' M'"),
  eo("df-db", "Both bottom", ["DF", "DB"], "U2 M U M' U M U2 M U' M' U' M'"),
  eo("uf-df", "Both front", ["UF", "DF"], "M U2 M' U' M U' M U2 M' U' M' U'"),
  eo("ub-db", "Both back", ["UB", "DB"], "M U2 M' U M' U M U2 M U' M' U'"),
];

export const EO_GUIDE = {
  title: "Flipped middle edges — fix them before the H phase",
  hold: "Hold white on the LEFT, yellow on the RIGHT, and line up the middle centres. Look at the four middle edges: an edge is flipped when its red/orange sticker is NOT on the top or bottom.",
  read: "Flipped edges always come in pairs. Name the two positions — that's the case.",
  pattern: "These are 9–12 moves because the white and yellow layers are already finished and must be protected. Cheaper habit: spot flips while the last white/yellow edges are still free, and fix them then. Once no edge is flipped, the Middle slices patterns are only 4–7 moves.",
  fingers: "Same moves as the inserts: M (left ring finger pull), M' (right ring/middle push), U (right index), U' (left index), U2 (right index + middle).",
};
