// Phase 4 of my corners-first method (the "H" phase): white layer LEFT, yellow layer RIGHT,
// corners done; only the middle slice (4 edges + 4 centres) is left, edges already oriented.
// Computed, not copied from my videos: an exhaustive search on the site's simulator
// (scripts/analysis/h-phase-cases.mjs) found every position of this phase and the shortest
// M/U2 solution for each. First line up the centres with M / M' / M2, then use the pattern.
// Checked by `npm run verify:ortega`.
// Positions are in the held frame: UF = top-front, UB = top-back, DF = bottom-front, DB = bottom-back.

const h = (id, name, group, alg, recog) => ({ id: `cf-h-${id}`, name, group, alg, recog });

export const H_PATTERNS = [
  h("h", "H", "Swaps", "U2 M2 U2 M2", "Top two edges swapped and bottom two swapped (UF↔UB, DF↔DB). The front face shows an H."),
  h("vertical", "Vertical swap", "Swaps", "M' U2 M2 U2 M'", "Front edges swapped top↔bottom and back edges swapped top↔bottom (UF↔DF, UB↔DB)."),
  h("diagonal", "Diagonal swap", "Swaps", "U2 M' U2 M2 U2 M' U2", "Edges swapped across the diagonals (UF↔DB, UB↔DF)."),
  h("df-a", "DF stays (a)", "3-cycles", "M U2 M' U2", "Bottom-front is solved; UF's edge is at DB, UB's at UF, DB's at UB."),
  h("df-b", "DF stays (b)", "3-cycles", "U2 M U2 M'", "Bottom-front is solved; UF's edge is at UB, UB's at DB, DB's at UF. Reverse of (a)."),
  h("db-a", "DB stays (a)", "3-cycles", "M' U2 M U2", "Bottom-back is solved; UF's edge is at UB, UB's at DF, DF's at UF."),
  h("db-b", "DB stays (b)", "3-cycles", "U2 M' U2 M", "Bottom-back is solved; UF's edge is at DF, UB's at UF, DF's at UB. Reverse of (a)."),
  h("uf-a", "UF stays (a)", "3-cycles", "M2 U2 M' U2 M'", "Top-front is solved; UB's edge is at DF, DF's at DB, DB's at UB."),
  h("uf-b", "UF stays (b)", "3-cycles", "M U2 M U2 M2", "Top-front is solved; UB's edge is at DB, DF's at UB, DB's at DF. Reverse of (a)."),
  h("ub-a", "UB stays (a)", "3-cycles", "M2 U2 M U2 M", "Top-back is solved; UF's edge is at DB, DF's at UF, DB's at DF."),
  h("ub-b", "UB stays (b)", "3-cycles", "M' U2 M' U2 M2", "Top-back is solved; UF's edge is at DF, DF's at DB, DB's at UF. Reverse of (a)."),
];

export const H_GUIDE = {
  title: "Middle-slice patterns — the H phase",
  hold: "Hold white on the LEFT, yellow on the RIGHT. Line up the middle-slice centres first (M, M' or M2), then read the four middle edges: top-front, top-back, bottom-front, bottom-back.",
  read: "Is one edge already home? Then it's a 3-cycle — the home edge names the case. None home? It's one of the three swaps.",
  pattern: "Only M and U2 — no rotations, no regrips, 4–7 moves. Each (a)/(b) pair is the same algorithm reversed, so you only need to learn 7 shapes.",
  fingers: "M: left ring finger pulls the middle slice down from the top-front. M': right ring or middle finger pushes it up from the bottom-front. M2: ring-finger pull then middle finger. U2: right index + middle double flick.",
};
